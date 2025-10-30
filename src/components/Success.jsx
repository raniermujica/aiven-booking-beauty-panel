import { CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';

export function Success() {
  const handleNewBooking = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-in fade-in zoom-in duration-700">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-300 to-blue-400 flex items-center justify-center animate-in zoom-in duration-500">
            <CheckCircle2 className="w-14 h-14 text-white" />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-gray-800">Booking Confirmed!</h1>
          <p className="text-gray-600">
            We have sent all the details of your appointment to your email address.
          </p>
        </div>

        <div className="pt-6">
          <Button
            onClick={handleNewBooking}
            variant="outline"
            className="rounded-full px-8 h-12 border-gray-300"
          >
            Make Another Booking
          </Button>
        </div>
      </div>
    </div>
  );
};