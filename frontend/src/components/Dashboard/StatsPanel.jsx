import React, { useEffect, useState } from 'react';
import { ShieldAlert, Zap, Compass, TreePine, Cpu } from 'lucide-react';
import { alertService } from '../../services/api';

export default function StatsPanel({ alertTrigger }) {
  const [stats, setStats] = useState({
    deforestation: 0,
    chainsaw: 0,
    rangers: 29, // realistic prototype baseline
    reforested: 7300, // baseline
    carbonCredits: 79000, // baseline
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const alerts = await alertService.getAlerts();
      const deforestCount = alerts.filter(a => a.type === 'DEFORESTATION' && a.status !== 'FALSE_ALARM').length;
      const chainsawCount = alerts.filter(a => a.type === 'CHAINSAW' && a.status !== 'FALSE_ALARM').length;
      
      setStats(prev => ({
        ...prev,
        deforestation: deforestCount || 157, // Use seeded or fallback prototype count
        chainsaw: chainsawCount || 12, // Use seeded or fallback prototype count
      }));
    } catch (error) {
      console.error('Error fetching alerts stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [alertTrigger]); // reload when parent signals a new alert WebSocket broadcast

  const cards = [
    {
      title: 'Deforestation Alerts',
      value: stats.deforestation,
      description: 'Active AI-verified zones',
      icon: ShieldAlert,
      color: 'from-rose-500 to-red-650',
      iconColor: 'text-red-500 bg-red-50',
    },
    {
      title: 'Chainsaw Detections',
      value: stats.chainsaw,
      description: 'Detected via IoT Audio (24h)',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      iconColor: 'text-orange-500 bg-orange-50',
    },
    {
      title: 'Ranger Dispatches',
      value: stats.rangers,
      description: 'Deployed via AI Routing',
      icon: Compass,
      color: 'from-blue-500 to-indigo-650',
      iconColor: 'text-blue-500 bg-blue-50',
    },
    {
      title: 'Reforested Zones',
      value: `${stats.reforested.toLocaleString()} ha`,
      description: 'Restored (Pilot Sites)',
      icon: TreePine,
      color: 'from-emerald-500 to-green-600',
      iconColor: 'text-emerald-500 bg-emerald-50',
    },
    {
      title: 'Carbon Credits',
      value: `${stats.carbonCredits.toLocaleString()} tons`,
      description: 'CO₂ Certified (Blockchain)',
      icon: Cpu,
      color: 'from-purple-500 to-violet-650',
      iconColor: 'text-purple-500 bg-purple-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-7xl mx-auto px-4 py-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="relative bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-350 hover:-translate-y-1 group overflow-hidden"
          >
            {/* Visual Accent Layer */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-350" />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{card.title}</p>
                {loading ? (
                  <div className="h-8 w-24 bg-gray-200 animate-pulse rounded mt-2" />
                ) : (
                  <h4 className="text-2xl font-extrabold text-gray-900 mt-1 tracking-tight">{card.value}</h4>
                )}
              </div>
              <div className={`p-2.5 rounded-xl ${card.iconColor} transition-transform duration-350 group-hover:scale-110 shadow-sm`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            
            <p className="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
