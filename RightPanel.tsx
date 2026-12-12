
"use client";
import React from 'react';
import { GlassCard } from './GlassCard';
import { Bell, Trophy, Zap, Clock } from 'lucide-react';

const notifications = [
  {
    id: 1,
    icon: Clock,
    title: "Deadline Approaching",
    description: "Google STEP internship applications close in 2 days.",
    time: "10m ago",
    color: "bg-orange-500"
  },
  {
    id: 2,
    icon: Trophy,
    title: "New Match Found",
    description: "Meta Hacker Cup matches your skill profile by 95%.",
    time: "2h ago",
    color: "bg-violet-500"
  },
  {
    id: 3,
    icon: Zap,
    title: "Trend Spike",
    description: "AI Research roles in Bangalore jumped by 24% this week.",
    time: "5h ago",
    color: "bg-blue-500"
  }
];

export const RightPanel = () => {
  return (
    <aside className="w-80 glass border-l border-white/5 h-screen sticky top-0 hidden xl:flex flex-col p-6 overflow-y-auto scrollbar-hide">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-bold flex items-center gap-2">
          <Bell className="w-4 h-4 text-violet-400" />
          Alert Center
        </h2>
        <span className="text-[10px] bg-violet-600/20 text-violet-400 px-2 py-0.5 rounded-full font-bold">4 NEW</span>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <GlassCard key={notif.id} className="p-4 hover:bg-white/[0.03] transition-colors border-white/5">
            <div className="flex gap-4">
              <div className={`w-8 h-8 rounded-lg ${notif.color} bg-opacity-20 flex items-center justify-center shrink-0`}>
                <notif.icon className={`w-4 h-4 ${notif.color.replace('bg-', 'text-')}`} />
              </div>
              <div>
                <h3 className="text-xs font-bold mb-1">{notif.title}</h3>
                <p className="text-[11px] text-white/50 leading-relaxed mb-2">
                  {notif.description}
                </p>
                <span className="text-[9px] text-white/30 font-medium uppercase tracking-wider">{notif.time}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="font-bold flex items-center gap-2 mb-6">
          <Zap className="w-4 h-4 text-violet-400" />
          Daily Roadmap
        </h2>
        <div className="space-y-4">
          <div className="relative pl-6 border-l border-white/10 space-y-8">
            <div className="relative">
              <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
              <h3 className="text-xs font-bold">Review Resume</h3>
              <p className="text-[11px] text-white/40">Complete NVIDIA research tailoring</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-white/10" />
              <h3 className="text-xs font-bold">Practice DSA</h3>
              <p className="text-[11px] text-white/40">Solve 3 Hard problems on LeetCode</p>
            </div>
            <div className="relative opacity-40">
              <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-white/10" />
              <h3 className="text-xs font-bold">Apply to Google</h3>
              <p className="text-[11px] text-white/40">Submit application pack</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
