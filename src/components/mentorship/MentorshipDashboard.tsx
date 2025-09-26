import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import AppointmentBooking from "./AppointmentBooking";
import AppointmentManager from "./AppointmentManager";
import ChatInterface from "./ChatInterface";
import VideoCall from "./VideoCall";
import { 
  MessageCircle, 
  Calendar, 
  Video,
  Users,
  Clock,
  Star,
  Award
} from "lucide-react";

const MentorshipDashboard = () => {
  const { profile } = useAuth();
  const [selectedMentorForBooking, setSelectedMentorForBooking] = useState<{id: string, name: string} | null>(null);
  const [selectedChatUser, setSelectedChatUser] = useState<{id: string, name: string, avatar?: string} | null>(null);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [videoCallUser, setVideoCallUser] = useState<string>('');

  const userRole = profile?.role === 'alumni' ? 'alumni' : 'student';

  const handleBookAppointment = (mentorId: string, mentorName: string) => {
    setSelectedMentorForBooking({ id: mentorId, name: mentorName });
  };

  const handleStartChat = (userId: string, userName: string, avatar?: string) => {
    setSelectedChatUser({ id: userId, name: userName, avatar });
  };

  const handleStartVideoCall = (userName: string) => {
    setVideoCallUser(userName);
    setIsVideoCallActive(true);
  };

  const handleEndVideoCall = () => {
    setIsVideoCallActive(false);
    setVideoCallUser('');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-xl">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Mentorship Dashboard
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          {userRole === 'student' 
            ? 'Connect with mentors and grow your career'
            : 'Guide the next generation of professionals'
          }
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">24</h3>
          <p className="text-sm text-muted-foreground">Total Sessions</p>
        </Card>
        
        <Card className="p-6 text-center bg-gradient-to-br from-success-green/5 to-success-green/10 border-success-green/20">
          <div className="w-12 h-12 bg-gradient-to-r from-success-green to-success-green/80 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">4.9</h3>
          <p className="text-sm text-muted-foreground">Average Rating</p>
        </Card>
        
        <Card className="p-6 text-center bg-gradient-to-br from-warning-orange/5 to-warning-orange/10 border-warning-orange/20">
          <div className="w-12 h-12 bg-gradient-to-r from-warning-orange to-warning-orange/80 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Award className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">12</h3>
          <p className="text-sm text-muted-foreground">Achievements</p>
        </Card>
      </div>

      {/* Main Dashboard */}
      <Tabs defaultValue="appointments" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="appointments" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Appointments
          </TabsTrigger>
          <TabsTrigger value="chat" className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Messages
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Video className="w-4 h-4" />
            Video Calls
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="space-y-6">
          <AppointmentManager
            userRole={userRole}
            onStartVideoCall={handleStartVideoCall}
            onOpenChat={handleStartChat}
          />
          
          {userRole === 'student' && (
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Book New Session
              </h3>
              <p className="text-muted-foreground mb-4">
                Schedule a mentorship session with experienced professionals
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="hero"
                    onClick={() => handleBookAppointment('sample-mentor-id', 'Sample Mentor')}
                  >
                    Browse Mentors
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Book Appointment</DialogTitle>
                  </DialogHeader>
                  {selectedMentorForBooking && (
                    <AppointmentBooking
                      mentorId={selectedMentorForBooking.id}
                      mentorName={selectedMentorForBooking.name}
                      onSuccess={() => setSelectedMentorForBooking(null)}
                    />
                  )}
                </DialogContent>
              </Dialog>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          {selectedChatUser ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Chat with {selectedChatUser.name}</h3>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedChatUser(null)}
                >
                  Back to Chat List
                </Button>
              </div>
              <ChatInterface
                otherUserId={selectedChatUser.id}
                otherUserName={selectedChatUser.name}
                otherUserAvatar={selectedChatUser.avatar}
                onVideoCall={() => handleStartVideoCall(selectedChatUser.name)}
              />
            </div>
          ) : (
            <Card className="p-8 text-center">
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2">No active chats</h3>
              <p className="text-muted-foreground mb-4">
                Start a conversation with your mentors or students
              </p>
              <Button 
                variant="hero"
                onClick={() => handleStartChat('demo-user', 'Demo User', '')}
              >
                Start Demo Chat
              </Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="video" className="space-y-6">
          <VideoCall
            isCallActive={isVideoCallActive}
            onEndCall={handleEndVideoCall}
            otherUserName={videoCallUser || 'Mentor'}
          />
          
          {!isVideoCallActive && (
            <Card className="p-6 text-center">
              <Video className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2">Ready for video calls</h3>
              <p className="text-muted-foreground mb-4">
                Join scheduled sessions or start instant calls with your connections
              </p>
              <Button 
                variant="hero"
                onClick={() => handleStartVideoCall('Demo User')}
              >
                Start Demo Call
              </Button>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MentorshipDashboard;