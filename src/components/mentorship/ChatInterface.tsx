import React, { useState, useEffect, useRef } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Send, Video, Phone, MessageCircle } from "lucide-react";
import { format } from "date-fns";

interface Message {
  id: string;
  content: string;
  sender_id: string;
  created_at: string;
  message_type: 'text' | 'video_call_invite';
}

interface ChatUser {
  id: string;
  full_name: string;
  avatar_url?: string;
}

interface ChatInterfaceProps {
  otherUserId: string;
  otherUserName: string;
  otherUserAvatar?: string;
  onVideoCall?: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  otherUserId,
  otherUserName,
  otherUserAvatar,
  onVideoCall
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatRoomId, setChatRoomId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      initializeChat();
    }
  }, [user, otherUserId]);

  useEffect(() => {
    if (chatRoomId) {
      subscribeToMessages();
    }
  }, [chatRoomId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const initializeChat = async () => {
    if (!user) return;

    try {
      // Check if chat room exists
      let { data: existingRoom } = await supabase
        .from('chat_rooms')
        .select('id')
        .or(`and(student_id.eq.${user.id},mentor_id.eq.${otherUserId}),and(student_id.eq.${otherUserId},mentor_id.eq.${user.id})`)
        .single();

      if (!existingRoom) {
        // Create new chat room
        const { data: newRoom, error } = await supabase
          .from('chat_rooms')
          .insert({
            student_id: user.id,
            mentor_id: otherUserId
          })
          .select('id')
          .single();

        if (error) throw error;
        existingRoom = newRoom;
      }

      setChatRoomId(existingRoom.id);
      await loadMessages(existingRoom.id);
    } catch (error) {
      console.error('Error initializing chat:', error);
      toast({
        title: "Error",
        description: "Failed to initialize chat",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async (roomId: string) => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_room_id', roomId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setMessages((data || []) as Message[]);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const subscribeToMessages = () => {
    const channel = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `chat_room_id=eq.${chatRoomId}`
        },
        (payload) => {
          setMessages((current) => [...current, payload.new as Message]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const sendMessage = async (messageType: 'text' | 'video_call_invite' = 'text') => {
    if (!user || !chatRoomId || (!newMessage.trim() && messageType === 'text')) return;

    try {
      const content = messageType === 'video_call_invite' 
        ? `Someone is inviting you to a video call`
        : newMessage.trim();

      const { error } = await supabase
        .from('messages')
        .insert({
          chat_room_id: chatRoomId,
          sender_id: user.id,
          content,
          message_type: messageType
        });

      if (error) throw error;

      if (messageType === 'text') {
        setNewMessage('');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive"
      });
    }
  };

  const handleVideoCallInvite = () => {
    sendMessage('video_call_invite');
    onVideoCall?.();
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="text-center">Loading chat...</div>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col h-[600px] bg-card/50 backdrop-blur-sm border-0 shadow-xl">
      {/* Chat Header */}
      <div className="p-4 border-b border-border/50 flex items-center justify-between bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10 ring-2 ring-primary/20">
              <AvatarImage src={otherUserAvatar} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
                {otherUserName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success-green rounded-full border-2 border-background"></div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{otherUserName}</h3>
            <span className="text-sm text-success-green flex items-center gap-1">
              <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
              Online
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleVideoCallInvite}
            className="hover:bg-primary/10 hover:border-primary/50 transition-all duration-200"
          >
            <Video className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            className="hover:bg-primary/10 hover:border-primary/50 transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-background/50 to-background">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageCircle className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">Start a conversation</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex ${message.sender_id === user?.id ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 duration-300`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                  message.sender_id === user?.id
                    ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground'
                    : 'bg-card border border-border/50'
                }`}
              >
                {message.message_type === 'video_call_invite' ? (
                  <div className="flex items-center gap-3 p-2 bg-accent/20 rounded-lg">
                    <div className="p-2 bg-primary rounded-full">
                      <Video className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <span className="text-sm font-medium">{message.content}</span>
                      {message.sender_id !== user?.id && (
                        <Button 
                          size="sm" 
                          onClick={onVideoCall}
                          className="ml-2 h-8 px-3"
                        >
                          Join Call
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed">{message.content}</p>
                )}
                <span className="text-xs opacity-70 mt-2 block">
                  {format(new Date(message.created_at), 'HH:mm')}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border/50 bg-gradient-to-r from-card/50 to-secondary/5">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              className="pr-12 py-3 rounded-full border-2 focus:border-primary/50 bg-background/80 backdrop-blur-sm"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Button 
                size="sm" 
                onClick={() => sendMessage()}
                disabled={!newMessage.trim()}
                className="rounded-full w-8 h-8 p-0 bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-all duration-200"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ChatInterface;