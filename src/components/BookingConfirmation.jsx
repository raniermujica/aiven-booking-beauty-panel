import { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Checkbox } from './ui/Checkbox';
import { Separator } from './ui/Separator';
import { ChevronLeft, Calendar, Clock, User, Mail, Phone } from 'lucide-react';
// import { bookingData } from '../App';


export function BookingConfirmation({ bookingData, onConfirm, onBack }) {
  const [acceptsPolicy, setAcceptsPolicy] = useState(bookingData.acceptsPolicy);
  const [acceptsReminders, setAcceptsReminders] = useState(bookingData.acceptsReminders);

  const handleConfirm = () => {
    if (acceptsPolicy) {
      onConfirm(acceptsPolicy, acceptsReminders);
    }
  };

  const formatDate = () => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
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
        <h2>Confirm Your Booking</h2>
        <p className="text-gray-600">Please review your appointment details</p>
      </div>

      <Card className="p-6 rounded-2xl border-gray-200 space-y-4">
        <div>
          <h3 className="text-gray-700 mb-3">Service Details</h3>
          <div className="space-y-2">
            {bookingData.services.map((service) => (
              <div key={service.id} className="flex justify-between items-center">
                <span className="text-gray-800">{service.name}</span>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span>{service.duration}</span>
                  <span className="text-blue-400">{service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-gray-200" />

        <div>
          <h3 className="text-gray-700 mb-3">Appointment Time</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>{formatDate(bookingData.date)}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>{bookingData.timeSlot}</span>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-200" />

        <div>
          <h3 className="text-gray-700 mb-3">Your Details</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4 text-blue-400" />
              <span>{bookingData.clientName}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>{bookingData.clientPhone}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Mail className="w-4 h-4 text-blue-400" />
              <span>{bookingData.clientEmail}</span>
            </div>
          </div>
        </div>

        {bookingData.notes && (
          <>
            <Separator className="bg-gray-200" />
            <div>
              <h3 className="text-gray-700 mb-2">Special Requests</h3>
              <p className="text-sm text-gray-600">{bookingData.notes}</p>
            </div>
          </>
        )}
      </Card>

      <Card className="p-6 rounded-2xl border-gray-200 space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox
            id="policy"
            checked={acceptsPolicy}
            onCheckedChange={(checked) => setAcceptsPolicy(checked)}
            className="mt-1 rounded border-gray-300"
          />
          <label
            htmlFor="policy"
            className="text-sm text-gray-700 cursor-pointer leading-relaxed"
          >
            I have read and accept the data protection policy. *
          </label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="reminders"
            checked={acceptsReminders}
            onCheckedChange={(checked) => setAcceptsReminders(checked)}
            className="mt-1 rounded border-gray-300"
          />
          <label
            htmlFor="reminders"
            className="text-sm text-gray-700 cursor-pointer leading-relaxed"
          >
            I agree to receive reminders and communications about my appointment.
          </label>
        </div>
      </Card>

      <div className="p-4 bg-gray-100 rounded-2xl">
        <p className="text-xs text-gray-500 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisl eget
          ultricies aliquam, nunc nisl aliquet nunc, vitae aliquam nisl nunc vitae nisl. Sed
          euismod, nisl eget ultricies aliquam, nunc nisl aliquet nunc, vitae aliquam nisl nunc
          vitae nisl. Privacy Policy © 2025 Bella Estética. All rights reserved.
        </p>
      </div>

      <Button
        onClick={handleConfirm}
        disabled={!acceptsPolicy}
        className="w-full rounded-full h-14 bg-gradient-to-r from-blue-300 to-blue-400 hover:from-blue-400 hover:to-blue-500 text-white"
      >
        Confirm Booking
      </Button>
    </div>
  );
};
