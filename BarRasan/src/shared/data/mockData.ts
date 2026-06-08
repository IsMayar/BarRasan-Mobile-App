import type { UserRole } from '../context/AppStateContext';

export type ShipmentStatus = 'created' | 'picked_up' | 'at_border' | 'customs' | 'warehouse' | 'out_for_delivery' | 'delivered' | 'delayed';

export type Shipment = {
  id: string;
  title: string;
  origin: string;
  destination: string;
  route: string;
  status: ShipmentStatus;
  eta: string;
  value: string;
  progress: number;
  driver: string;
  vehicle: string;
  buyer: string;
  items: string;
};

export const roleDescriptions: Record<UserRole, string> = {
  importer: 'Create shipments, assign drivers, track customs, calculate landed cost.',
  driver: 'Accept trips, update statuses, upload proof, and sync offline on the road.',
  warehouse: 'Receive cargo, scan QR codes, inspect quantities, and dispatch orders.',
  buyer: 'Track orders from border to delivery and confirm received goods.',
  admin: 'Monitor all operations, delays, disputes, users, routes, and analytics.'
};

export const shipments: Shipment[] = [
  {
    id: 'KH-24018',
    title: 'Mobile accessories shipment',
    origin: 'Yiwu, China',
    destination: 'Mandawi, Kabul',
    route: 'Hairatan → Mazar → Kabul',
    status: 'customs',
    eta: '2 days',
    value: '$8,450',
    progress: 62,
    driver: 'Ahmad Wasiq',
    vehicle: 'KBL-4832 • Volvo Truck',
    buyer: 'Zahir Mobile Market',
    items: '84 cartons • chargers, cables, cases'
  },
  {
    id: 'KH-24019',
    title: 'Solar battery inventory',
    origin: 'Bandar Abbas, Iran',
    destination: 'Herat Industrial Park',
    route: 'Islam Qala → Herat',
    status: 'at_border',
    eta: '1 day',
    value: '$17,900',
    progress: 48,
    driver: 'Samiullah Noor',
    vehicle: 'HRT-9021 • Kamaz',
    buyer: 'Roshna Energy',
    items: '36 pallets • batteries and inverters'
  },
  {
    id: 'KH-24020',
    title: 'Textile wholesale order',
    origin: 'Dubai, UAE',
    destination: 'Kandahar Market',
    route: 'Chabahar → Zaranj → Kandahar',
    status: 'out_for_delivery',
    eta: 'Today',
    value: '$11,250',
    progress: 87,
    driver: 'Farid Hamidi',
    vehicle: 'KDR-1127 • Container Truck',
    buyer: 'Spin Textile Co.',
    items: '120 rolls • fabric and garments'
  }
];

export const timeline = [
  { title: 'Shipment created', time: 'Jun 8, 09:10', done: true },
  { title: 'Supplier confirmed pickup', time: 'Jun 8, 12:35', done: true },
  { title: 'In transit to border', time: 'Jun 9, 07:20', done: true },
  { title: 'Customs processing', time: 'Now', done: true },
  { title: 'Warehouse receiving', time: 'Pending', done: false },
  { title: 'Out for delivery', time: 'Pending', done: false },
  { title: 'Buyer confirmation', time: 'Pending', done: false }
];

export const notifications = [
  { id: '1', title: 'Customs documents approved', text: 'Shipment KH-24018 is ready for clearance fee payment.', tone: 'success' as const },
  { id: '2', title: 'Driver location updated', text: 'Samiullah reached Islam Qala border checkpoint.', tone: 'info' as const },
  { id: '3', title: 'Delivery requires confirmation', text: 'Buyer for KH-24020 must confirm received goods today.', tone: 'warning' as const }
];
