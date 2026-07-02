import React from 'react';
import StatsPanel from '../components/Dashboard/StatsPanel';
import Map from '../components/Map/Map';
import Leaderboards from '../components/Leaderboard/Leaderboards';
import { Leaf } from 'lucide-react';

export default function Home({ alertTrigger, onNewAlertObserved }) {
  return (
    <div className="pb-16">
      {/* Banner / Hero Section */}
      <div className="bg-gradient-to-br from-[#1b5e20] to-[#2e7d32] text-white text-center py-12 px-4 shadow-lg border-b border-green-800">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 px-4 py-1.5 rounded-full text-emerald-250 text-xs font-semibold uppercase tracking-wider animate-pulse">
            <Leaf className="h-3.5 w-3.5" /> Satellite, IoT & AI Enabled
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit">
            🌳 ReTreevolution
          </h2>
          <p className="text-base sm:text-lg text-emerald-100 font-light max-w-2xl mx-auto leading-relaxed">
            Real-time forest monitoring with AI, IoT, Drone, Satellite & Blockchain Technology. We connect donors and organizations to trace forest restoration transparently.
          </p>
        </div>
      </div>

      {/* Dynamic Key Performance Metrics */}
      <StatsPanel alertTrigger={alertTrigger} />

      {/* Main Map Workspace Section */}
      <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 gap-8">
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-3 tracking-tight font-outfit flex items-center gap-2">
            🛰️ Real-Time Ecosystem Alert Map
          </h3>
          <Map alertTrigger={alertTrigger} onNewAlertObserved={onNewAlertObserved} />
        </div>
        
        {/* EpiCollect5 Embed Workspace Section */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2 tracking-tight font-outfit">
            📸 EpiCollect5 Community Field Reports
          </h3>
          <p className="text-xs text-gray-500 mb-4 font-medium">
            View field verification photos and afforestation updates uploaded by rangers and volunteers in real time.
          </p>
          <div className="rounded-xl overflow-hidden border border-gray-150 shadow-inner">
            <iframe
              className="w-full h-[500px]"
              title="EpiCollect5 Form Embed"
              src="https://five.epicollect.net/project/greenwatch/form?embedded=true"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Ranks & Leaderboards Section */}
      <Leaderboards alertTrigger={alertTrigger} />
    </div>
  );
}
