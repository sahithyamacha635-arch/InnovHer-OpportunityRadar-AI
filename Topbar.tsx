
"use client";
import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export const Topbar = () => {
  return (
    <header className="h-16 border-b border-white/5 px-8 flex items-center justify-between glass z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-violet-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search opportunities, skills, or companies..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/40 transition-all"
          />
        </div>
      </div>

      <div className="ml-8 flex items-center gap-4">
        <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors relative">
          <Bell className="w-5 h-5 text-white/70" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-violet-500 rounded-full border-2 border-[#050505]" />
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold">Alex Johnson</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider">Premium Member</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center border border-white/20">
            <User className="text-white w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};
