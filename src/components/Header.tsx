import React from 'react';
import { 
  BarChart3, 
  Upload, 
  Database, 
  Download, 
  Sparkles, 
  Layers,
  Sun,
  Moon,
  RefreshCw
} from 'lucide-react';
import { DatasetType } from '../types/dashboard';

interface HeaderProps {
  currentDataset: DatasetType;
  onSelectDataset: (type: DatasetType) => void;
  onOpenImportModal: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  recordCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentDataset,
  onSelectDataset,
  onOpenImportModal,
  onExportCSV,
  onExportPDF,
  darkMode,
  onToggleTheme,
  recordCount
}) => {
  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Title & Brand Logo */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Sales & Revenue Analytics
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Live BI
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive Dashboard & AI Executive Insights • {recordCount.toLocaleString()} Records
            </p>
          </div>
        </div>

        {/* Mobile Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="md:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* Dataset Selector & Action Controls */}
      <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
        {/* Sample Dataset Preset Dropdown */}
        <div className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-lg p-1">
          <Layers className="h-4 w-4 text-slate-400 ml-2 mr-1.5" />
          <select
            value={currentDataset}
            onChange={(e) => onSelectDataset(e.target.value as DatasetType)}
            className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none pr-3 py-1 cursor-pointer"
          >
            <option value="ecommerce" className="bg-slate-900 text-white">🛍️ E-Commerce Global Sales</option>
            <option value="saas" className="bg-slate-900 text-white">☁️ SaaS Subscription MRR</option>
            <option value="retail" className="bg-slate-900 text-white">🏪 Retail Store Chain</option>
            {currentDataset === 'custom' && (
              <option value="custom" className="bg-slate-900 text-cyan-400">📁 Uploaded Dataset</option>
            )}
          </select>
        </div>

        {/* Import Data Modal Trigger */}
        <button
          onClick={onOpenImportModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-900/30 transition-all duration-150 active:scale-95"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>Import Excel / CSV / DB</span>
        </button>

        {/* Export Dropdown / Actions */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700/80 rounded-lg p-1">
          <button
            onClick={onExportCSV}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
            title="Download CSV"
          >
            <Download className="h-3.5 w-3.5 text-cyan-400" />
            <span>CSV</span>
          </button>
          <div className="h-3 w-px bg-slate-700"></div>
          <button
            onClick={onExportPDF}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
            title="Export PDF Report"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Report PDF</span>
          </button>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={onToggleTheme}
          className="hidden md:flex p-2 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-600 transition"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
        </button>
      </div>
    </header>
  );
};
