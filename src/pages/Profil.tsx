import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";

export const Profile: React.FC = () => {
  const { user, profile } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md border border-gray-200">
        {/* Profile Picture */}
        <div className="flex justify-center mb-4">
          {profile?.avatar ? (
            <img
              src={profile.avatar}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-primary-blue"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-primary-blue flex items-center justify-center text-white text-4xl font-bold border-2 border-primary-blue">
              {profile?.full_name ? profile.full_name.charAt(0) : "U"}
            </div>
          )}
        </div>

        {/* Name and Role */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">{profile?.full_name || user.email}</h2>
          <p className="text-sm text-gray-500">@{profile?.username || "username"}</p>
          <Badge variant="secondary" className="mt-2">
            {profile?.role?.toUpperCase() || "STUDENT"}
          </Badge>
        </div>

        {/* Details */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-gray-700">
            <span className="font-medium">Email:</span>
            <span>{user.email}</span>
          </div>
          {profile?.role && (
            <div className="flex justify-between text-gray-700">
              <span className="font-medium">Role:</span>
              <span>{profile.role.charAt(0).toUpperCase() + profile.role.slice(1)}</span>
            </div>
          )}
          {profile?.points !== undefined && (
            <div className="flex justify-between text-gray-700">
              <span className="font-medium">Points:</span>
              <span>{profile.points} pts</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
