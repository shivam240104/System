import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";

const StudentProfile: React.FC = () => {
  const { user, profile } = useAuth();

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md hover:shadow-xl transition-shadow duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl text-gray-400">
            {profile?.full_name?.[0] || user.email[0]}
          </div>
          <h2 className="text-xl font-semibold">{profile?.full_name || user.email}</h2>
          <p className="text-gray-500">{user.email}</p>
          <p className="text-sm font-medium">{profile?.role === "student" ? "Student" : "Alumni"}</p>
          {profile?.points !== undefined && (
            <Badge variant="secondary">{profile.points} pts</Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
