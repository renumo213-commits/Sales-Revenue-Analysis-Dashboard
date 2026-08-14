import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { CategoryDataPoint } from '../types/dashboard';
import { PieChart as PieIcon, Tag } from 'lucide-react';

interface CategoryBreakdownChartProps {
  data: CategoryDataPoint[];
}

export const CategoryBreakdownChart: React.FC<CategoryBreakdownChartProps> = ({ data }) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload as CategoryDataPoint;
      return (
        <div className="glass-panel p-3 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
          <p className="font-bold text-white flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
            {item.name}
          </p>
          <div className="text-slate-300">
            Revenue: <span className="font-semibold text-white">${item.value.toLocaleString()}</span>
          </div>
          <div className="text-slate-300">
            Share: <span className="font-semibold text-cyan-400">{item.percentage}%</span>
          </div>
          <div className="text-slate-300">
            Profit: <span className="font-semibold text-emerald-400">${item.profit.toLocaleString()}</span>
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
              <PieIcon className="h-4 w-4 text-emerald-400" /> Revenue by Category
            </h3>
            <p className="text-xs text-slate-400">Share contribution across product lines</p>
          </div>
          <Tag className="h-4 w-4 text-slate-500" />
        </div>

        {/* Donut Chart */}
        <div className="h-48 w-full relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || '#38bdf8'} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Legend & Breakdown List */}
      <div className="mt-4 space-y-2 border-t border-slate-800/60 pt-3">
        {data.slice(0, 4).map((cat) => (
          <div key={cat.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
              <span className="text-slate-300 font-medium truncate max-w-[120px]">{cat.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-400 font-mono">${(cat.value / 1000).toFixed(1)}k</span>
              <span className="font-bold text-cyan-400 min-w-[36px] text-right">{cat.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
