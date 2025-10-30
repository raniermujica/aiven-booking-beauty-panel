import { Info } from 'lucide-react';
import { Button } from './ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-gray-800">Bella Estética</h1>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Info className="w-5 h-5 text-gray-600" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 rounded-2xl">
            <div className="space-y-2">
              <h3>Booking Information</h3>
              <p className="text-sm text-gray-600">
                Complete the booking flow to schedule your appointment. You can navigate back to any step to make changes.
              </p>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
};