export type CourierType = 'fijo' | 'temporal' | 'auxiliar';
export type CourierStatus = 'activo' | 'inactivo';

export interface Courier {
  id: string;
  name: string;
  phone: string;
  type: CourierType;
  status: CourierStatus;
  avatar?: string;
  balance: number; // For financial control
}

export interface Client {
  id: string;
  name: string;
  company?: string;
  phone: string;
  address: string;
  active: boolean;
}

export type PaymentType = 'efectivo' | 'transferencia';
export type ShipmentStatus = 'pendiente' | 'entregado' | 'cancelado';

export interface Shipment {
  id: string;
  code: string; // Unique code
  date: string; // ISO string
  clientId: string;
  clientName: string; // Denormalized for display ease
  pickupAddress: string;
  deliveryAddress: string;
  courierId: string;
  courierName: string; // Denormalized
  courierType: CourierType; // Snapshot at time of shipment
  cost: number;
  paymentType: PaymentType;
  status: ShipmentStatus;
  
  // Financials (calculated)
  courierEarnings: number; // 70%
  companyEarnings: number; // 30%
}
