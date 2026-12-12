"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, Mic } from 'lucide-react';

const suggestions = [
  "What should I apply this week?",
  "How to crack ML internships?",
  "Which projects should I build?",
  "What skills am I missing?",
  "Create weekly roadmap"
];

const sampleResponses: Record<string, string> = {
  "What should I apply this week?": "Based on your profile, here are my top 3 picks this week:\n\n1. **Google STEP Internship** — 92% match, deadline in 2 days!\n2. **Meta Hackathon 2026** — 95% match, your full-stack skills are perfect\n3. **NVIDIA AI Research** — 88% match, brush up on CUDA first\n\nShall I generate application packs for any of these?",
  "How to crack ML internships?": "Here's your personalized ML internship strategy:\n\n📚 **Skills to strengthen:** PyTorch (you're at 75%), CUDA basics, MLOps\n🛠️ **Projects to build:** End-to-end ML pipeline, Deploy a model on AWS\n📝 **Resume tip:** Quantify your ML project outcomes\n⏰ **Timeline:** 6 weeks to interview-ready\n\nWant me to create a detailed roadmap?",
  "Which projects should I build?": "Based on your target roles and skill gaps:\n\n1. **Distributed ML Pipeline** → +15% match for NVIDIA\n2. **Real-time Analytics Dashboard** → +8% match for Google\n3. **Open Source CLI Tool** → GitHub visibility boost\n\nEach project addresses specific skill gaps. Want details?",
  "What skills am I missing?": "Comparing your profile to top successful applicants:\n\n🔴 **Critical gaps:** System Design, Docker, Kubernetes\n🟡 **Recommended:** AWS, Redis, GraphQL\n🟢 **Strong in:** React, Python, Node.js\n\nLearning Docker + AWS alone would boost your match score from 63% to 79%.",
  "Create weekly roadmap": "Here's your 4-week sprint plan:\n\n**Week 1:** Docker fundamentals + deploy a containerized app\n**Week 2:** AWS S3, EC2, Lambda basics + certifications\n**Week 3:** System Design patterns + mock interviews\n**Week 4:** Portfolio polish + apply to top 5 matches\n\nEstimated impact: +23% match score increase."
};

export const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: "Hey Alex! 👋 I'm your Career Copilot. I've scanned 243 new opportunities today. How can I help?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim() || isTyping) return;
    
    setMessages(prev => [...prev, { role: 'user' as const, text: msg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = sampleResponses[msg] || "I'll analyze that for you. Based on your profile data and current market trends, I recommend focusing on cloud infrastructure skills and applying to companies with high match scores this week. Want me to elaborate on any specific area?";
      setMessages(prev => [...prev, { role: 'assistant' as const, text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_40px_rgba(139,92,246,0.7)] transition-shadow"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-violet-500"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[60] w-[380px] max-h-[560px] rounded-3xl border border-white/10 bg-[#0a0a0b]/95 backdrop-blur-xl shadow-2xl shadow-violet-900/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 bg-gradient-to-r from-violet-600/10 to-blue-600/5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-[#0a0a0b]" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Career Copilot</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Online • Scanning</span>
                  </div>
                </div>
                <button className="ml-auto p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-all">
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide max-h-[320px]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-violet-600 text-white rounded-br-md'
                      : 'bg-white/5 border border-white/5 text-white/80 rounded-bl-md'
                  }`}>
                    <div className="whitespace-pre-line">{msg.text}</div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 p-3 rounded-2xl rounded-bl-md flex gap-1.5">
                    {[0,1,2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ y: [-2, 2, -2] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-violet-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Suggestions */}
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
              {suggestions.slice(0, 3).map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s)}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-white/50 hover:border-violet-500/40 hover:text-white/80 transition-all shrink-0"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="relative flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask your Career Copilot..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
                />
                <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white/40 hover:text-white">
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleSend()}
                  className="p-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_15px_rgba(139,92,246,0.3)] active:scale-95 transition-transform"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
