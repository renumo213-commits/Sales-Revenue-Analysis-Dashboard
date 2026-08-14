import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { KpiCards } from './components/KpiCards';
import { RevenueTrendChart } from './components/RevenueTrendChart';
import { CategoryBreakdownChart } from './components/CategoryBreakdownChart';
import { RegionalAnalysisChart } from './components/RegionalAnalysisChart';
import { TopProductsTable } from './components/TopProductsTable';
import { BusinessInsightsPanel } from './components/BusinessInsightsPanel';
import { DataImportModal } from './components/DataImportModal';

import { SalesRecord, DatasetType, FilterState } from './types/dashboard';
import { 
  GENERATED_ECOMMERCE_DATA, 
  getSaaSSampleData, 
  getRetailSampleData 
} from './utils/sampleData';

import {
  filterRecords,
  computeKpiSummary,
  computeTimeSeriesData,
  computeCategoryData,
  computeRegionalData,
  computeTopProducts,
  generateBusinessInsights
} from './utils/analyticsEngine';

const initialFilter: FilterState = {
  datePreset: 'all',
  startDate: '',
  endDate: '',
  selectedRegions: [],
  selectedCategories: [],
  selectedSegments: [],
  searchQuery: ''
};

export const App: React.FC = () => {
  const [currentDataset, setCurrentDataset] = useState<DatasetType>('ecommerce');
  const [customRecords, setCustomRecords] = useState<SalesRecord[] | null>(null);
  const [customDatasetName, setCustomDatasetName] = useState<string>('');
  const [filter, setFilter] = useState<FilterState>(initialFilter);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  // Active raw records selection
  const rawRecords = useMemo(() => {
    if (currentDataset === 'custom' && customRecords) {
      return customRecords;
    }
    if (currentDataset === 'saas') {
      return getSaaSSampleData();
    }
    if (currentDataset === 'retail') {
      return getRetailSampleData();
    }
    return GENERATED_ECOMMERCE_DATA;
  }, [currentDataset, customRecords]);

  // Extract unique filter options available in raw dataset
  const availableRegions = useMemo(() => Array.from(new Set(rawRecords.map(r => r.region))), [rawRecords]);
  const availableCategories = useMemo(() => Array.from(new Set(rawRecords.map(r => r.category))), [rawRecords]);
  const availableSegments = useMemo(() => Array.from(new Set(rawRecords.map(r => r.customerSegment))), [rawRecords]);

  // Filtered dataset
  const filteredRecords = useMemo(() => filterRecords(rawRecords, filter), [rawRecords, filter]);

  // Analytics Engine Outputs
  const kpiSummary = useMemo(() => computeKpiSummary(filteredRecords, rawRecords), [filteredRecords, rawRecords]);
  const timeSeriesData = useMemo(() => computeTimeSeriesData(filteredRecords), [filteredRecords]);
  const categoryData = useMemo(() => computeCategoryData(filteredRecords), [filteredRecords]);
  const regionalData = useMemo(() => computeRegionalData(filteredRecords), [filteredRecords]);
  const topProducts = useMemo(() => computeTopProducts(filteredRecords), [filteredRecords]);
  const businessInsights = useMemo(() => generateBusinessInsights(filteredRecords, kpiSummary), [filteredRecords, kpiSummary]);

  // Switch Dataset Handler
  const handleSelectDataset = (type: DatasetType) => {
    setCurrentDataset(type);
    setFilter(initialFilter);
  };

  // Custom File / DB Import Success
  const handleImportSuccess = (records: SalesRecord[], sourceName: string) => {
    setCustomRecords(records);
    setCustomDatasetName(sourceName);
    setCurrentDataset('custom');
    setFilter(initialFilter);
  };

  // Export Filtered Dataset to CSV
  const handleExportCSV = () => {
    if (filteredRecords.length === 0) return;
    const headers = ['Order ID', 'Date', 'Product Name', 'Category', 'Region', 'Segment', 'Sales Amount ($)', 'Profit ($)', 'Quantity', 'Discount (%)'];
    const csvRows = [
      headers.join(','),
      ...filteredRecords.map(r => [
        `"${r.id}"`,
        `"${r.date}"`,
        `"${r.productName.replace(/"/g, '""')}"`,
        `"${r.category}"`,
        `"${r.region}"`,
        `"${r.customerSegment}"`,
        r.salesAmount,
        r.profit,
        r.quantity,
        r.discount
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Sales_Analytics_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Executive PDF Report
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header Bar */}
      <Header
        currentDataset={currentDataset}
        onSelectDataset={handleSelectDataset}
        onOpenImportModal={() => setIsImportModalOpen(true)}
        onExportCSV={handleExportCSV}
        onExportPDF={handleExportPDF}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        recordCount={filteredRecords.length}
      />

      {/* Main Dashboard Layout */}
      <main className="max-w-[1600px] mx-auto px-4 lg:px-8 py-6">
        {/* Custom Dataset Banner */}
        {currentDataset === 'custom' && (
          <div className="mb-4 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs flex items-center justify-between">
            <span>
              ðŸ“ Active Custom Dataset: <strong>{customDatasetName}</strong> ({filteredRecords.length} Rows)
            </span>
            <button
              onClick={() => handleSelectDataset('ecommerce')}
              className="text-cyan-400 underline font-semibold hover:text-white"
            >
              Switch back to Demo Dataset
            </button>
          </div>
        )}

        {/* Global Slicers & Filter Bar */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          availableRegions={availableRegions}
          availableCategories={availableCategories}
          availableSegments={availableSegments}
          onResetFilters={() => setFilter(initialFilter)}
        />

        {/* Executive KPI Summary Cards */}
        <KpiCards kpi={kpiSummary} />

        {/* Primary Trend Chart */}
        <RevenueTrendChart data={timeSeriesData} />

        {/* Middle Grid: Category Donut & Regional Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CategoryBreakdownChart data={categoryData} />
          <RegionalAnalysisChart data={regionalData} />
        </div>

        {/* Top Performing Products Table */}
        <TopProductsTable products={topProducts} />

        {/* AI Business Insights Panel */}
        <BusinessInsightsPanel insights={businessInsights} />
      </main>

      {/* Data Import Modal */}
      <DataImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportSuccess={handleImportSuccess}
      />
    </div>
  );
};

export default App;

