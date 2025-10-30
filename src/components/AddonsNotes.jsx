import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { ChevronLeft, Plus } from 'lucide-react';

export function AddonsNotes({ notes: initialNotes, onNext, onBack, onAddService }) {
  const [notes, setNotes] = useState(initialNotes);

  const handleContinue = () => {
    onNext(notes);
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
        <h2>Additional Options</h2>
        <p className="text-gray-600">Add more services or leave a note</p>
      </div>

      <Card className="p-6 rounded-2xl border-gray-200 space-y-4">
        <div className="space-y-3">
          <h3 className="text-gray-700">Would you like to add an additional service?</h3>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onAddService}
              className="flex-1 rounded-xl h-11 border-gray-300"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Service
            </Button>
            <Button
              variant="outline"
              onClick={handleContinue}
              className="flex-1 rounded-xl h-11 border-gray-300"
            >
              Continue
            </Button>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <label htmlFor="notes" className="block mb-3 text-gray-700">
            Special Requests
          </label>
          <Textarea
            id="notes"
            placeholder="Add a note for the professional (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[120px] rounded-xl border-gray-300 resize-none"
          />
        </div>
      </Card>

      <Button
        onClick={handleContinue}
        className="w-full rounded-full h-12 bg-gradient-to-r from-blue-300 to-blue-400 hover:from-blue-400 hover:to-blue-500 text-white"
      >
        Continue
      </Button>
    </div>
  );
};

