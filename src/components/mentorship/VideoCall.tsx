import React, { useState, useEffect, useRef } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff,
  Monitor,
  Settings
} from "lucide-react";

interface VideoCallProps {
  isCallActive: boolean;
  onEndCall: () => void;
  otherUserName: string;
}

const VideoCall: React.FC<VideoCallProps> = ({
  isCallActive,
  onEndCall,
  otherUserName
}) => {
  const { toast } = useToast();
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isCallActive) {
      startCall();
    } else {
      endCall();
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCallActive]);

  const startCall = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      setStream(mediaStream);
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = mediaStream;
      }

      toast({
        title: "Call Started",
        description: `Video call with ${otherUserName} has begun`
      });
    } catch (error) {
      console.error('Error starting call:', error);
      toast({
        title: "Error",
        description: "Failed to access camera/microphone",
        variant: "destructive"
      });
    }
  };

  const endCall = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }
  };

  const toggleVideo = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
      }
    }
  };

  const toggleAudio = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
      }
    }
  };

  const startScreenShare = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      
      setIsScreenSharing(true);
      
      // Replace video track with screen share
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = screenStream;
      }

      screenStream.getVideoTracks()[0].onended = () => {
        setIsScreenSharing(false);
        // Switch back to camera
        startCall();
      };
    } catch (error) {
      console.error('Error starting screen share:', error);
      toast({
        title: "Error",
        description: "Failed to start screen sharing",
        variant: "destructive"
      });
    }
  };

  if (!isCallActive) {
    return (
      <Card className="p-6 text-center">
        <Video className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">Video Call Ready</h3>
        <p className="text-muted-foreground">
          Start a video call with your mentor or student
        </p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-card to-card/50">
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 aspect-video">
        {/* Remote Video */}
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover rounded-t-lg"
        />
        
        {/* Local Video (Picture-in-Picture) */}
        <div className="absolute top-4 right-4 w-40 h-28 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border-2 border-primary/30 shadow-xl">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover rounded-lg"
          />
          {!isVideoEnabled && (
            <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
              <VideoOff className="w-6 h-6 text-slate-400" />
            </div>
          )}
        </div>

        {/* Call Info */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-black/60 to-black/40 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
            <p className="text-sm font-medium">{otherUserName}</p>
          </div>
          <p className="text-xs opacity-75">Connected • Call in progress</p>
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 bg-gradient-to-r from-black/40 to-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <Button
            size="sm"
            variant={isAudioEnabled ? "secondary" : "destructive"}
            onClick={toggleAudio}
            className="rounded-full w-14 h-14 transition-all duration-200 hover:scale-105"
          >
            {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </Button>
          
          <Button
            size="sm"
            variant={isVideoEnabled ? "secondary" : "destructive"}
            onClick={toggleVideo}
            className="rounded-full w-14 h-14 transition-all duration-200 hover:scale-105"
          >
            {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </Button>
          
          <Button
            size="sm"
            variant={isScreenSharing ? "hero" : "outline"}
            onClick={startScreenShare}
            className="rounded-full w-14 h-14 transition-all duration-200 hover:scale-105"
          >
            <Monitor className="w-5 h-5" />
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            className="rounded-full w-14 h-14 transition-all duration-200 hover:scale-105 border-white/20 text-white hover:bg-white/10"
          >
            <Settings className="w-5 h-5" />
          </Button>
          
          <Button
            size="sm"
            variant="destructive"
            onClick={onEndCall}
            className="rounded-full w-14 h-14 transition-all duration-200 hover:scale-105 bg-red-500 hover:bg-red-600"
          >
            <PhoneOff className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default VideoCall;