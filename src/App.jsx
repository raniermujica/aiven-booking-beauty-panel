import { useState } from 'react';
import { Header } from './components/Header';
import { ProgressIndicator } from './components/ProgressIndicator';
import { ServiceSelection } from './components/ServiceSelection';
import { DateTimeSelection } from './components/DateTimeSelection';
import { AddonsNotes } from './components/AddonsNotes';
import { ClientDetails } from './components/ClientDetails';
import { BookingConfirmation } from './components/BookingConfirmation';
import { Success } from './components/Success';


export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    services: [],
    date: undefined,
    timeSlot: '',
    notes: '',
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    acceptsPolicy: false,
    acceptsReminders: false,
  });

  const totalSteps = 6;

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const updateBookingData = (data) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <Header />
      
      <main className="max-w-2xl mx-auto px-4 pt-24 pb-12">
        {currentStep < 6 && (
          <ProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />
        )}

        <div className="mt-8">
          {currentStep === 1 && (
            <ServiceSelection
              selectedServices={bookingData.services}
              onNext={(services) => {
                updateBookingData({ services });
                handleNext();
              }}
            />
          )}

          {currentStep === 2 && (
            <DateTimeSelection
              selectedDate={bookingData.date}
              selectedTime={bookingData.timeSlot}
              onNext={(date, timeSlot) => {
                updateBookingData({ date, timeSlot });
                handleNext();
              }}
              onBack={handleBack}
            />
          )}

          {currentStep === 3 && (
            <AddonsNotes
              notes={bookingData.notes}
              onNext={(notes) => {
                updateBookingData({ notes });
                handleNext();
              }}
              onBack={handleBack}
              onAddService={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 4 && (
            <ClientDetails
              clientName={bookingData.clientName}
              clientPhone={bookingData.clientPhone}
              clientEmail={bookingData.clientEmail}
              onNext={(clientName, clientPhone, clientEmail) => {
                updateBookingData({ clientName, clientPhone, clientEmail });
                handleNext();
              }}
              onBack={handleBack}
            />
          )}

          {currentStep === 5 && (
            <BookingConfirmation
              bookingData={bookingData}
              onConfirm={(acceptsPolicy, acceptsReminders) => {
                updateBookingData({ acceptsPolicy, acceptsReminders });
                handleNext();
              }}
              onBack={handleBack}
            />
          )}

          {currentStep === 6 && <Success />}
        </div>
      </main>
    </div>
  );
};