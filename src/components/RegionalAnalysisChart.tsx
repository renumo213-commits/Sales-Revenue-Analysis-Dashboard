import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { RegionDataPoint } from '../types/dashboard';
import { Globe } from 'lucide-react';

interface RegionalAnalysisChartProps {
  data: RegionDataPoint[];
}

export const RegionalAnalysisChart: React.FC<RegionalAnalysisChartProps> = ({ data }) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload as RegionDataPoint;
      return (
        <div className="glass-panel p-3 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
          <p className="font-bold text-white flex items-center gap-1">
            🌐 {item.region}
          </p>
          <div className="text-slate-300">
            Revenue: <span className="font-semibold text-cyan-400">${item.revenue.toLocaleString()}</span>
          </div>
          <div className="text-slate-300">
            Profit: <span className="font-semibold text-emerald-400">${item.profit.toLocaleString()}</span>
          </div>
          <div className="text-slate-300">
            Margin: <span className="font-semibold text-amber-400">{item.profitMargin}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe className="h-4 w-4 text-indigo-400" /> Regional Performance
            </h3>
            <p className="text-xs text-slate-400">Territory revenue & profit margins</p>
          </div>
        </div>

        {/* Horizontal Bar Chart */}
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={data} margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" fontSize={10} tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`} />
              <YAxis dataKey="region" type="category" stroke="#94a3b8" fontSize={10} width={80} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
