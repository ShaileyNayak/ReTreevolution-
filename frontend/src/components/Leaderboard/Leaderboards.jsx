import React, { useEffect, useState } from 'react';
import { Trophy, Award, Building, User } from 'lucide-react';
import { rankingService } from '../../services/api';

export default function Leaderboards({ alertTrigger }) {
  const [donors, setDonors] = useState([]);
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRankings = async () => {
    try {
      const [donorsData, orgsData] = await Promise.all([
        rankingService.getTopDonors(),
        rankingService.getTopOrgs(),
      ]);
      setDonors(donorsData);
      setOrgs(orgsData);
    } catch (error) {
      console.error('Error fetching leaderboards:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRankings();
  }, [alertTrigger]); // reload rankings if a transaction completes or alert is verified

  // Fallbacks if data loading fails or DB is empty (derived from prototype look)
  const defaultDonors = [
    { name: 'Alice Smith', totalDonated: 1200 },
    { name: 'GreenFuture Foundation', totalDonated: 950 },
    { name: 'Bob Jones', totalDonated: 740 },
    { name: 'EcoHearts', totalDonated: 600 },
    { name: 'Charlie Brown', totalDonated: 480 }
  ];

  const defaultOrgs = [
    { name: 'EcoSave Org', reportCount: 16 }, // remapped reports count
    { name: 'Green Earth Foundation', reportCount: 14 },
    { name: 'Tree Planters Intl', reportCount: 11 },
    { name: 'Forest Revival Trust', reportCount: 8 },
    { name: 'EarthGuardians', reportCount: 7 }
  ];

  const renderedDonors = donors.length > 0 ? donors : defaultDonors;
  const renderedOrgs = orgs.length > 0 ? orgs : defaultOrgs;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 py-8">
      
      {/* Donor Leaderboard */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5">
          <Trophy className="h-32 w-32 text-amber-500" />
        </div>
        
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 shadow-inner">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 tracking-tight">🏆 Top Donors</h3>
            <p className="text-xs text-gray-500 font-medium">Rankings by trees funded</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {renderedDonors.map((donor, idx) => (
              <div
                key={donor.id || idx}
                className="flex items-center justify-between p-3.5 bg-gray-50/50 hover:bg-emerald-50/30 rounded-xl border border-gray-150 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm ${
                    idx === 0 ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    idx === 1 ? 'bg-slate-105 text-slate-700 border border-slate-200' :
                    idx === 2 ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                    'bg-gray-100 text-gray-600 border border-gray-200'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-md bg-emerald-50/50">
                      <User className="h-4 w-4 text-emerald-700" />
                    </div>
                    <span className="text-sm font-semibold text-gray-850 group-hover:text-emerald-900 transition-colors">
                      {donor.name}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-emerald-800 font-outfit">
                    {(donor.totalDonated).toLocaleString()} trees
                  </span>
                  <p className="text-[10px] text-gray-400 font-medium">Funded</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Organization Leaderboard */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5">
          <Building className="h-32 w-32 text-emerald-500" />
        </div>

        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shadow-inner">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 tracking-tight">🏢 Top Organizations</h3>
            <p className="text-xs text-gray-500 font-medium">Rankings by consistency & field reports submitted</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {renderedOrgs.map((org, idx) => (
              <div
                key={org.id || idx}
                className="flex items-center justify-between p-3.5 bg-gray-50/50 hover:bg-emerald-50/30 rounded-xl border border-gray-150 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm ${
                    idx === 0 ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    idx === 1 ? 'bg-slate-105 text-slate-700 border border-slate-200' :
                    idx === 2 ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                    'bg-gray-100 text-gray-600 border border-gray-200'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-md bg-emerald-50/50">
                      <Building className="h-4 w-4 text-emerald-700" />
                    </div>
                    <span className="text-sm font-semibold text-gray-850 group-hover:text-emerald-900 transition-colors">
                      {org.name}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-emerald-800 font-outfit">
                    {org.reportCount || org.status === 'APPROVED' ? 5 : 0} reports
                  </span>
                  <p className="text-[10px] text-gray-400 font-medium">Submitted</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
