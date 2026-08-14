import React, { useState } from 'react';
import { 
  Package, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown,
  Sparkles
} from 'lucide-react';
import { ProductPerformance } from '../types/dashboard';

interface TopProductsTableProps {
  products: ProductPerformance[];
}

export const TopProductsTable: React.FC<TopProductsTableProps> = ({ products }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'revenue' | 'profit' | 'unitsSold' | 'profitMargin'>('revenue');
  const [sortAsc, setSortAsc] = useState(false);
  const pageSize = 5;

  const handleSort = (field: 'revenue' | 'profit' | 'unitsSold' | 'profitMargin') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    return sortAsc ? valA - valB : valB - valA;
  });

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / pageSize));
  const paginated = sortedProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Package className="h-4 w-4 text-cyan-400" /> Top-Performing Products & SKUs
          </h3>
          <p className="text-xs text-slate-400">Ranked by overall sales revenue, units, and margin efficiency</p>
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Showing {paginated.length} of {products.length} Products
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
            <tr>
              <th className="px-3 py-2.5 w-12 text-center">Rank</th>
              <th className="px-3 py-2.5">Product Name</th>
              <th className="px-3 py-2.5">Category</th>
              <th 
                className="px-3 py-2.5 text-right cursor-pointer hover:text-white transition"
                onClick={() => handleSort('revenue')}
              >
                <div className="flex items-center justify-end gap-1">
                  Revenue ($) <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>
              <th 
                className="px-3 py-2.5 text-right cursor-pointer hover:text-white transition"
                onClick={() => handleSort('profit')}
              >
                <div className="flex items-center justify-end gap-1">
                  Gross Profit ($) <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>
              <th 
                className="px-3 py-2.5 text-center cursor-pointer hover:text-white transition"
                onClick={() => handleSort('unitsSold')}
              >
                <div className="flex items-center justify-center gap-1">
                  Units <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>
              <th 
                className="px-3 py-2.5 text-right cursor-pointer hover:text-white transition"
                onClick={() => handleSort('profitMargin')}
              >
                <div className="flex items-center justify-end gap-1">
                  Margin (%) <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-center text-slate-500">
                  No matching products found for selected slicers.
                </td>
              </tr>
            ) : (
              paginated.map((prod, idx) => {
                const globalRank = (currentPage - 1) * pageSize + idx + 1;
                return (
                  <tr key={prod.productName} className="hover:bg-slate-900/40 transition">
                    <td className="px-3 py-3 text-center">
                      <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full text-[11px] font-extrabold ${
                        globalRank === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        globalRank === 2 ? 'bg-slate-300/20 text-slate-200 border border-slate-300/30' :
                        globalRank === 3 ? 'bg-amber-700/20 text-amber-400 border border-amber-700/30' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        #{globalRank}
                      </span>
                    </td>
                    <td className="px-3 py-3 font-semibold text-white">
                      {prod.productName}
                    </td>
                    <td className="px-3 py-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                        {prod.category}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-cyan-400">
                      ${prod.revenue.toLocaleString()}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold text-emerald-400">
                      ${prod.profit.toLocaleString()}
                    </td>
                    <td className="px-3 py-3 text-center font-medium text-slate-300">
                      {prod.unitsSold}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="font-semibold text-white">{prod.profitMargin}%</span>
                        <div className="w-12 bg-slate-800 rounded-full h-1.5 overflow-hidden hidden sm:block">
                          <div
                            className="bg-emerald-400 h-1.5 rounded-full"
                            style={{ width: `${Math.min(100, prod.profitMargin)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800/60 mt-2 text-xs">
        <span className="text-slate-400">
          Page {currentPage} of {totalPages}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
