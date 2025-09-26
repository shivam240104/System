import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Calendar, 
  Users, 
  Video, 
  Headphones,
  Globe,
  Clock,
  MapPin,
  Star,
  Play,
  Eye,
  Mic
} from "lucide-react";

export const VirtualEventsSection = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "AI in Healthcare Symposium",
      date: "Dec 15, 2024",
      time: "2:00 PM EST",
      type: "Symposium",
      attendees: 847,
      speaker: "Dr. Sarah Chen",
      company: "Johns Hopkins",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=200&fit=crop",
      tags: ["AI", "Healthcare", "Innovation"],
      isLive: false
    },
    {
      id: 2,
      title: "Tech Career Networking Mixer",
      date: "Dec 12, 2024",
      time: "6:00 PM PST",
      type: "Networking",
      attendees: 234,
      speaker: "Multiple Speakers",
      company: "Various Tech Companies",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop",
      tags: ["Networking", "Career", "Tech"],
      isLive: true
    },
    {
      id: 3,
      title: "Alumni Startup Pitch Competition",
      date: "Dec 20, 2024",
      time: "4:00 PM EST",
      type: "Competition",
      attendees: 156,
      speaker: "Panel of VCs",
      company: "Venture Capital Firms",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop",
      tags: ["Startup", "Pitch", "Investment"],
      isLive: false
    }
  ];

  const eventTypes = [
    {
      name: "Virtual Reunions",
      description: "Reconnect with classmates in immersive 3D environments",
      icon: Users,
      color: "from-primary-blue to-primary-purple",
      count: "12 this month"
    },
    {
      name: "Career Workshops",
      description: "Interactive sessions with industry leaders",
      icon: Headphones,
      color: "from-success-green to-success-green/80",
      count: "8 workshops"
    },
    {
      name: "Networking Events",
      description: "Speed networking with AI-matched connections",
      icon: Globe,
      color: "from-primary-purple to-accent",
      count: "Weekly events"
    },
    {
      name: "Industry Symposiums",
      description: "Deep dive sessions on emerging technologies",
      icon: Award,
      color: "from-warning-orange to-warning-orange/80",
      count: "Monthly series"
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 bg-primary-purple/10 text-primary-purple border-primary-purple/20">
            <Award className="w-4 h-4 mr-1" />
            Virtual Experience Platform
          </Badge>
          <h2 className="text-3xl font-bold mb-4">Immersive Virtual Events</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join virtual reunions, workshops, and networking events in stunning 3D environments. 
            Connect with alumni worldwide without leaving your home.
          </p>
        </div>

        {/* Event Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {eventTypes.map((type, index) => (
            <Card key={index} className="border-0 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${type.color} mx-auto mb-4 flex items-center justify-center`}>
                  <type.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{type.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{type.description}</p>
                <Badge variant="secondary" className="text-xs">{type.count}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Upcoming Events */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Upcoming Events</h3>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              View Full Calendar
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="border-0 bg-card/80 backdrop-blur-sm overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {event.isLive && (
                    <Badge className="absolute top-3 left-3 bg-destructive text-white animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-white mr-1" />
                      LIVE
                    </Badge>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary">{event.type}</Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 line-clamp-2">{event.title}</h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                      <Clock className="w-4 h-4 ml-2" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{event.attendees} attending</span>
                      <Eye className="w-4 h-4 ml-2" />
                      <span>Public</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <Mic className="w-4 h-4 text-primary" />
                      <span className="font-medium">{event.speaker}</span>
                      <span className="text-muted-foreground">from {event.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {event.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {event.isLive ? (
                      <Button className="flex-1" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Join Live
                      </Button>
                    ) : (
                      <Button variant="outline" className="flex-1" size="sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        RSVP
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Star className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Virtual Environment Preview */}
        <Card className="border-0 bg-gradient-to-r from-primary-purple/5 to-accent/5">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Experience the Future of Networking</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-purple mt-2" />
                    <div>
                      <p className="font-medium">Immersive 3D Environments</p>
                      <p className="text-sm text-muted-foreground">Navigate realistic virtual venues and conference spaces</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-blue mt-2" />
                    <div>
                      <p className="font-medium">Spatial Audio & Video</p>
                      <p className="text-sm text-muted-foreground">Crystal-clear communication with proximity-based audio</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-success-green mt-2" />
                    <div>
                      <p className="font-medium">Interactive Elements</p>
                      <p className="text-sm text-muted-foreground">Whiteboards, presentations, and collaboration tools</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-warning-orange mt-2" />
                    <div>
                      <p className="font-medium">AI-Powered Matchmaking</p>
                      <p className="text-sm text-muted-foreground">Smart introductions based on interests and goals</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button size="lg">
                    <Video className="w-5 h-5 mr-2" />
                    Try Virtual Tour
                  </Button>
                  <Button variant="outline" size="lg">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-primary-blue/20 to-primary-purple/20 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Video className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold">Virtual Environment Preview</p>
                    <p className="text-muted-foreground">Interactive 3D spaces for networking</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};