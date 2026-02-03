import { mockShipments, mockCouriers } from '../mocks/data';
import { DollarSign, Package, Users, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  </div>
);

export const Dashboard = () => {
  const totalShipments = mockShipments.length;
  const activeCouriers = mockCouriers.filter(c => c.status === 'activo').length;
  const totalEarnings = mockShipments.reduce((acc, curr) => acc + curr.companyEarnings, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Panel Principal</h2>
        <span className="text-sm text-gray-500">Hoy, {new Date().toLocaleDateString()}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Envíos Totales" 
          value={totalShipments} 
          icon={Package} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Mensajeros Activos" 
          value={activeCouriers} 
          icon={Users} 
          color="bg-green-500" 
        />
        <StatCard 
          title="Ganancias Empresa" 
          value={`$${totalEarnings.toFixed(2)}`} 
          icon={DollarSign} 
          color="bg-brand-500" 
        />
        <StatCard 
          title="Eficiencia" 
          value="98%" 
          icon={TrendingUp} 
          color="bg-purple-500" 
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Envíos Recientes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Código</th>
                <th className="px-6 py-4 font-semibold">Cliente</th>
                <th className="px-6 py-4 font-semibold">Mensajero</th>
                <th className="px-6 py-4 font-semibold">Estado</th>
                <th className="px-6 py-4 font-semibold">Costo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockShipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{shipment.code}</td>
                  <td className="px-6 py-4">{shipment.clientName}</td>
                  <td className="px-6 py-4">{shipment.courierName}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${shipment.status === 'entregado' ? 'bg-green-100 text-green-700' : 
                        shipment.status === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'}`}>
                      {shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">${shipment.cost.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
