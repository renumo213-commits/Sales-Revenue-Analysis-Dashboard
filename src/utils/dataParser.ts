import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { SalesRecord } from '../types/dashboard';

// Fuzzy header matching helper
function findColumnName(headers: string[], candidates: string[]): string | undefined {
  const normalizedHeaders = headers.map(h => h.trim().toLowerCase().replace(/[^a-z0-9]/g, ''));
  for (const cand of candidates) {
    const normCand = cand.toLowerCase().replace(/[^a-z0-9]/g, '');
    const idx = normalizedHeaders.findIndex(h => h.includes(normCand) || normCand.includes(h));
    if (idx !== -1) return headers[idx];
  }
  return undefined;
}

// Convert arbitrary raw row into normalized SalesRecord
export function normalizeRows(rows: Record<string, any>[]): SalesRecord[] {
  if (!rows || rows.length === 0) return [];

  const headers = Object.keys(rows[0]);

  const dateCol = findColumnName(headers, ['date', 'order date', 'transaction date', 'created at', 'time', 'timestamp']);
  const productCol = findColumnName(headers, ['product', 'product name', 'item', 'description', 'sku', 'title']);
  const categoryCol = findColumnName(headers, ['category', 'product category', 'type', 'group', 'department']);
  const regionCol = findColumnName(headers, ['region', 'location', 'country', 'state', 'territory', 'market', 'city']);
  const segmentCol = findColumnName(headers, ['customer segment', 'segment', 'customer type', 'tier', 'user type']);
  const salesCol = findColumnName(headers, ['sales', 'sales amount', 'revenue', 'total amount', 'amount', 'total sales', 'total']);
  const profitCol = findColumnName(headers, ['profit', 'gross profit', 'net profit', 'margin', 'earning']);
  const qtyCol = findColumnName(headers, ['quantity', 'qty', 'volume', 'units', 'units sold', 'count']);
  const discountCol = findColumnName(headers, ['discount', 'discount %', 'rebate']);

  let idCounter = 100;

  return rows.map((row, idx) => {
    // Parse Date
    let dateStr = new Date().toISOString().split('T')[0];
    if (dateCol && row[dateCol]) {
      const rawDate = row[dateCol];
      if (typeof rawDate === 'number') {
        // Excel serial date number conversion
        const parsedDate = XLSX.SSF.parse_date_code(rawDate);
        if (parsedDate) {
          const m = String(parsedDate.m).padStart(2, '0');
          const d = String(parsedDate.d).padStart(2, '0');
          dateStr = `${parsedDate.y}-${m}-${d}`;
        }
      } else {
        const d = new Date(rawDate);
        if (!isNaN(d.getTime())) {
          dateStr = d.toISOString().split('T')[0];
        }
      }
    }

    const salesAmount = salesCol && row[salesCol] !== undefined ? Math.abs(parseFloat(String(row[salesCol]).replace(/[^0-9.-]/g, '')) || 0) : 100;
    const profit = profitCol && row[profitCol] !== undefined ? parseFloat(String(row[profitCol]).replace(/[^0-9.-]/g, '')) || Math.round(salesAmount * 0.35 * 100) / 100 : Math.round(salesAmount * 0.35 * 100) / 100;
    const quantity = qtyCol && row[qtyCol] !== undefined ? parseInt(String(row[qtyCol]), 10) || 1 : 1;
    const discount = discountCol && row[discountCol] !== undefined ? parseFloat(String(row[discountCol])) || 0 : 0;
    const cost = Math.max(0, Math.round((salesAmount - profit) * 100) / 100);
    const unitPrice = quantity > 0 ? Math.round((salesAmount / quantity) * 100) / 100 : salesAmount;

    return {
      id: row['id'] || row['ID'] || row['Order ID'] || `IMP-${Date.now()}-${idCounter++}`,
      date: dateStr,
      productName: productCol && row[productCol] ? String(row[productCol]).trim() : `Product ${idx + 1}`,
      category: categoryCol && row[categoryCol] ? String(row[categoryCol]).trim() : 'General',
      region: regionCol && row[regionCol] ? String(row[regionCol]).trim() : 'Global',
      customerSegment: segmentCol && row[segmentCol] ? String(row[segmentCol]).trim() : 'Standard',
      salesAmount,
      profit,
      quantity,
      discount,
      cost,
      unitPrice,
      orderStatus: 'Completed'
    };
  });
}

// Parse File (Excel .xlsx / .xls or .csv)
export function parseFile(file: File): Promise<{ records: SalesRecord[]; sheetNames?: string[] }> {
  return new Promise((resolve, reject) => {
    const filename = file.name.toLowerCase();

    if (filename.endsWith('.csv')) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true,
        complete: (results) => {
          if (results.data && Array.isArray(results.data)) {
            const records = normalizeRows(results.data as Record<string, any>[]);
            resolve({ records });
          } else {
            reject(new Error('Failed to parse CSV file content.'));
          }
        },
        error: (err) => reject(err)
      });
    } else if (filename.endsWith('.xlsx') || filename.endsWith('.xls')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const rawRows = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);
          const records = normalizeRows(rawRows);
          resolve({ records, sheetNames: workbook.SheetNames });
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsArrayBuffer(file);
    } else {
      reject(new Error('Unsupported file format. Please upload a .csv, .xlsx, or .xls file.'));
    }
  });
}
