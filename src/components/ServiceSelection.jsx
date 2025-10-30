import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Check } from 'lucide-react';

const availableServices = [
  { id: '1', name: 'Classic Facial', duration: '45 min', price: '€30' },
  { id: '2', name: 'Deep Cleansing Facial', duration: '60 min', price: '€45' },
  { id: '3', name: 'Anti-Aging Treatment', duration: '75 min', price: '€65' },
  { id: '4', name: 'Hydrating Facial', duration: '50 min', price: '€40' },
  { id: '5', name: 'Express Facial', duration: '30 min', price: '€25' },
  { id: '6', name: 'Microdermabrasion', duration: '60 min', price: '€55' },
];


export function ServiceSelection({ selectedServices, onNext }) {
  const [selected, setSelected] = useState(selectedServices || []);

  const handleSelect = (service) => {
    setSelected([service]);
  };

  const handleContinue = () => {
    if (selected.length > 0) {
      onNext(selected);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2>Choose Your Service</h2>
        <p className="text-gray-600">Select the service you'd like to book</p>
      </div>

      <div className="grid gap-4">
        {availableServices.map((service) => {
          const isSelected = selected.some((s) => s.id === service.id);
          
          return (
            <Card
              key={service.id}
              className={`p-6 cursor-pointer transition-all duration-200 rounded-2xl border-2 ${
                isSelected
                  ? 'border-blue-300 bg-blue-50/50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
              onClick={() => handleSelect(service)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-1">
                  <h3 className="text-gray-800">{service.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{service.duration}</span>
                    <span className="text-blue-400">{service.price}</span>
                  </div>
                </div>
                
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-blue-400 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Button
        onClick={handleContinue}
        disabled={selected.length === 0}
        className="w-full rounded-full h-12 bg-gradient-to-r from-blue-300 to-blue-400 hover:from-blue-400 hover:to-blue-500 text-white"
      >
        Continue
      </Button>
    </div>
  );
};