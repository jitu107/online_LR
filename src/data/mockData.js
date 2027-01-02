export const lrRecords = [
  { lr: 'LR-2027-1048', date: '02 Jan 2027', consignor: 'Apex Industries', consignee: 'Metro Retail Pvt Ltd', origin: 'Mumbai', destination: 'Pune', vehicle: 'MH-12-QK-2841', freight: '18,500', status: 'In Transit', customerCode: 'CUS-1002' },
  { lr: 'LR-2027-1047', date: '02 Jan 2027', consignor: 'Shree Logistics', consignee: 'Nova Electronics', origin: 'Surat', destination: 'Ahmedabad', vehicle: 'GJ-05-RT-7720', freight: '12,800', status: 'Delivered', customerCode: 'CUS-1003' },
  { lr: 'LR-2027-1046', date: '01 Jan 2027', consignor: 'R.K. Textiles', consignee: 'FreshMart Stores', origin: 'Jaipur', destination: 'Delhi', vehicle: 'RJ-14-MM-3109', freight: '24,250', status: 'Pending', customerCode: 'CUS-1004' },
  { lr: 'LR-2027-1045', date: '01 Jan 2027', consignor: 'Om Packaging', consignee: 'Apex Industries', origin: 'Nashik', destination: 'Nagpur', vehicle: 'MH-15-BD-6602', freight: '31,400', status: 'In Transit', customerCode: 'CUS-1001' },
  { lr: 'LR-2027-1044', date: '31 Dec 2026', consignor: 'Bluewave Foods', consignee: 'Apex Industries', origin: 'Indore', destination: 'Bhopal', vehicle: 'MP-09-CN-4485', freight: '15,900', status: 'Delivered', customerCode: 'CUS-1001' },
];

export const customers = [
  { name: 'Apex Industries', code: 'CUS-1001', address: 'Andheri East, Mumbai', gstin: '27AABCA1234A1Z5', pan: 'AABCA1234A', phone: '+91 98765 43210', city: 'Mumbai', consignments: 28, status: 'Active' },
  { name: 'Metro Retail Pvt Ltd', code: 'CUS-1002', address: 'Kharadi, Pune', gstin: '27AABCM5678B1Z2', pan: 'AABCM5678B', phone: '+91 98220 15480', city: 'Pune', consignments: 19, status: 'Active' },
  { name: 'Nova Electronics', code: 'CUS-1003', address: 'Navrangpura, Ahmedabad', gstin: '24AABCN9012C1Z4', pan: 'AABCN9012C', phone: '+91 99887 22341', city: 'Ahmedabad', consignments: 14, status: 'Active' },
  { name: 'FreshMart Stores', code: 'CUS-1004', address: 'Karol Bagh, Delhi', gstin: '07AABCF3456D1Z8', pan: 'AABCF3456D', phone: '+91 97910 63820', city: 'Delhi', consignments: 9, status: 'Inactive' },
];

export const vehicles = [
  { vehicle: 'MH-12-QK-2841', type: '32ft Multi-Axle', capacity: '18 Tons', driver: 'Rahul Patil', trip: 'Mumbai - Pune', status: 'On Trip' },
  { vehicle: 'GJ-05-RT-7720', type: 'Container 20ft', capacity: '12 Tons', driver: 'Arvind Shah', trip: 'Surat - Ahmedabad', status: 'Available' },
  { vehicle: 'RJ-14-MM-3109', type: 'Trailer 40ft', capacity: '25 Tons', driver: 'Suresh Yadav', trip: 'Jaipur - Delhi', status: 'Maintenance' },
  { vehicle: 'MH-15-BD-6602', type: '32ft SXL', capacity: '16 Tons', driver: 'Nitin More', trip: 'Nashik - Nagpur', status: 'On Trip' },
];

export const drivers = [
  { name: 'Rahul Patil', id: 'DRV-021', phone: '+91 98111 24560', license: 'MH-2026-48120', vehicle: 'MH-12-QK-2841', status: 'On Trip' },
  { name: 'Arvind Shah', id: 'DRV-018', phone: '+91 99004 77210', license: 'GJ-2025-78104', vehicle: 'GJ-05-RT-7720', status: 'Available' },
  { name: 'Suresh Yadav', id: 'DRV-024', phone: '+91 97382 51044', license: 'RJ-2026-21890', vehicle: 'RJ-14-MM-3109', status: 'Off Duty' },
  { name: 'Nitin More', id: 'DRV-016', phone: '+91 98670 12980', license: 'MH-2024-66081', vehicle: 'MH-15-BD-6602', status: 'On Trip' },
];

export const consignments = [
  { id: 'CN-8831', lr: 'LR-2027-1048', goods: 'Industrial Components', packages: 24, weight: '8,420 kg', pickup: 'Mumbai', delivery: 'Pune', eta: '02 Jan, 8:30 PM' },
  { id: 'CN-8830', lr: 'LR-2027-1047', goods: 'Consumer Electronics', packages: 18, weight: '5,760 kg', pickup: 'Surat', delivery: 'Ahmedabad', eta: '02 Jan, 6:15 PM' },
  { id: 'CN-8829', lr: 'LR-2027-1046', goods: 'Textile Rolls', packages: 36, weight: '12,100 kg', pickup: 'Jaipur', delivery: 'Delhi', eta: '03 Jan, 10:00 AM' },
];

export const freight = [
  { lr: 'LR-2027-1048', route: 'Mumbai - Pune', weight: '8.42 Ton', rate: '₹2,195/Ton', amount: '₹18,500', payment: 'Partially Paid' },
  { lr: 'LR-2027-1047', route: 'Surat - Ahmedabad', weight: '5.76 Ton', rate: '₹2,222/Ton', amount: '₹12,800', payment: 'Paid' },
  { lr: 'LR-2027-1046', route: 'Jaipur - Delhi', weight: '12.10 Ton', rate: '₹2,004/Ton', amount: '₹24,250', payment: 'Pending' },
];

export const payments = [
  { invoice: 'INV-8821', lr: 'LR-2027-1048', party: 'Apex Industries', due: '05 Jan 2027', amount: '₹18,500', paid: '₹10,000', balance: '₹8,500', status: 'Partial' },
  { invoice: 'INV-8820', lr: 'LR-2027-1047', party: 'Nova Electronics', due: '04 Jan 2027', amount: '₹12,800', paid: '₹12,800', balance: '₹0', status: 'Paid' },
  { invoice: 'INV-8819', lr: 'LR-2027-1046', party: 'R.K. Textiles', due: '06 Jan 2027', amount: '₹24,250', paid: '₹0', balance: '₹24,250', status: 'Pending' },
];
