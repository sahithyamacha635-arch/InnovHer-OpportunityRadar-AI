
"use client";
import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { RightPanel } from '@/components/RightPanel';
import { FloatingChatbot } from '@/components/FloatingChatbot';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-8 overflow-y-auto max-h-[calc(100vh-64px)] scrollbar-hide">
          {children}
        </main>
      </div>
      <RightPanel />
      <FloatingChatbot />
    </div>
  );
}
