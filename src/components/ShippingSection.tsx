import React from 'react';
import { Truck } from 'lucide-react';
import { useBillContext } from '../context/BillContext';
import { formatCurrency } from '../utils/calculations';

const ShippingSection: React.FC = () => {
  const { shipping, updateShipping } = useBillContext();

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    updateShipping(value, shipping.forType ?? 'person');
  };

  const handleTypeChange = (type: 'person' | 'item') => {
    updateShipping(shipping.amount || 0, type);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-800">Shipping Cost</h3>
      
      <div className="flex gap-4 mb-2">
        <button
          className={`px-3 py-1.5 rounded-md border transition-colors ${
            (shipping.forType ?? 'person') === 'person'
              ? 'bg-blue-100 text-blue-700 border-blue-200'
              : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
          }`}
          onClick={() => handleTypeChange('person')}
        >
          Per Person
        </button>
        <button
          className={`px-3 py-1.5 rounded-md border transition-colors ${
            (shipping.forType ?? 'person') === 'item'
              ? 'bg-blue-100 text-blue-700 border-blue-200'
              : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
          }`}
          onClick={() => handleTypeChange('item')}
        >
          Per Item
        </button>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-full max-w-xs">
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              Rp
            </span>
            <input
              type="number"
              min="0"
              step="1000"
              value={shipping.amount || ''}
              onChange={handleShippingChange}
              className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <Truck size={20} className="text-gray-500" />
      </div>
    </div>
  );
}

export default ShippingSection;
