"use client";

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

export function ProfileBio() {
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
      <h3 className="text-xl font-bold text-foreground mb-6">
        Bio & other details
      </h3>

      <div className="grid grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Full Name
            </p>
            <p className="text-sm text-foreground">
              {user.givenName} {user.familyName}
            </p>
          </div>

          {/* Badges */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Badges
            </p>
            <div className="flex gap-2">
              <span className="text-foreground text-xs px-3 py-1 rounded-full font-medium">
                ◆ {user.gender}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Email
            </p>
            <p className="text-sm text-foreground">{user.email}</p>
          </div>

          {/* Phone Details */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Phone
            </p>
            <p className="text-sm text-foreground">{user.phoneNumber}</p>
          </div>

          {/* Availability */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Availability
            </p>
            <span className="inline-block bg-accent text-foreground text-xs px-3 py-1 rounded-full font-medium">
              ✓ Available for Collaboration
            </span>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Links
        </p>
        <p className="text-sm text-muted-foreground">
          #Drl, #Melancholic, #Hiphop-Us
        </p>
      </div>
    </div>
  );
}
