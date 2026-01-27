"use client";

import { MoreVertical, Play } from "lucide-react";

export function ProfileProductions() {
  const productions = [
    {
      title: "Midnight Echo",
      timing: "3:42",
      listens: "12,504",
    },
    {
      title: "Neon Dreams",
      timing: "4:15",
      listens: "8,932",
    },
    {
      title: "Digital Waves",
      timing: "3:28",
      listens: "15,267",
    },
    {
      title: "Cosmic Journey",
      timing: "5:03",
      listens: "6,541",
    },
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-8 max-w-auto">
      <h3 className="text-xl font-bold text-foreground mb-6">My Productions</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Title
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Timing
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                No. of Listens
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {productions.map((production, idx) => (
              <tr
                key={idx}
                className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
              >
                <td className="py-4 px-4 text-sm text-foreground">
                  {production.title}
                </td>
                <td className="py-4 px-4 text-sm text-muted-foreground">
                  {production.timing}
                </td>
                <td className="py-4 px-4 text-sm text-foreground">
                  {production.listens}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      aria-label="Play"
                    >
                      <Play className="w-4 h-4 text-accent fill-accent" />
                    </button>
                    <button
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                      aria-label="More options"
                    >
                      <MoreVertical className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
