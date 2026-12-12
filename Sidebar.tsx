
"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Search, 
  Target, 
  MessageSquare, 
  BarChart3, 
  FileCheck, 
  Cpu, 
  Compass, 
  UserCircle,
  Zap,
  Radar,
  Map,
  Package,
  Crosshair,
  Plug
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Search, label: 'Opportunities', href: '/dashboard/opportunities' },
  { icon: Target, label: 'Success Predictor', href: '/dashboard/predictor' },
  { icon: MessageSquare, label: 'Career Copilot', href: '/dashboard/copilot' },
  { icon: BarChart3, label: 'Trend Radar', href: '/dashboard/trends' },
  { icon: FileCheck, label: 'Resume Analysis', href: '/dashboard/resume' },
  { icon: Cpu, label: 'Skill Gap Lab', href: '/dashboard/skill-gap' },
  { icon: Map, label: 'Skill Roadmap', href: '/dashboard/roadmap' },
  { icon: Package, label: 'App Packs', href: '/dashboard/packs' },
  { icon: Compass, label: 'Interview Sim', href: '/dashboard/interview' },
  { icon: Crosshair, label: 'Hunter Bot', href: '/dashboard/hunter' },
  { icon: Plug, label: 'Integrations', href: '/dashboard/integrations' },
  { icon: UserCircle, label: 'Profile', href: '/dashboard/profile' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 glass border-r border-white/5 h-screen sticky top-0 flex flex-col pt-6 z-40">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center">
          <Radar className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-lg tracking-tight">Radar <span className="gradient-text">AI</span></span>
      </div>

      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium transition-all group",
                isActive 
                  ? "bg-violet-600/10 text-violet-400 border border-violet-500/20" 
                  : "text-white/40 hover:text-white hover:bg-white/5 shadow-none"
              )}
            >
              <item.icon className={cn(
                "w-4 h-4 transition-colors",
                isActive ? "text-violet-400" : "text-white/30 group-hover:text-white"
              )} />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass bg-violet-600/5 border border-violet-500/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-violet-500/20">
              <Zap className="w-3 h-3 text-violet-400" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider">Hunter Bot</span>
            <span className="ml-auto text-[8px] bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded-full font-black">SCANNING</span>
          </div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
               animate={{ x: [-100, 200] }}
               transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
               className="h-full bg-violet-500 w-1/3 shadow-[0_0_10px_rgba(139,92,246,0.5)]" 
            />
          </div>
        </div>
      </div>
    </aside>
  );
};
