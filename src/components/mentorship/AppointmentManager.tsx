import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Video,
  MessageCircle,
  Users
} from "lucide-react";
import { format } from "date-fns";

interface Appointment {
  id: string;
  title: string;
  description: string;
  scheduled_date: string;
  duration_minutes: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  meeting_link?: string;
  student_id: string;
  mentor_id: string;
  student?: {
    full_name: string;
    email: string;
  };
  mentor?: {
    full_name: string;
    email: string;
  };
}

interface AppointmentManagerProps {
  userRole: 'student' | 'alumni';
  onStartVideoCall?: (appointmentId: string) => void;
  onOpenChat?: (userId: string, userName: string, avatar?: string) => void;
}

const AppointmentManager: React.FC<AppointmentManagerProps> = ({
  userRole,
  onStartVideoCall,
  onOpenChat
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadAppointments();
      subscribeToAppointments();
    }
  }, [user]);

  const loadAppointments = async () => {
    if (!user) return;

    try {
      const query = supabase
        .from('appointments')
        .select(`
          *,
          student:profiles!appointments_student_id_fkey(full_name, email),
          mentor:profiles!appointments_mentor_id_fkey(full_name, email)
        `)
        .order('scheduled_date', { ascending: true });

      if (userRole === 'student') {
        query.eq('student_id', user.id);
      } else {
        query.eq('mentor_id', user.id);
      }

      const { data, error } = await query;

      if (error) throw error;
      setAppointments((data || []) as Appointment[]);
    } catch (error) {
      console.error('Error loading appointments:', error);
      toast({
        title: "Error",
        description: "Failed to load appointments",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const subscribeToAppointments = () => {
    const channel = supabase
      .channel('appointments')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments'
        },
        () => {
          loadAppointments();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const updateAppointmentStatus = async (appointmentId: string, status: 'approved' | 'rejected') => {
    try {
      const meetingLink = status === 'approved' 
        ? `https://meet.google.com/${Math.random().toString(36).substr(2, 9)}`
        : null;

      const { error } = await supabase
        .from('appointments')
        .update({ 
          status,
          meeting_link: meetingLink
        })
        .eq('id', appointmentId);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Appointment ${status}`,
      });

      loadAppointments();
    } catch (error) {
      console.error('Error updating appointment:', error);
      toast({
        title: "Error",
        description: "Failed to update appointment",
        variant: "destructive"
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'approved': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'completed': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'cancelled': return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">Loading appointments...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border/50">
        <CardTitle className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-primary to-secondary rounded-lg">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          {userRole === 'student' ? 'My Appointments' : 'Appointment Requests'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {appointments.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No appointments yet</p>
          </div>
        ) : (
            appointments.map((appointment) => (
            <Card key={appointment.id} className="p-5 border-0 bg-gradient-to-r from-card to-card/50 hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="space-y-1">
                  <h4 className="font-semibold text-lg text-foreground">{appointment.title}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {userRole === 'student' 
                      ? `Session with ${appointment.mentor?.full_name}`
                      : `Request from ${appointment.student?.full_name}`
                    }
                  </p>
                </div>
                <Badge variant="outline" className={`${getStatusColor(appointment.status)} font-medium capitalize`}>
                  {appointment.status}
                </Badge>
              </div>

              {appointment.description && (
                <p className="text-sm text-muted-foreground mb-3">
                  {appointment.description}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-accent/20 px-3 py-2 rounded-lg">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-medium">{format(new Date(appointment.scheduled_date), 'PPP')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-accent/20 px-3 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-medium">
                    {format(new Date(appointment.scheduled_date), 'p')} • {appointment.duration_minutes}m
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {userRole === 'alumni' && appointment.status === 'pending' && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => updateAppointmentStatus(appointment.id, 'approved')}
                      className="bg-gradient-to-r from-success-green to-success-green/80 hover:from-success-green/90 hover:to-success-green/70 text-white border-0"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => updateAppointmentStatus(appointment.id, 'rejected')}
                      className="hover:scale-105 transition-transform duration-200"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </>
                )}

                {appointment.status === 'approved' && (
                  <>
                    <Button
                      size="sm"
                      variant="hero"
                      onClick={() => onStartVideoCall?.(appointment.id)}
                      className="hover:scale-105 transition-all duration-200"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Join Call
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const otherId = userRole === 'student' 
                          ? appointment.mentor_id 
                          : appointment.student_id;
                        const otherName = userRole === 'student'
                          ? appointment.mentor?.full_name || 'Mentor'
                          : appointment.student?.full_name || 'Student';
                        onOpenChat?.(otherId, otherName);
                      }}
                      className="hover:bg-primary/10 hover:border-primary/50 transition-all duration-200"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  </>
                )}
              </div>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default AppointmentManager;