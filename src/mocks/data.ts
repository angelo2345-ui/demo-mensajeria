import type { Client, Courier, Shipment } from '../types';

export const mockCouriers: Courier[] = [
  { id: '1', name: 'Juan Pérez', phone: '555-0101', type: 'fijo', status: 'activo', balance: 150.00 },
  { id: '2', name: 'Carlos López', phone: '555-0102', type: 'temporal', status: 'activo', balance: 50.00 },
  { id: '3', name: 'Ana García', phone: '555-0103', type: 'auxiliar', status: 'inactivo', balance: 0 },
  { id: '4', name: 'Pedro Rodriguez', phone: '555-0104', type: 'fijo', status: 'activo', balance: 300.00 },
];

export const mockClients: Client[] = [
  { id: '1', name: 'Empresa ABC', company: 'ABC Corp', phone: '555-1001', address: 'Av. Central 123', active: true },
  { id: '2', name: 'Restaurante El Sabor', company: 'El Sabor', phone: '555-1002', address: 'Calle 50, #45', active: true },
  { id: '3', name: 'Oficina Legal', company: 'Legal & Asoc', phone: '555-1003', address: 'Torre B, Piso 5', active: true },
];

export const mockShipments: Shipment[] = [
  {
    id: '1',
    code: 'ENV-001',
    date: '2023-10-25T10:00:00',
    clientId: '1',
    clientName: 'Empresa ABC',
    pickupAddress: 'Av. Central 123',
    deliveryAddress: 'Zona Norte, Calle 10',
    courierId: '1',
    courierName: 'Juan Pérez',
    courierType: 'fijo',
    cost: 100,
    paymentType: 'efectivo',
    status: 'entregado',
    courierEarnings: 70,
    companyEarnings: 30
  },
  {
    id: '2',
    code: 'ENV-002',
    date: '2023-10-25T11:30:00',
    clientId: '2',
    clientName: 'Restaurante El Sabor',
    pickupAddress: 'Calle 50, #45',
    deliveryAddress: 'Residencial Los Pinos',
    courierId: '2',
    courierName: 'Carlos López',
    courierType: 'temporal',
    cost: 150,
    paymentType: 'transferencia',
    status: 'entregado',
    courierEarnings: 105,
    companyEarnings: 45
  },
  {
    id: '3',
    code: 'ENV-003',
    date: '2023-10-26T09:15:00',
    clientId: '1',
    clientName: 'Empresa ABC',
    pickupAddress: 'Av. Central 123',
    deliveryAddress: 'Centro Financiero',
    courierId: '1',
    courierName: 'Juan Pérez',
    courierType: 'fijo',
    cost: 80,
    paymentType: 'efectivo',
    status: 'pendiente',
    courierEarnings: 56,
    companyEarnings: 24
  }
];
