// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./contexts/AuthContext";
// import { Navigation } from "./components/Navigation";
// import Home from "./pages/Home";
// import Leaderboard from "./pages/Leaderboard";
// import Alumni from "./pages/Alumni";
// import Mentorship from "./pages/Mentorship";
// import CareerInsights from "./pages/CareerInsights";
// import Auth from "./pages/Auth";
// import Admin from "./pages/Admin";
// import AlumniDashboard from "./pages/AlumniDashboard";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <AuthProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <div className="min-h-screen bg-background">
//             <Navigation />
//             <main>
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/leaderboard" element={<Leaderboard />} />
//                 <Route path="/alumni" element={<Alumni />} />
//                 <Route path="/mentorship" element={<Mentorship />} />
//                 <Route path="/career-insights" element={<CareerInsights />} />
//                 <Route path="/auth" element={<Auth />} />
//                 <Route path="/admin" element={<Admin />} />
//                 <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
//                 {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//                 <Route path="*" element={<NotFound />} />
//               </Routes>
//             </main>
//           </div>
//         </BrowserRouter>
//       </AuthProvider>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;




import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Navigation } from "./components/Navigation";

import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import Alumni from "./pages/Alumni";
import Mentorship from "./pages/Mentorship";
import CareerInsights from "./pages/CareerInsights";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import AlumniDashboard from "./pages/AlumniDashboard";
import StudentProfile from "./pages/StudentProfile";
import AlumniProfile from "./pages/AlumniProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <Router>
          <div className="min-h-screen bg-background">
            <Navigation />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/alumni" element={<Alumni />} />
                <Route path="/mentorship" element={<Mentorship />} />
                <Route path="/career-insights" element={<CareerInsights />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
                
                {/* Profile routes */}
                <Route path="/student/profile" element={<StudentProfile />} />
                <Route path="/alumni/profile" element={<AlumniProfile />} />

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
