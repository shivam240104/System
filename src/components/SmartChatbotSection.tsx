



import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  MessageCircle, 
  Bot, 
  Sparkles,
  Send,
  Mic,
  Users,
  MapPin,
  Briefcase,
  Star
} from "lucide-react";
import { useState } from "react";

export const SmartChatbotSection = () => {
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [chatExamples, setChatExamples] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const quickQueries = [
    "Find software engineers at Google",
    "Alumni in San Francisco",
    "Product managers from 2018",
    "Machine learning experts"
  ];

  // Handle sending query
  const handleSendQuery = async () => {
    if (!query.trim()) return;

    // Add user message
    const userMessage = {
      type: "user",
      message: query,
      time: new Date().toLocaleTimeString(),
    };
    setChatExamples(prev => [...prev, userMessage]);

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();

      const botMessage = {
        type: "bot",
        message: data.message || "Here are some results:",
        time: new Date().toLocaleTimeString(),
        results: data.results || [],
      };

      setChatExamples(prev => [...prev, botMessage]);
      setQuery("");
    } catch (err) {
      console.error(err);
      const errorMessage = {
        type: "bot",
        message: "⚠️ Oops! Something went wrong while fetching results.",
        time: new Date().toLocaleTimeString(),
      };
      setChatExamples(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 bg-primary-blue/10 text-primary-blue border-primary-blue/20">
            <Bot className="w-4 h-4 mr-1" />
            AI-Powered Assistant
          </Badge>
          <h2 className="text-3xl font-bold mb-4">Smart Chatbot Assistant</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ask our AI assistant to find alumni by industry, location, skills, graduation year, 
            or any other criteria. Get instant, personalized recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Chat Interface */}
          <Card className="border-0 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-blue to-primary-purple flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                Alumni Assistant
                <Badge variant="secondary" className="ml-auto">
                  {loading ? "Typing..." : "Online"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Chat Messages */}
              <div className="space-y-4 h-80 overflow-y-auto p-4 bg-secondary/20 rounded-lg">
                {chatExamples.map((chat, index) => (
                  <div key={index} className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] ${
                      chat.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-card border'
                    } rounded-lg p-3`}>
                      <p className="text-sm">{chat.message}</p>
                      <p className="text-xs opacity-70 mt-1">{chat.time}</p>
                      {chat.results && (
                        <div className="mt-3 space-y-2">
                          {chat.results.map((result: any, i: number) => (
                            <div key={i} className="bg-secondary/50 rounded p-2 text-xs">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{result.name}</span>
                                <Badge variant="outline" className="text-xs">{result.match}</Badge>
                              </div>
                              <p className="text-muted-foreground">{result.role} at {result.company}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="text-sm text-muted-foreground italic">Assistant is thinking...</div>
                )}
              </div>

              {/* Input Area */}
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input 
                    placeholder="Ask me to find alumni..." 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pr-10"
                    onKeyDown={(e) => e.key === "Enter" && handleSendQuery()}
                  />
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className={`absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0 ${
                      isListening ? 'text-destructive animate-pulse' : ''
                    }`}
                    onClick={() => setIsListening(!isListening)}
                  >
                    <Mic className="w-3 h-3" />
                  </Button>
                </div>
                <Button size="sm" className="px-3" onClick={handleSendQuery} disabled={loading}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Query Buttons */}
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Try these examples:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQueries.map((q, index) => (
                    <Button 
                      key={index} 
                      variant="outline" 
                      size="sm" 
                      className="text-xs"
                      onClick={() => {
                        setQuery(q);
                        handleSendQuery();
                      }}
                      disabled={loading}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features & Capabilities (unchanged) */}
          <div className="space-y-6">
            {/* ... same as before ... */}
          </div>
        </div>
      </div>
    </section>
  );
};
