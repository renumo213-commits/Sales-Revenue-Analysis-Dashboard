import { SalesRecord } from '../types/dashboard';

// Helper to generate dates across the last 12 months up to current date
function generateDates(count: number): string[] {
  const dates: string[] = [];
  const today = new Date(2026, 7, 12); // Aug 12, 2026
  
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - Math.floor(i * 1.8));
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

const datesList = generateDates(200);

export const ECOMMERCE_SAMPLE_DATA: SalesRecord[] = [
  // Electronics
  { id: 'ORD-1001', date: datesList[195], productName: 'Ultra HD Noise-Canceling Headphones', category: 'Electronics', region: 'North America', customerSegment: 'Consumer', salesAmount: 349.99, profit: 122.50, quantity: 1, discount: 0, cost: 227.49, unitPrice: 349.99, orderStatus: 'Completed' },
  { id: 'ORD-1002', date: datesList[192], productName: 'Curved Gaming Monitor 34"', category: 'Electronics', region: 'Europe', customerSegment: 'Consumer', salesAmount: 799.00, profit: 279.65, quantity: 1, discount: 5, cost: 519.35, unitPrice: 841.05, orderStatus: 'Completed' },
  { id: 'ORD-1003', date: datesList[190], productName: 'Ergonomic Mechanical Keyboard', category: 'Electronics', region: 'Asia Pacific', customerSegment: 'SMB', salesAmount: 899.50, profit: 359.80, quantity: 5, discount: 10, cost: 539.70, unitPrice: 199.89, orderStatus: 'Completed' },
  { id: 'ORD-1004', date: datesList[188], productName: 'Wireless Charging Dock Duo', category: 'Electronics', region: 'North America', customerSegment: 'Consumer', salesAmount: 119.98, profit: 47.99, quantity: 2, discount: 0, cost: 71.99, unitPrice: 59.99, orderStatus: 'Completed' },
  { id: 'ORD-1005', date: datesList[185], productName: 'Smart Security Camera 4K', category: 'Electronics', region: 'Latin America', customerSegment: 'Consumer', salesAmount: 299.97, profit: 89.99, quantity: 3, discount: 15, cost: 209.98, unitPrice: 117.63, orderStatus: 'Completed' },
  { id: 'ORD-1006', date: datesList[182], productName: 'Ultra HD Noise-Canceling Headphones', category: 'Electronics', region: 'Europe', customerSegment: 'Consumer', salesAmount: 699.98, profit: 245.00, quantity: 2, discount: 0, cost: 454.98, unitPrice: 349.99, orderStatus: 'Completed' },
  { id: 'ORD-1007', date: datesList[180], productName: 'Pro Workstation Laptop i9', category: 'Electronics', region: 'North America', customerSegment: 'Enterprise', salesAmount: 4999.00, profit: 1499.70, quantity: 2, discount: 5, cost: 3499.30, unitPrice: 2631.05, orderStatus: 'Completed' },

  // Office Supplies & Furniture
  { id: 'ORD-2001', date: datesList[194], productName: 'Executive Mesh Ergonomic Chair', category: 'Office Furniture', region: 'North America', customerSegment: 'Enterprise', salesAmount: 2249.50, profit: 787.32, quantity: 5, discount: 10, cost: 1462.18, unitPrice: 499.89, orderStatus: 'Completed' },
  { id: 'ORD-2002', date: datesList[191], productName: 'Electric Standing Desk 60x30', category: 'Office Furniture', region: 'Europe', customerSegment: 'SMB', salesAmount: 1797.00, profit: 539.10, quantity: 3, discount: 0, cost: 1257.90, unitPrice: 599.00, orderStatus: 'Completed' },
  { id: 'ORD-2003', date: datesList[187], productName: 'Acoustic Desk Divider Shield', category: 'Office Furniture', region: 'Asia Pacific', customerSegment: 'Enterprise', salesAmount: 1250.00, profit: 437.50, quantity: 10, discount: 15, cost: 812.50, unitPrice: 147.06, orderStatus: 'Completed' },
  { id: 'ORD-2004', date: datesList[184], productName: 'Dual Monitor Arm Mount', category: 'Office Furniture', region: 'Latin America', customerSegment: 'SMB', salesAmount: 449.70, profit: 179.88, quantity: 3, discount: 0, cost: 269.82, unitPrice: 149.90, orderStatus: 'Completed' },
  { id: 'ORD-2005', date: datesList[179], productName: 'Executive Mesh Ergonomic Chair', category: 'Office Furniture', region: 'North America', customerSegment: 'Enterprise', salesAmount: 4499.00, profit: 1574.65, quantity: 10, discount: 10, cost: 2924.35, unitPrice: 499.89, orderStatus: 'Completed' },

  // Software & Services
  { id: 'ORD-3001', date: datesList[196], productName: 'Cloud Storage Team Plan (1 Yr)', category: 'Software', region: 'North America', customerSegment: 'Enterprise', salesAmount: 3600.00, profit: 2880.00, quantity: 3, discount: 0, cost: 720.00, unitPrice: 1200.00, orderStatus: 'Completed' },
  { id: 'ORD-3002', date: datesList[193], productName: 'AI Analytics Pro Suite', category: 'Software', region: 'Europe', customerSegment: 'Enterprise', salesAmount: 8500.00, profit: 7225.00, quantity: 1, discount: 5, cost: 1275.00, unitPrice: 8947.37, orderStatus: 'Completed' },
  { id: 'ORD-3003', date: datesList[189], productName: 'Cybersecurity Endpoint Guard', category: 'Software', region: 'Asia Pacific', customerSegment: 'SMB', salesAmount: 2400.00, profit: 1920.00, quantity: 20, discount: 10, cost: 480.00, unitPrice: 133.33, orderStatus: 'Completed' },
  { id: 'ORD-3004', date: datesList[186], productName: 'AI Analytics Pro Suite', category: 'Software', region: 'North America', customerSegment: 'SMB', salesAmount: 4250.00, profit: 3612.50, quantity: 1, discount: 0, cost: 637.50, unitPrice: 4250.00, orderStatus: 'Completed' },

  // Smart Home & IoT
  { id: 'ORD-4001', date: datesList[193], productName: 'Smart Thermostat Ecosystem', category: 'Smart Home', region: 'Europe', customerSegment: 'Consumer', salesAmount: 498.00, profit: 174.30, quantity: 2, discount: 0, cost: 323.70, unitPrice: 249.00, orderStatus: 'Completed' },
  { id: 'ORD-4002', date: datesList[188], productName: 'Ambient RGB LED Lighting Bar', category: 'Smart Home', region: 'North America', customerSegment: 'Consumer', salesAmount: 239.80, profit: 95.92, quantity: 4, discount: 10, cost: 143.88, unitPrice: 66.61, orderStatus: 'Completed' },
  { id: 'ORD-4003', date: datesList[183], productName: 'Robotic Vacuum & Mop Combo', category: 'Smart Home', region: 'Asia Pacific', customerSegment: 'Consumer', salesAmount: 899.00, profit: 314.65, quantity: 1, discount: 0, cost: 584.35, unitPrice: 899.00, orderStatus: 'Completed' },
];

// Dynamically generate expanded historical data to populate full charts over time
function expandDataset(baseData: SalesRecord[], multiplier: number = 8): SalesRecord[] {
  const result: SalesRecord[] = [...baseData];
  const categories = ['Electronics', 'Office Furniture', 'Software', 'Smart Home', 'Accessories'];
  const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'];
  const segments = ['Enterprise', 'SMB', 'Consumer'];
  const statuses: ('Completed' | 'Pending' | 'Cancelled' | 'Returned')[] = ['Completed', 'Completed', 'Completed', 'Completed', 'Pending', 'Completed'];

  const productsByCategory: Record<string, string[]> = {
    'Electronics': ['Ultra HD Noise-Canceling Headphones', 'Curved Gaming Monitor 34"', 'Ergonomic Mechanical Keyboard', 'Wireless Charging Dock Duo', 'Pro Workstation Laptop i9', 'Portable SSD 2TB NVMe'],
    'Office Furniture': ['Executive Mesh Ergonomic Chair', 'Electric Standing Desk 60x30', 'Acoustic Desk Divider Shield', 'Dual Monitor Arm Mount', 'Premium Leather Desk Mat'],
    'Software': ['Cloud Storage Team Plan (1 Yr)', 'AI Analytics Pro Suite', 'Cybersecurity Endpoint Guard', 'Design Suite Annual License'],
    'Smart Home': ['Smart Thermostat Ecosystem', 'Ambient RGB LED Lighting Bar', 'Robotic Vacuum & Mop Combo', 'Smart Door Lock Video Bell'],
    'Accessories': ['USB-C Multiport Docking Hub', 'High-Speed HDMI 2.1 Cable', 'Magnetic Phone Desk Stand', 'Power Bank 25000mAh 100W']
  };

  let idCounter = 5000;

  datesList.forEach((date, index) => {
    // Generate 1-4 orders per date
    const dailyOrderCount = 1 + (index % 4);
    for (let k = 0; k < dailyOrderCount; k++) {
      const category = categories[(index + k) % categories.length];
      const prodList = productsByCategory[category];
      const productName = prodList[(index + k * 2) % prodList.length];
      const region = regions[(index + k * 3) % regions.length];
      const segment = segments[(index + k) % segments.length];
      
      // Seasonal monthly revenue boost around end of quarter (March, June, Dec)
      const month = new Date(date).getMonth();
      const seasonMultiplier = (month === 2 || month === 5 || month === 11) ? 1.35 : 1.0;

      const basePrice = Math.floor(40 + ((index * 37 + k * 19) % 800)) * seasonMultiplier;
      const qty = 1 + ((index + k) % 5);
      const discount = (index % 5 === 0) ? 10 : (index % 8 === 0) ? 15 : 0;
      const totalSales = Math.round(basePrice * qty * (1 - discount / 100) * 100) / 100;
      const marginPct = category === 'Software' ? 0.82 : category === 'Electronics' ? 0.35 : 0.42;
      const profit = Math.round(totalSales * marginPct * 100) / 100;
      const cost = Math.round((totalSales - profit) * 100) / 100;

      result.push({
        id: `ORD-${idCounter++}`,
        date,
        productName,
        category,
        region,
        customerSegment: segment,
        salesAmount: totalSales,
        profit,
        quantity: qty,
        discount,
        cost,
        unitPrice: basePrice,
        orderStatus: statuses[(index + k) % statuses.length]
      });
    }
  });

  return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export const GENERATED_ECOMMERCE_DATA = expandDataset(ECOMMERCE_SAMPLE_DATA);

// SaaS Sample Dataset
export function getSaaSSampleData(): SalesRecord[] {
  const saasProducts = [
    { name: 'Enterprise Cloud Suite', category: 'Core Platform', price: 2499, margin: 0.85 },
    { name: 'Business Pro Tier', category: 'Core Platform', price: 799, margin: 0.82 },
    { name: 'AI Predictive Engine Addon', category: 'AI Tools', price: 1200, margin: 0.90 },
    { name: 'Security & Compliance Guard', category: 'Security', price: 1500, margin: 0.88 },
    { name: 'API High-Volume Gateway', category: 'Infrastructure', price: 450, margin: 0.75 },
    { name: 'Developer Starter Pack', category: 'Core Platform', price: 199, margin: 0.70 }
  ];

  const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America'];
  const segments = ['Enterprise', 'SMB', 'Startup'];
  const records: SalesRecord[] = [];
  let idCounter = 8000;

  datesList.forEach((date, index) => {
    const count = 1 + (index % 3);
    for (let k = 0; k < count; k++) {
      const prod = saasProducts[(index + k) % saasProducts.length];
      const region = regions[(index + k) % regions.length];
      const segment = segments[(index + k * 2) % segments.length];
      const qty = segment === 'Enterprise' ? 2 + (index % 3) : 1;
      const salesAmount = Math.round(prod.price * qty * (1 + (index % 4) * 0.05) * 100) / 100;
      const profit = Math.round(salesAmount * prod.margin * 100) / 100;

      records.push({
        id: `SUB-${idCounter++}`,
        date,
        productName: prod.name,
        category: prod.category,
        region,
        customerSegment: segment,
        salesAmount,
        profit,
        quantity: qty,
        discount: index % 6 === 0 ? 10 : 0,
        cost: Math.round((salesAmount - profit) * 100) / 100,
        unitPrice: prod.price,
        orderStatus: 'Completed'
      });
    }
  });

  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Retail Chain Sample Dataset
export function getRetailSampleData(): SalesRecord[] {
  const retailItems = [
    { name: 'Premium Organic Coffee Beans 1kg', category: 'Beverages', price: 28.50, margin: 0.45 },
    { name: 'Cold Pressed Juice Pack (6x)', category: 'Beverages', price: 34.00, margin: 0.50 },
    { name: 'Artisanal Sourdough & Pantry Box', category: 'Bakery & Food', price: 45.00, margin: 0.38 },
    { name: 'Stainless Steel Water Flask 32oz', category: 'Merchandise', price: 39.99, margin: 0.60 },
    { name: 'Eco-Friendly Tote & Grocery Bag', category: 'Merchandise', price: 15.00, margin: 0.70 }
  ];

  const regions = ['Downtown Flagship', 'Suburban Mall', 'Metropolitan Outlets', 'Airport Express', 'Online Direct'];
  const segments = ['Regular Member', 'VIP Club', 'Walk-in Guest'];
  const records: SalesRecord[] = [];
  let idCounter = 12000;

  datesList.forEach((date, index) => {
    const count = 2 + (index % 4);
    for (let k = 0; k < count; k++) {
      const item = retailItems[(index + k) % retailItems.length];
      const region = regions[(index + k) % regions.length];
      const segment = segments[(index + k) % segments.length];
      const qty = 1 + (index % 6);
      const salesAmount = Math.round(item.price * qty * 100) / 100;
      const profit = Math.round(salesAmount * item.margin * 100) / 100;

      records.push({
        id: `POS-${idCounter++}`,
        date,
        productName: item.name,
        category: item.category,
        region,
        customerSegment: segment,
        salesAmount,
        profit,
        quantity: qty,
        discount: 0,
        cost: Math.round((salesAmount - profit) * 100) / 100,
        unitPrice: item.price,
        orderStatus: 'Completed'
      });
    }
  });

  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
