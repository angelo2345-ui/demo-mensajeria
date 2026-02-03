import { mockShipments } from '../mocks/data';
import { Plus, Search, Filter } from 'lucide-react';

export const Shipments = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Envíos</h2>
        <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition-colors">
          <Plus className="w-5 h-5" />
          Nuevo Envío
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar por código, cliente o mensajero..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-gray-600 hover:bg-gray-50">
          <Filter className="w-5 h-5" />
          Filtros
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[900px]">
            <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-6 py-4 font-semibold">Código</th>
              <th className="px-6 py-4 font-semibold">Fecha</th>
              <th className="px-6 py-4 font-semibold">Cliente</th>
              <th className="px-6 py-4 font-semibold">Dirección Entrega</th>
              <th className="px-6 py-4 font-semibold">Mensajero</th>
              <th className="px-6 py-4 font-semibold">Costo</th>
              <th className="px-6 py-4 font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mockShipments.map((shipment) => (
              <tr key={shipment.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-brand-600">{shipment.code}</td>
                <td className="px-6 py-4">{new Date(shipment.date).toLocaleDateString()}</td>
                <td className="px-6 py-4">{shipment.clientName}</td>
                <td className="px-6 py-4 truncate max-w-xs">{shipment.deliveryAddress}</td>
                <td className="px-6 py-4">{shipment.courierName}</td>
                <td className="px-6 py-4 font-medium">${shipment.cost.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium 
                    ${shipment.status === 'entregado' ? 'bg-green-100 text-green-700' : 
                      shipment.status === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-red-100 text-red-700'}`}>
                    {shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
