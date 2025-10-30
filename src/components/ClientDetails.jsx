import { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/Card';
import { ChevronLeft } from 'lucide-react';

export function ClientDetails({
  clientName: initialName,
  clientPhone: initialPhone,
  clientEmail: initialEmail,
  onNext,
  onBack,
}) {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [email, setEmail] = useState(initialEmail);

  const isValid = name.trim() && phone.trim() && email.trim() && email.includes('@');

  const handleContinue = () => {
    if (isValid) {
      onNext(name, phone, email);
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
        <h2>Your Details</h2>
        <p className="text-gray-600">Please provide your contact information</p>
      </div>

      <Card className="p-6 rounded-2xl border-gray-200">
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl h-11 border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+34 600 000 000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="rounded-xl h-11 border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl h-11 border-gray-300"
            />
          </div>
        </form>
      </Card>

      <Button
        onClick={handleContinue}
        disabled={!isValid}
        className="w-full rounded-full h-12 bg-gradient-to-r from-blue-300 to-blue-400 hover:from-blue-400 hover:to-blue-500 text-white"
      >
        Continue
      </Button>
    </div>
  );
};