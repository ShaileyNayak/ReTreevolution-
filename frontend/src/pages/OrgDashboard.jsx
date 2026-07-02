import React, { useEffect, useState } from 'react';
import { Building, Send, AlertTriangle, CheckCircle, ShieldX, Calendar } from 'lucide-react';
import { orgService } from '../services/api';

export default function OrgDashboard({ user }) {
  const [profile, setProfile] = useState(null);
  const [statusInfo, setStatusInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [onboardName, setOnboardName] = useState('');
  const [reportMonth, setReportMonth] = useState('');
  const [reportYear, setReportYear] = useState('');
  const [reportContent, setReportContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadOrgData = async () => {
    try {
      const statusData = await orgService.getStatus();
      setStatusInfo(statusData);
      setProfile(true); // Org profile exists
    } catch (err) {
      if (err.response?.status === 404) {
        // No organization profile found - needs onboarding
        setProfile(null);
      } else {
        console.error('Error fetching org profile:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadOrgData();
    }
  }, [user]);

  const handleOnboard = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await orgService.onboard(onboardName);
      setSuccess('Organization profile initialized successfully!');
      loadOrgData();
    } catch (err) {
      setError(err.response?.data?.message || 'Onboarding failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    const m = parseInt(reportMonth);
    const y = parseInt(reportYear);

    if (isNaN(m) || m < 1 || m > 12) {
      setError('Please choose a valid month (1-12).');
      setSubmitting(false);
      return;
    }
    if (isNaN(y) || y < 2000 || y > 2100) {
      setError('Please choose a valid year.');
      setSubmitting(false);
      return;
    }

    try {
      await orgService.submitReport(m, y, reportContent);
      setSuccess('Monthly field report submitted successfully!');
      setReportMonth('');
      setReportYear('');
      setReportContent('');
      loadOrgData(); // refresh grace status
    } catch (err) {
      setError(err.response?.data?.message || 'Report submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="h-12 w-12 border-4 border-[#1b5e20] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-500 font-semibold text-sm">Synchronizing organization profile workspace...</p>
      </div>
    );
  }

  // ONBOARDING WORKSPACE (if Org record missing in DB)
  if (!profile) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 font-inter space-y-6">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-gray-100 shadow-xl space-y-6">
          <div className="text-center">
            <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl inline-block shadow-inner mb-4">
              <Building className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-[#1b5e20] font-outfit">Onboard Organization</h2>
            <p className="text-sm text-gray-500 mt-1">
              Initialize your profile to submit afforestation reports and mint blockchain carbon credits.
            </p>
          </div>

          <form onSubmit={handleOnboard} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold text-center">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-750 rounded-lg text-xs font-semibold text-center">
                {success}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Organization Name
              </label>
              <input
                type="text"
                value={onboardName}
                onChange={(e) => setOnboardName(e.target.value)}
                placeholder="Green Horizon Trust"
                required
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-sm transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1b5e20] hover:bg-emerald-800 text-white font-bold py-3 rounded-lg text-sm shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95 disabled:bg-gray-300"
            >
              {submitting ? 'Initializing profile...' : 'Complete Onboarding'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ACTIVE DASHBOARD WORKSPACE (Org Onboarded)
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-inter">
      {/* Grace period Status Warning Banners */}
      {statusInfo?.status === 'SUSPENDED' ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-start gap-3 shadow-md">
          <ShieldX className="h-5 w-5 text-red-650 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 text-sm">Suspended Organization Status</h4>
            <p className="text-xs text-red-750 mt-1">
              Your profile is suspended because you failed to submit your monthly field reports within the 15-day grace period. Submit a monthly report immediately to restore status approval.
            </p>
          </div>
        </div>
      ) : statusInfo?.isGracePeriod ? (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-xl flex items-start gap-3 shadow-md animate-pulse">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-amber-800 text-sm">Monthly Report Grace Period Warning</h4>
            <p className="text-xs text-amber-750 mt-1">
              Your report is overdue. You have entered the 15-day grace period. You have approximately <strong>{statusInfo.daysRemaining} days</strong> remaining to submit a monthly report before profile suspension.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <CheckCircle className="h-5 w-5 text-emerald-650 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-emerald-800 text-sm">Active & Approved Partner Profile</h4>
            <p className="text-xs text-emerald-750 mt-1">
              Your status is compliant. Keep submitting your monthly reports to maintain approval and remain active on the global dashboard.
            </p>
          </div>
        </div>
      )}

      {/* Header Info */}
      <div className="bg-gradient-to-r from-[#1b5e20] to-emerald-750 text-white rounded-2xl p-6 md:p-8 shadow-lg">
        <span className="text-xs uppercase bg-emerald-500/20 text-emerald-250 border border-emerald-400/30 px-3 py-1 rounded-full font-bold">
          Partner Workspace
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-outfit mt-2">
          {user?.name || 'Afforestation Partner'} Profile
        </h2>
        <p className="text-sm text-emerald-100 font-light mt-1">
          Last Report Submission Timeline:{' '}
          <strong>
            {statusInfo?.lastReportDate
              ? new Date(statusInfo.lastReportDate).toLocaleDateString()
              : 'No reports uploaded yet'}
          </strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Report Submission Form */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2 font-outfit flex items-center gap-1.5">
            <Send className="h-5 w-5 text-emerald-750" /> Submit Monthly Report
          </h3>
          <p className="text-xs text-gray-500 mb-6 font-medium">
            Upload sapling counts, progress details, and visual links. Maintaining consistent reporting ensures carbon credits remain certified.
          </p>

          <form onSubmit={handleSubmitReport} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold text-center">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-750 rounded-lg text-xs font-semibold text-center">
                {success}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Month (1-12)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={reportMonth}
                  onChange={(e) => setReportMonth(e.target.value)}
                  placeholder="e.g. 6"
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Year</label>
                <input
                  type="number"
                  min="2000"
                  max="2100"
                  value={reportYear}
                  onChange={(e) => setReportYear(e.target.value)}
                  placeholder="e.g. 2026"
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Report Description & Visual Links
              </label>
              <textarea
                value={reportContent}
                onChange={(e) => setReportContent(e.target.value)}
                placeholder="Planted 500 saplings in sector A. Image: url_before, url_after"
                required
                rows="4"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-sm transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1b5e20] hover:bg-emerald-800 text-white font-bold py-3 rounded-lg text-sm shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95 disabled:bg-gray-300"
            >
              {submitting ? 'Submitting Report...' : 'Upload Field Verification'}
            </button>
          </form>
        </div>

        {/* Regulatory Guidelines */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-md space-y-4">
          <h3 className="text-lg font-bold text-gray-800 font-outfit">📋 Compliance Regulations</h3>
          <p className="text-xs text-gray-500 font-medium">
            Review afforestation compliance and carbon credits eligibility parameters to keep your status approved.
          </p>

          <div className="space-y-3.5 text-xs text-gray-650 leading-relaxed font-medium">
            <div className="flex gap-2.5">
              <Calendar className="h-4 w-4 text-[#1b5e20] shrink-0 mt-0.5" />
              <p>
                <strong>30-Day Reporting Target</strong>: Organizations must submit a field verification progress report every 30 days containing sapling counts and planting details.
              </p>
            </div>
            <div className="flex gap-2.5">
              <Calendar className="h-4 w-4 text-[#1b5e20] shrink-0 mt-0.5" />
              <p>
                <strong>15-Day Grace Period</strong>: Overdue reports enter a grace period. If not updated, the organization workspace is automatically suspended.
              </p>
            </div>
            <div className="flex gap-2.5">
              <Calendar className="h-4 w-4 text-[#1b5e20] shrink-0 mt-0.5" />
              <p>
                <strong>Carbon Credit Audits</strong>: All entries are linked to the blockchain escrow framework and checked via satellite canopy density mappings for credit minting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
