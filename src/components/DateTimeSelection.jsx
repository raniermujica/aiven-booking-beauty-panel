import { useState } from 'react';
import { Calendar } from './ui/calendar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChevronLeft } from 'lucide-react';

const morningSlots = ['10:00', '10:30', '11:00', '11:30'];
const afternoonSlots = ['16:00', '16:30', '17:00', '17:30'];
const bookedSlots = ['10:30', '17:00']; // Mock booked slots

export function DateTimeSelection({
  selectedDate: initialDate,
  selectedTime: initialTime,
  onNext,
  onBack,
}) {
  const [date, setDate] = useState<Date | undefined>(initialDate);
  const [timeSlot, setTimeSlot] = useState<string>(initialTime);

  const handleContinue = () => {
    if (date && timeSlot) {
      onNext(date, timeSlot);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <Button
        variant="ghost"
        onClick={onBack}
        className="rounded-full -ml-2"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back
      </Button>

      <div className="text-center space-y-2">
        <h2>Select Date & Time</h2>
        <p className="text-gray-600">Choose your preferred appointment slot</p>
      </div>

      <Card className="p-6 rounded-2xl border-gray-200">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) => date < new Date() || date.getDay() === 0}
          className="mx-auto"
        />
      </Card>

      {date && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="space-y-3">
            <h3 className="text-gray-700">Morning Shift</h3>
            <div className="grid grid-cols-4 gap-2">
              {morningSlots.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = timeSlot === slot;

                return (
                  <Button
                    key={slot}
                    variant={isSelected ? 'default' : 'outline'}
                    disabled={isBooked}
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-xl h-11 ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-300 to-blue-400 text-white border-0'
                        : 'border-gray-300'
                    }`}
                  >
                    {slot}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-gray-700">Afternoon Shift</h3>
            <div className="grid grid-cols-4 gap-2">
              {afternoonSlots.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = timeSlot === slot;

                return (
                  <Button
                    key={slot}
                    variant={isSelected ? 'default' : 'outline'}
                    disabled={isBooked}
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-xl h-11 ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-300 to-blue-400 text-white border-0'
                        : 'border-gray-300'
                    }`}
                  >
                    {slot}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <Button
        onClick={handleContinue}
        disabled={!date || !timeSlot}
        className="w-full rounded-full h-12 bg-gradient-to-r from-blue-300 to-blue-400 hover:from-blue-400 hover:to-blue-500 text-white"
      >
        Continue
      </Button>
    </div>
  );
};