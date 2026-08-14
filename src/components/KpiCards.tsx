import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  ShoppingBag, 
  Target, 
  Percent, 
  CreditCard 
} from 'lucide-react';
import { KpiSummary } from '../types/dashboard';

interface KpiCardsProps {
  kpi: KpiSummary;
}

export const KpiCards: React.FC<KpiCardsProps> = ({ kpi }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {/* 1. Total Revenue */}
      <div className="glass-card glass-card-hover p-4 rounded-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Total Revenue</span>
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <DollarSign className="h-4 w-4" />
          </div>
        </div>
        <div className="text-2xl font-extrabold text-white tracking-tight">
          ${kpi.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
          {kpi.revenueGrowth >= 0 ? (
            <span className="flex items-center text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              <TrendingUp className="h-3 w-3 mr-0.5" /> +{kpi.revenueGrowth}%
            </span>
          ) : (
            <span className="flex items-center text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
              <TrendingDown className="h-3 w-3 mr-0.5" /> {kpi.revenueGrowth}%
            </span>
          )}
          <span className="text-slate-500 font-normal">vs previous period</span>
        </div>
      </div>

      {/* 2. Gross Profit */}
      <div className="glass-card glass-card-hover p-4 rounded-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Gross Profit</span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Percent className="h-4 w-4" />
          </div>
        </div>
        <div className="text-2xl font-extrabold text-white tracking-tight">
          ${kpi.totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {kpi.profitMargin}% Margin
          </span>
          <span className="text-slate-500">Net Profit Ratio</span>
        </div>
      </div>

      {/* 3. Total Volume / Units */}
      <div className="glass-card glass-card-hover p-4 rounded-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Units Sold</span>
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <ShoppingBag className="h-4 w-4" />
          </div>
        </div>
        <div className="text-2xl font-extrabold text-white tracking-tight">
          {kpi.totalUnits.toLocaleString()}
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
          <span className="flex items-center text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">
            <TrendingUp className="h-3 w-3 mr-0.5" /> +{kpi.unitsGrowth}%
          </span>
          <span className="text-slate-500 font-normal">{kpi.totalOrders} Orders</span>
        </div>
      </div>

      {/* 4. Avg Order Value */}
      <div className="glass-card glass-card-hover p-4 rounded-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Avg Order Value (AOV)</span>
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <CreditCard className="h-4 w-4" />
          </div>
        </div>
        <div className="text-2xl font-extrabold text-white tracking-tight">
          ${kpi.avgOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs">
          <span className="text-amber-400 font-medium">Conv. Rate: {kpi.conversionRate}%</span>
        </div>
      </div>

      {/* 5. Revenue Target Progress */}
      <div className="glass-card glass-card-hover p-4 rounded-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-400">Target vs Actual</span>
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Target className="h-4 w-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-lg font-bold text-white">{kpi.targetProgress}%</span>
          <span className="text-[10px] text-slate-400">Goal: ${(kpi.targetRevenue / 1000).toFixed(0)}k</span>
        </div>
        {/* Progress bar */}
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mt-2">
          <div
            className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, kpi.targetProgress)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
