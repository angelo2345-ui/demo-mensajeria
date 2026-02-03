import { mockCouriers } from '../mocks/data';
import { Plus, Phone, User } from 'lucide-react';

export const Couriers = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Mensajeros</h2>
        <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition-colors">
          <Plus className="w-5 h-5" />
          Nuevo Mensajero
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCouriers.map((courier) => (
          <div key={courier.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{courier.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    courier.status === 'activo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {courier.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <span className="bg-brand-50 text-brand-700 text-xs px-2 py-1 rounded font-medium">
                {courier.type.toUpperCase()}
              </span>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {courier.phone}
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                <span>Balance:</span>
                <span className="font-bold text-gray-900">${courier.balance.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
