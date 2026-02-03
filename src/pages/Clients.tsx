import { mockClients } from '../mocks/data';
import { Plus, Building2, MapPin, Phone } from 'lucide-react';

export const Clients = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Clientes</h2>
        <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition-colors">
          <Plus className="w-5 h-5" />
          Nuevo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockClients.map((client) => (
          <div key={client.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{client.name}</h3>
                <p className="text-sm text-gray-500">{client.company}</p>
              </div>
            </div>
            
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" />
                {client.phone}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                {client.address}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end">
               <span className={`text-xs font-medium px-2 py-1 rounded-full ${client.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                 {client.active ? 'ACTIVO' : 'INACTIVO'}
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
