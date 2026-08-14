import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { ChartDataPoint } from '../types/dashboard';
import { TrendingUp, Layers, BarChart2 } from 'lucide-react';

interface RevenueTrendChartProps {
  data: ChartDataPoint[];
}

export const RevenueTrendChart: React.FC<RevenueTrendChartProps> = ({ data }) => {
  const [chartType, setChartType] = useState<'area' | 'line' | 'bar'>('area');
  const [activeMetric, setActiveMetric] = useState<'both' | 'revenue' | 'profit'>('both');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-3 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
          <p className="font-semibold text-slate-300 border-b border-slate-700/60 pb-1 mb-1">
            📅 {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 font-medium" style={{ color: entry.color }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                {entry.name}:
              </span>
              <span className="font-bold text-white">
                ${Number(entry.value).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 mb-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-cyan-400" /> Revenue & Profit Trend Analysis
          </h3>
          <p className="text-xs text-slate-400">Historical performance breakdown over time</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Metric Selector */}
          <div className="flex items-center bg-slate-900/90 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setActiveMetric('both')}
              className={`px-2.5 py-1 rounded transition font-medium ${
                activeMetric === 'both' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Both
            </button>
            <button
              onClick={() => setActiveMetric('revenue')}
              className={`px-2.5 py-1 rounded transition font-medium ${
                activeMetric === 'revenue' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setActiveMetric('profit')}
              className={`px-2.5 py-1 rounded transition font-medium ${
                activeMetric === 'profit' ? 'bg-emerald-500/20 text-emerald-300 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Profit
            </button>
          </div>

          {/* Chart Type Toggle */}
          <div className="flex items-center bg-slate-900/90 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setChartType('area')}
              className={`p-1.5 rounded transition ${
                chartType === 'area' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Area Chart"
            >
              <Layers className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`p-1.5 rounded transition ${
                chartType === 'bar' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Bar Chart"
            >
              <BarChart2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Recharts Container */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              {(activeMetric === 'both' || activeMetric === 'revenue') && (
                <Area type="monotone" dataKey="revenue" name="Total Revenue" stroke="#38bdf8" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              )}
              {(activeMetric === 'both' || activeMetric === 'profit') && (
                <Area type="monotone" dataKey="profit" name="Gross Profit" stroke="#34d399" strokeWidth={2.5} fillOpacity={1} fill="url(#colorProfit)" />
              )}
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              {(activeMetric === 'both' || activeMetric === 'revenue') && (
                <Bar dataKey="revenue" name="Total Revenue" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              )}
              {(activeMetric === 'both' || activeMetric === 'profit') && (
                <Bar dataKey="profit" name="Gross Profit" fill="#34d399" radius={[4, 4, 0, 0]} />
              )}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
