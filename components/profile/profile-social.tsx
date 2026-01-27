"use client";

import { Youtube, Instagram, Music } from "lucide-react";

export function ProfileSocial() {
  return (
    <div className="bg-card border border-border rounded-xl p-8 max-w-auto">
      <h3 className="text-xl font-bold text-foreground mb-6">Social Media</h3>

      <div className="flex gap-4">
        <a
          href="#"
          className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors"
          aria-label="YouTube"
        >
          <Youtube className="w-6 h-6 text-white" />
        </a>

        <a
          href="#"
          className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-lg flex items-center justify-center transition-colors"
          aria-label="Instagram"
        >
          <Instagram className="w-6 h-6 text-white" />
        </a>

        <a
          href="#"
          className="w-12 h-12 bg-black hover:bg-gray-900 rounded-lg flex items-center justify-center transition-colors"
          aria-label="TikTok"
        >
          <Music className="w-6 h-6 text-white" />
        </a>
      </div>
    </div>
  );
}
