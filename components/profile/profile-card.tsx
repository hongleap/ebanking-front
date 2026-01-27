"use client";

import { CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useEffect, useState } from "react";

type User = {
  username: string;
  email?: string;
  familyName?: string;
  givenName?: string;
  phoneNumber?: string;
  gender?: string;
  // Add other properties as needed, e.g. email?: string;
};

export function ProfileCard() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("/auth/me", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then(setUser);
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="bg-card border border-border rounded-xl p-8 max-w-auto">
      <div className="flex flex-col items-center gap-6">
        {/* Avatar */}
        <div className="relative">
          <div className="w-60 h-60 rounded-full border-4 border-accent bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center overflow-hidden">
            <Avatar className="w-fit h-fit">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-accent rounded-full border-2 border-background" />
        </div>

        {/* Name and Status */}
        <div className="text-center">
          <div className="flex items-center gap-2 justify-center mb-2">
            <h2 className="text-4xl font-bold text-foreground">
              {user.username}
            </h2>
            <CheckCircle className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xl text-green-500">Verified User</p>
        </div>
      </div>
    </div>
  );
}
