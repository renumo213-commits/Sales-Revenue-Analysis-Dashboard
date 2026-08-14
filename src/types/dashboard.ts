export interface SalesRecord {
  id: string;
  date: string; // YYYY-MM-DD
  productName: string;
  category: string;
  region: string;
  customerSegment: string; // 'Enterprise' | 'SMB' | 'Consumer' | etc.
  salesAmount: number; // Revenue ($)
  profit: number; // Gross Profit ($)
  quantity: number; // Volume
  discount: number; // Percentage 0-100
  cost: number;
  unitPrice: number;
  orderStatus: 'Completed' | 'Pending' | 'Cancelled' | 'Returned';
}

export type DatasetType = 'ecommerce' | 'saas' | 'retail' | 'custom';

export interface FilterState {
  datePreset: 'all' | '7d' | '30d' | '90d' | 'ytd' | 'custom';
  startDate: string;
  endDate: string;
  selectedRegions: string[];
  selectedCategories: string[];
  selectedSegments: string[];
  searchQuery: string;
}

export interface KpiSummary {
  totalRevenue: number;
  revenueGrowth: number;
  totalProfit: number;
  profitMargin: number;
  profitGrowth: number;
  totalUnits: number;
  unitsGrowth: number;
  avgOrderValue: number;
  aovGrowth: number;
  totalOrders: number;
  conversionRate: number;
  targetRevenue: number;
  targetProgress: number;
}

export interface ChartDataPoint {
  date: string;
  revenue: number;
  profit: number;
  units: number;
  orders: number;
  [key: string]: any;
}

export interface CategoryDataPoint {
  name: string;
  value: number; // Revenue
  profit: number;
  quantity: number;
  percentage: number;
  color?: string;
}

export interface RegionDataPoint {
  region: string;
  revenue: number;
  profit: number;
  units: number;
  profitMargin: number;
}

export interface ProductPerformance {
  productName: string;
  category: string;
  revenue: number;
  profit: number;
  unitsSold: number;
  profitMargin: number;
  avgPrice: number;
}

export interface BusinessInsight {
  id: string;
  type: 'positive' | 'negative' | 'warning' | 'info' | 'forecast';
  title: string;
  description: string;
  metric: string;
  impact: 'high' | 'medium' | 'low';
  actionableTip?: string;
}

export interface DatabaseConnectionConfig {
  dbType: 'postgresql' | 'mysql' | 'bigquery' | 'snowflake';
  host: string;
  database: string;
  username: string;
  tableName: string;
}
