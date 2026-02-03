import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { mockShipments } from '../mocks/data';

export const Reports = () => {
  // Prepare data for charts
  const shipmentsByCourier = mockShipments.reduce((acc: any, curr) => {
    acc[curr.courierName] = (acc[curr.courierName] || 0) + 1;
    return acc;
  }, {});
  
  const courierData = Object.keys(shipmentsByCourier).map(name => ({
    name,
    envios: shipmentsByCourier[name]
  }));

  const earningsData = [
    { name: 'Empresa (30%)', value: mockShipments.reduce((acc, c) => acc + c.companyEarnings, 0) },
    { name: 'Mensajeros (70%)', value: mockShipments.reduce((acc, c) => acc + c.courierEarnings, 0) },
  ];

  const COLORS = ['#428c7d', '#8ec6b9'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Reportes Financieros y Operativos</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Envíos por Mensajero</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courierData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="envios" fill="#428c7d" name="Cantidad de Envíos" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Distribución de Ingresos</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={earningsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: { name?: string, percent?: number }) => `${name || ''} ${(percent ? percent * 100 : 0).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {earningsData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number | undefined) => `$${value ? value.toFixed(2) : '0.00'}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">Reporte Detallado por Cliente</h3>
              <button className="text-brand-600 font-medium hover:underline">Exportar Excel</button>
          </div>
          <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-gray-50 text-gray-600">
                <tr>
                    <th className="px-6 py-3">Cliente</th>
                    <th className="px-6 py-3">Envíos</th>
                    <th className="px-6 py-3">Total Facturado</th>
                    <th className="px-6 py-3">Pago Pendiente</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                <tr>
                    <td className="px-6 py-3">Empresa ABC</td>
                    <td className="px-6 py-3">15</td>
                    <td className="px-6 py-3">$1,500.00</td>
                    <td className="px-6 py-3 text-red-500 font-bold">$300.00</td>
                </tr>
                 <tr>
                    <td className="px-6 py-3">Restaurante El Sabor</td>
                    <td className="px-6 py-3">42</td>
                    <td className="px-6 py-3">$3,200.00</td>
                    <td className="px-6 py-3 text-green-500 font-bold">$0.00</td>
                </tr>
            </tbody>
          </table>
          </div>
      </div>
    </div>
  );
};
