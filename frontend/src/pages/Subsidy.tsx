import React, { useMemo, useState } from 'react';
import { useTheme } from '../components/ThemeProvider';
import { fetchSubsidies, estimateSubsidyAmount, SchemeType, SubsidyScheme } from '../services/subsidy';

export default function Subsidy() {
  const { isDark } = useTheme();
  const [state, setState] = useState<string>('Karnataka');
  const [city, setCity] = useState<string>('Bengaluru');
  const [schemeType, setSchemeType] = useState<SchemeType>('rooftop_rwh');
  const [estimatedCost, setEstimatedCost] = useState<number>(120000);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SubsidyScheme[]>([]);
  const [error, setError] = useState<string | null>(null);

  const containerClass = useMemo(() => (
    `min-h-screen ${isDark ? 'bg-slate-900' : 'bg-gradient-to-br from-blue-50 to-green-50'} p-6`
  ), [isDark]);

  const cardClass = useMemo(() => (
    `rounded-2xl border shadow ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} p-6`
  ), [isDark]);

  const inputClass = useMemo(() => (
    `w-full rounded-lg border px-3 py-2 ${isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-800'}`
  ), [isDark]);

  const labelClass = useMemo(() => (
    `block text-sm mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`
  ), [isDark]);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSubsidies({ state, city, schemeType });
      setResults(data);
    } catch (e: any) {
      setError(e?.message || 'Failed to fetch subsidy info');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={containerClass}>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className={cardClass}>
          <h1 className={`text-2xl font-bold mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>Subsidy and Schemes</h1>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Check real-time availability of subsidies for Rooftop RWH and Artificial Recharge in your city/state, view scheme timelines, and estimate your effective cost after subsidy.</p>
        </div>

        {/* Controls */}
        <div className={cardClass}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className={labelClass}>State</label>
              <input className={inputClass} value={state} onChange={(e) => setState(e.target.value)} placeholder="e.g., Karnataka" />
            </div>
            <div>
              <label className={labelClass}>City</label>
              <input className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g., Bengaluru" />
            </div>
            <div>
              <label className={labelClass}>Scheme</label>
              <select className={inputClass} value={schemeType} onChange={(e) => setSchemeType(e.target.value as SchemeType)}>
                <option value="rooftop_rwh">Rooftop Rainwater Harvesting</option>
                <option value="artificial_recharge">Artificial Recharge</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Estimated Project Cost (INR)</label>
              <input type="number" className={inputClass} value={estimatedCost} onChange={(e) => setEstimatedCost(Number(e.target.value || 0))} min={0} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={handleSearch}
              disabled={loading}
              className={`px-4 py-2 rounded-xl font-medium ${isDark ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'} ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Checking…' : 'Check Availability'}
            </button>
          </div>
          {error && (
            <div className={`mt-4 text-sm ${isDark ? 'text-red-300' : 'text-red-600'}`}>{error}</div>
          )}
        </div>

        {/* Results */}
        <div className={cardClass}>
          <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>Results</h2>
          {results.length === 0 ? (
            <div className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>No matching schemes yet. Enter your state/city and check availability.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((s) => {
                const { subsidy, payable } = estimateSubsidyAmount(estimatedCost, s);
                return (
                  <div key={s.id} className={`rounded-xl border p-4 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{s.title}</div>
                        <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{s.authority}</div>
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${s.status === 'ongoing' ? 'bg-emerald-100 text-emerald-800' : s.status === 'upcoming' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'}`}>{s.status.toUpperCase()}</div>
                    </div>
                    <div className={`mt-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{s.description}</div>

                    {/* Timeline */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">Starts</div>
                        <div className="font-semibold">{new Date(s.startDate).toLocaleDateString()}</div>
                      </div>
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">Ends</div>
                        <div className="font-semibold">{s.endDate ? new Date(s.endDate).toLocaleDateString() : '—'}</div>
                      </div>
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">Coverage</div>
                        <div className="font-semibold">{Math.round(s.coverageRate * 100)}% up to ₹{s.maxCapINR.toLocaleString('en-IN')}</div>
                      </div>
                    </div>

                    {/* Cost breakdown */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">Estimated Cost</div>
                        <div className="font-semibold">₹{estimatedCost.toLocaleString('en-IN')}</div>
                      </div>
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">Subsidy</div>
                        <div className="font-semibold text-emerald-600">₹{subsidy.toLocaleString('en-IN')}</div>
                      </div>
                      <div className={`rounded-lg p-2 border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <div className="opacity-70">You Pay</div>
                        <div className="font-semibold">₹{payable.toLocaleString('en-IN')}</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex items-center gap-2">
                      {s.detailsUrl && (
                        <a href={s.detailsUrl} target="_blank" rel="noreferrer" className={`text-sm underline ${isDark ? 'text-blue-300 hover:text-blue-200' : 'text-blue-700 hover:text-blue-600'}`}>Read details</a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


