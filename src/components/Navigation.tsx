

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { 
//   Search, Bell, MessageCircle, User, Brain, Trophy, Users, BarChart3, LogOut, Shield, Menu, X 
// } from "lucide-react";
// import { useAuth } from "@/contexts/AuthContext";

// export const Navigation: React.FC = () => {
//   const { user, profile, signOut } = useAuth();
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const rolePath = profile?.role?.toLowerCase() || "student";

//   return (
//     <nav className="border-b border-border/40 bg-background/90 backdrop-blur-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
          
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary-blue to-primary-purple flex items-center justify-center">
//               <Brain className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-xl font-bold text-foreground">AlumniAI</h1>
//               <p className="text-xs text-muted-foreground">Smart Networking Platform</p>
//             </div>
//           </Link>

//           {/* Desktop Links */}
//           <div className="hidden md:flex items-center gap-6">
//             <Link to="/alumni"><Button variant="ghost" size="sm" className="gap-2"><Users className="w-4 h-4" />Discover Alumni</Button></Link>
//             <Link to="/mentorship"><Button variant="ghost" size="sm" className="gap-2"><MessageCircle className="w-4 h-4" />Mentorship</Button></Link>
//             <Link to="/career-insights"><Button variant="ghost" size="sm" className="gap-2"><BarChart3 className="w-4 h-4" />Career Insights</Button></Link>
//             <Link to="/leaderboard"><Button variant="ghost" size="sm" className="gap-2"><Trophy className="w-4 h-4" />Achievements<Badge variant="outline" className="ml-1">247</Badge></Button></Link>
//             {rolePath === "alumni" && <Link to="/alumni-dashboard"><Button variant="ghost" size="sm" className="gap-2"><BarChart3 className="w-4 h-4" />Alumni Dashboard</Button></Link>}
//           </div>

//           {/* Right Side */}
//           <div className="hidden md:flex items-center gap-3">
//             {user ? (
//               <>
//                 <Button variant="ghost" size="icon"><Search className="w-4 h-4" /></Button>
//                 <Button variant="ghost" size="icon" className="relative">
//                   <Bell className="w-4 h-4" />
//                   <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary-blue text-white text-xs flex items-center justify-center">3</Badge>
//                 </Button>

//                 {rolePath === 'admin' && (
//                   <Link to="/admin">
//                     <Button variant="outline" size="sm" className="gap-2"><Shield className="w-4 h-4" />Admin</Button>
//                   </Link>
//                 )}

//                 <Link
//                   to={`/${rolePath}/profile`}
//                   className="flex items-center gap-2 px-3 py-1 bg-muted rounded-lg cursor-pointer hover:bg-muted/90"
//                 >
//                   <User className="w-5 h-5 text-primary-blue" />
//                   <span className="text-sm font-medium">{profile?.full_name || user.email}</span>
//                   {profile?.points !== undefined && <Badge variant="secondary" className="ml-2 text-xs">{profile.points} pts</Badge>}
//                 </Link>

//                 <Button variant="ghost" size="icon" onClick={signOut}><LogOut className="w-4 h-4" /></Button>
//               </>
//             ) : (
//               <Link to="/auth"><Button variant="hero" size="sm">Join Platform</Button></Link>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
//               {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileOpen && (
//         <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-background/95">
//           <Link to="/alumni" className="block"><Button variant="ghost" size="sm" className="w-full">Discover Alumni</Button></Link>
//           <Link to="/mentorship" className="block"><Button variant="ghost" size="sm" className="w-full">Mentorship</Button></Link>
//           <Link to="/career-insights" className="block"><Button variant="ghost" size="sm" className="w-full">Career Insights</Button></Link>
//           <Link to="/leaderboard" className="block"><Button variant="ghost" size="sm" className="w-full">Achievements</Button></Link>
//           {rolePath === "alumni" && <Link to="/alumni-dashboard" className="block"><Button variant="ghost" size="sm" className="w-full">Alumni Dashboard</Button></Link>}
//           {user ? (
//             <>
//               <Link to={`/${rolePath}/profile`} className="block px-3 py-2 bg-muted rounded-lg hover:bg-muted/90">
//                 <User className="w-5 h-5 text-primary-blue inline mr-2" />
//                 {profile?.full_name || user.email}
//               </Link>
//               <Button variant="ghost" size="icon" onClick={signOut}><LogOut className="w-4 h-4" /></Button>
//             </>
//           ) : (
//             <Link to="/auth" className="block"><Button variant="hero" size="sm" className="w-full">Join Platform</Button></Link>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };






import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, Bell, MessageCircle, User, Brain, Trophy, Users, BarChart3, LogOut, Shield, Menu, X 
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export const Navigation: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const rolePath = profile?.role?.toLowerCase() || "student";

  return (
    <nav className="border-b border-border/40 bg-background/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:scale-105 transition-transform duration-200">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary-blue to-primary-purple flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">AlumniAI</h1>
              <p className="text-xs text-muted-foreground">Smart Networking Platform</p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/alumni">
              <Button variant="ghost" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150">
                <Users className="w-4 h-4" />Discover Alumni
              </Button>
            </Link>
            <Link to="/mentorship">
              <Button variant="ghost" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150">
                <MessageCircle className="w-4 h-4" />Mentorship
              </Button>
            </Link>
            <Link to="/career-insights">
              <Button variant="ghost" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150">
                <BarChart3 className="w-4 h-4" />Career Insights
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="ghost" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150">
                <Trophy className="w-4 h-4" />Achievements
                <Badge variant="outline" className="ml-1">247</Badge>
              </Button>
            </Link>
            {rolePath === "alumni" && (
              <Link to="/alumni-dashboard">
                <Button variant="ghost" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150">
                  <BarChart3 className="w-4 h-4" />Alumni Dashboard
                </Button>
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {/* <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform duration-150"><Search className="w-4 h-4" /></Button> */}
                <Button variant="ghost" size="icon" className="relative hover:scale-110 transition-transform duration-150">
                  <Bell className="w-4 h-4" />
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary-blue text-white text-xs flex items-center justify-center">3</Badge>
                </Button>

                {rolePath === 'admin' && (
                  <Link to="/admin">
                    <Button variant="outline" size="sm" className="gap-2 hover:scale-105 transition-transform duration-150"><Shield className="w-4 h-4" />Admin</Button>
                  </Link>
                )}

                {/* PROFILE ICON + PLACEHOLDER */}
                <Link
                  to={`/${rolePath}/profile`}
                  className="flex items-center gap-2 px-3 py-1 bg-muted rounded-lg cursor-pointer hover:bg-muted/90 hover:scale-105 transition-transform duration-200"
                >
                  {profile?.avatar ? (
                    <img src={profile.avatar} alt="Profile" className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-primary-blue flex items-center justify-center text-white font-semibold">
                      {profile?.full_name ? profile.full_name.charAt(0) : "U"}
                    </div>
                  )}
                  <span className="text-sm font-medium">{profile?.full_name || user.email}</span>
                  {profile?.points !== undefined && (
                    <Badge variant="secondary" className="ml-2 text-xs">{profile.points} pts</Badge>
                  )}
                </Link>

                <Button variant="ghost" size="icon" onClick={signOut} className="hover:scale-110 transition-transform duration-150"><LogOut className="w-4 h-4" /></Button>
              </>
            ) : (
              <Link to="/auth"><Button variant="hero" size="sm" className="hover:scale-105 transition-transform duration-150">Join Platform</Button></Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-background/95">
          <Link to="/alumni" className="block"><Button variant="ghost" size="sm" className="w-full">Discover Alumni</Button></Link>
          <Link to="/mentorship" className="block"><Button variant="ghost" size="sm" className="w-full">Mentorship</Button></Link>
          <Link to="/career-insights" className="block"><Button variant="ghost" size="sm" className="w-full">Career Insights</Button></Link>
          <Link to="/leaderboard" className="block"><Button variant="ghost" size="sm" className="w-full">Achievements</Button></Link>
          {rolePath === "alumni" && <Link to="/alumni-dashboard" className="block"><Button variant="ghost" size="sm" className="w-full">Alumni Dashboard</Button></Link>}
          {user ? (
            <>
              <Link to={`/${rolePath}/profile`} className="block px-3 py-2 bg-muted rounded-lg hover:bg-muted/90 flex items-center gap-2">
                {profile?.avatar ? (
                  <img src={profile.avatar} alt="Profile" className="w-6 h-6 rounded-full object-cover" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-primary-blue flex items-center justify-center text-white font-semibold">
                    {profile?.full_name ? profile.full_name.charAt(0) : "U"}
                  </div>
                )}
                {profile?.full_name || user.email}
              </Link>
              <Button variant="ghost" size="icon" onClick={signOut} className="hover:scale-110 transition-transform duration-150"><LogOut className="w-4 h-4" /></Button>
            </>
          ) : (
            <Link to="/auth" className="block"><Button variant="hero" size="sm" className="w-full">Join Platform</Button></Link>
          )}
        </div>
      )}
    </nav>
  );
};




