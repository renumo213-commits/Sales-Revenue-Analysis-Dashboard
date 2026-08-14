import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  FileSpreadsheet, 
  Database, 
  CheckCircle2, 
  AlertCircle, 
  Table, 
  Play,
  Server
} from 'lucide-react';
import { parseFile } from '../utils/dataParser';
import { SalesRecord } from '../types/dashboard';

interface DataImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportSuccess: (records: SalesRecord[], sourceName: string) => void;
}

export const DataImportModal: React.FC<DataImportModalProps> = ({
  isOpen,
  onClose,
  onImportSuccess
}) => {
  const [activeTab, setActiveTab] = useState<'file' | 'database'>('file');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewRecords, setPreviewRecords] = useState<SalesRecord[] | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // DB Mock state
  const [dbType, setDbType] = useState<'postgresql' | 'mysql' | 'bigquery'>('postgresql');
  const [host, setHost] = useState('db.production-analytics.internal:5432');
  const [databaseName, setDatabaseName] = useState('sales_datawarehouse');
  const [sqlQuery, setSqlQuery] = useState('SELECT order_id, created_at AS date, product_name, category, region, segment, revenue, profit, quantity FROM sales_orders LIMIT 500;');
  const [dbConnected, setDbConnected] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processSelectedFile(file);
    }
  };

  const processSelectedFile = async (file: File) => {
    setLoading(true);
    setErrorMsg(null);
    setFileName(file.name);
    try {
      const result = await parseFile(file);
      if (result.records && result.records.length > 0) {
        setPreviewRecords(result.records);
      } else {
        setErrorMsg('No valid rows found in the selected file.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error parsing file.');
    } finally {
      setLoading(false);
    }
  };

  const confirmFileImport = () => {
    if (previewRecords && previewRecords.length > 0) {
      onImportSuccess(previewRecords, fileName);
      onClose();
    }
  };

  const handleMockDbQuery = () => {
    setLoading(true);
    setErrorMsg(null);
    setTimeout(() => {
      setLoading(false);
      setDbConnected(true);
      // Generate synthetic query results from SQL query
      const mockDbRecords: SalesRecord[] = Array.from({ length: 150 }).map((_, i) => {
        const date = new Date(2026, 7, 12 - (i % 90)).toISOString().split('T')[0];
        const categories = ['Cloud Infrastructure', 'Enterprise Security', 'Analytics Pro', 'Database Cluster'];
        const regions = ['US-East', 'EU-Central', 'AP-South', 'LATAM'];
        const cat = categories[i % categories.length];
        const rev = Math.round((450 + (i * 37) % 3500) * 100) / 100;
        const prof = Math.round(rev * 0.78 * 100) / 100;

        return {
          id: `SQL-${1000 + i}`,
          date,
          productName: `${cat} Node #${(i % 12) + 1}`,
          category: cat,
          region: regions[i % regions.length],
          customerSegment: (i % 2 === 0) ? 'Enterprise' : 'SMB',
          salesAmount: rev,
          profit: prof,
          quantity: 1 + (i % 4),
          discount: 0,
          cost: Math.round((rev - prof) * 100) / 100,
          unitPrice: rev,
          orderStatus: 'Completed'
        };
      });

      onImportSuccess(mockDbRecords, `${dbType.toUpperCase()}: ${databaseName}`);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-panel rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Import Sales & Revenue Data</h2>
              <p className="text-xs text-slate-400">Upload CSV/Excel spreadsheets or query an external database</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 bg-slate-900/30 px-6 pt-3 gap-4">
          <button
            onClick={() => setActiveTab('file')}
            className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition ${
              activeTab === 'file'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>File Upload (Excel / CSV)</span>
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`pb-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition ${
              activeTab === 'database'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="h-4 w-4" />
            <span>Database Direct Connect (SQL)</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'file' && (
            <div>
              {/* Drag & Drop Box */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-700 hover:border-cyan-500/60 rounded-xl p-8 text-center bg-slate-900/40 hover:bg-slate-900/70 transition cursor-pointer group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv, .xlsx, .xls"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="h-12 w-12 mx-auto mb-3 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold text-slate-200 mb-1">
                  Click to upload or drag & drop file here
                </p>
                <p className="text-xs text-slate-400">
                  Supports Microsoft Excel (.xlsx, .xls) and Comma-Separated Values (.csv)
                </p>
              </div>

              {loading && (
                <div className="py-6 text-center text-cyan-400 text-xs font-semibold animate-pulse flex items-center justify-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"></div>
                  <span>Parsing spreadsheet columns and normalizing data...</span>
                </div>
              )}

              {errorMsg && (
                <div className="mt-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Preview Table */}
              {previewRecords && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Successfully parsed {previewRecords.length} records from "{fileName}"
                    </span>
                  </div>

                  <div className="max-h-48 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 sticky top-0 text-slate-400 font-semibold border-b border-slate-800">
                        <tr>
                          <th className="px-3 py-2">Date</th>
                          <th className="px-3 py-2">Product Name</th>
                          <th className="px-3 py-2">Category</th>
                          <th className="px-3 py-2">Region</th>
                          <th className="px-3 py-2 text-right">Revenue ($)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {previewRecords.slice(0, 5).map((row, i) => (
                          <tr key={i} className="hover:bg-slate-900/40">
                            <td className="px-3 py-2 text-slate-400">{row.date}</td>
                            <td className="px-3 py-2 font-medium text-white">{row.productName}</td>
                            <td className="px-3 py-2">{row.category}</td>
                            <td className="px-3 py-2">{row.region}</td>
                            <td className="px-3 py-2 text-right font-semibold text-emerald-400">${row.salesAmount.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <button
                    onClick={confirmFileImport}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold shadow-lg transition"
                  >
                    Confirm & Load Dataset ({previewRecords.length} Rows)
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'database' && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Database Engine</label>
                  <select
                    value={dbType}
                    onChange={(e) => setDbType(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="postgresql">🐘 PostgreSQL Database</option>
                    <option value="mysql">🐬 MySQL Server</option>
                    <option value="bigquery">☁️ Google BigQuery</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Host Endpoint</label>
                  <input
                    type="text"
                    value={host}
                    onChange={(e) => setHost(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">SQL Query Runner</label>
                <div className="relative font-mono bg-slate-950 border border-slate-800 rounded-lg p-3 text-cyan-300">
                  <textarea
                    rows={3}
                    value={sqlQuery}
                    onChange={(e) => setSqlQuery(e.target.value)}
                    className="w-full bg-transparent focus:outline-none resize-none text-xs"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleMockDbQuery}
                  disabled={loading}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg transition"
                >
                  {loading ? (
                    <span className="animate-pulse">Connecting to Database & Querying Rows...</span>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-white" />
                      <span>Execute SQL Query & Load Results</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
