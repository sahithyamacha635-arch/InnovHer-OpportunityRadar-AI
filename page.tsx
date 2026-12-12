
"use client";
import React, { useState } from 'react';
import { GlassCard } from '@/components/GlassCard';
import { mockOpportunities } from '@/data/MockData';
import { 
  Filter, 
  Bookmark, 
  Calendar,
  MapPin,
  ExternalLink,
  Target,
  CircleCheckBig,
  Info,
  TrendingUp,
  ArrowDownAZ,
  Clock,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const sortOptions = [
  { label: 'Best Match', key: 'matchScore' },
  { label: 'Nearest Deadline', key: 'deadline' },
  { label: 'Trending', key: 'trending' },
  { label: 'Highest Success', key: 'successProbability' },
];

export default function OpportunitiesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSort, setActiveSort] = useState('matchScore');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredOpportunities = activeFilter === 'all' 
    ? mockOpportunities 
    : mockOpportunities.filter(o => o.type === activeFilter);

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (activeSort === 'matchScore') return b.matchScore - a.matchScore;
    if (activeSort === 'successProbability') return b.successProbability - a.successProbability;
    return 0;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Explore Opportunities</h1>
          <p className="text-white/50">AI-curated roles, hackathons, and research positions matching your profile.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto relative">
          <button 
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm"
          >
            <ArrowDownAZ className="w-4 h-4" />
            Sort: {sortOptions.find(s => s.key === activeSort)?.label}
          </button>
          {showSortMenu && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-12 right-0 z-20 glass rounded-xl border border-white/10 p-2 min-w-[180px]"
            >
              {sortOptions.map(s => (
                <button
                  key={s.key}
                  onClick={() => { setActiveSort(s.key); setShowSortMenu(false); }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    activeSort === s.key ? 'bg-violet-600/20 text-violet-400' : 'text-white/60 hover:bg-white/5'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5 w-fit overflow-x-auto scrollbar-hide">
        {['all', 'internship', 'hackathon', 'research', 'scholarship', 'job'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              activeFilter === tab 
                ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]' 
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            {tab === 'all' ? 'All' : `${tab}s`}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-xs text-white/30 font-bold uppercase tracking-widest">
        {sortedOpportunities.length} opportunities found
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedOpportunities.map((opp, i) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard className="p-0 overflow-hidden border-white/5 group hover:border-violet-500/30 transition-all relative">
              {/* Top Banner */}
              <div className="h-1.5 bg-gradient-to-r from-violet-600 to-blue-600" />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#0a0a0b] border border-white/10 flex items-center justify-center text-xl font-bold group-hover:border-violet-500/30 transition-all">
                      {opp.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{opp.title}</h3>
                      <p className="text-sm text-white/50">{opp.company}</p>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/30 hover:text-white">
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>

                {/* Score Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="glass bg-white/[0.02] p-3 rounded-xl border-white/5">
                    <div className="text-[9px] text-white/30 uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
                      <Target className="w-3 h-3 text-violet-400" /> Match
                    </div>
                    <div className="text-lg font-bold gradient-text">{opp.matchScore}%</div>
                  </div>
                  <div className="glass bg-white/[0.02] p-3 rounded-xl border-white/5">
                    <div className="text-[9px] text-white/30 uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
                      <CircleCheckBig className="w-3 h-3 text-green-400" /> Select
                    </div>
                    <div className="text-lg font-bold text-green-400">{opp.successProbability}%</div>
                  </div>
                  <div className="glass bg-white/[0.02] p-3 rounded-xl border-white/5">
                    <div className="text-[9px] text-white/30 uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-blue-400" /> Offer
                    </div>
                    <div className="text-lg font-bold text-blue-400">{opp.offerProbability}%</div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-2 text-xs text-white/50">
                    <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span className="italic">&ldquo;{opp.whyRecommended}&rdquo;</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/50">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-red-400 font-bold">{opp.deadline}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {opp.location}
                    </div>
                    {opp.salary && (
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">{opp.salary}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {opp.requiredSkills.map(s => (
                    <span key={s} className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[9px] font-bold text-white/60">
                      {s}
                    </span>
                  ))}
                  {opp.missingSkills.map(s => (
                    <span key={s} className="px-2 py-1 rounded-md bg-red-500/5 border border-red-500/20 text-[9px] font-bold text-red-400">
                      -{s}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex-1 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition-all font-bold text-sm shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2">
                    Quick Apply
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button className="flex-1 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold text-sm text-white/70">
                    See Insights
                  </button>
                </div>
              </div>

              {/* Urgency Badge */}
              {opp.urgency === 'high' && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-[9px] font-black px-2 py-1 rounded-md animate-pulse uppercase tracking-tighter">
                  URGENT
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
