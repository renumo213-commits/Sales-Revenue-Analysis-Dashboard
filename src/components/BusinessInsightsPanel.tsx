import React from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  Info, 
  Lightbulb, 
  LineChart 
} from 'lucide-react';
import { BusinessInsight } from '../types/dashboard';

interface BusinessInsightsPanelProps {
  insights: BusinessInsight[];
}

export const BusinessInsightsPanel: React.FC<BusinessInsightsPanelProps> = ({ insights }) => {
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              Automated Business Insights & Intelligence
            </h3>
            <p className="text-xs text-slate-400">AI-generated growth opportunities, anomaly detection & revenue forecast</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Executive AI Summary
        </span>
      </div>

      {/* Insight Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((item) => {
          let badgeBg = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
          let icon = <TrendingUp className="h-4 w-4 text-cyan-400" />;

          if (item.type === 'positive') {
            badgeBg = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            icon = <TrendingUp className="h-4 w-4 text-emerald-400" />;
          } else if (item.type === 'warning' || item.type === 'negative') {
            badgeBg = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
            icon = <AlertTriangle className="h-4 w-4 text-rose-400" />;
          } else if (item.type === 'forecast') {
            badgeBg = 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
            icon = <LineChart className="h-4 w-4 text-indigo-400" />;
          } else {
            badgeBg = 'bg-slate-800 text-slate-300 border-slate-700';
            icon = <Info className="h-4 w-4 text-slate-400" />;
          }

          return (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {icon}
                    <span className="font-bold text-xs text-white">{item.title}</span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${badgeBg}`}>
                    {item.metric}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {item.description}
                </p>
              </div>

              {item.actionableTip && (
                <div className="pt-2 border-t border-slate-800/60 flex items-start gap-1.5 text-[11px] text-amber-300/90 font-medium">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{item.actionableTip}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
