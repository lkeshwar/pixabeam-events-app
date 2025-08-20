'use client'; // This is a client component

import { supabase } from '@/lib/supabase';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

// Define the type for the event data
interface Event {
  id: string;
  title: string;
  date: string;
}

export default function RSVPPage() {
  const params = useParams();
  const eventId = params.eventId as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [currentStatus, setCurrentStatus] = useState<string>(''); // To hold the user's current choice
  const [message, setMessage] = useState<string>('');

  // Fetch event details
  useEffect(() => {
    const fetchEvent = async () => {
      const { data } = await supabase
        .from('events')
        .select('id, title, date')
        .eq('id', eventId)
        .single();
      if (data) setEvent(data);
    };
    fetchEvent();
  }, [eventId]);

  // Handle the RSVP form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Saving...');

    // In a real app, you would get the logged-in user's ID from auth context.
    // For this demo, we'll hardcode a user ID. Pick one from your Users table.
    const hardcodedUserId = '0df00a69-270a-4217-b980-a5d92ce321ed'; // REPLACE WITH A REAL USER UUID FROM YOUR DB

    // Upsert (insert or update) the RSVP
    const { error } = await supabase
      .from('rsvps')
      .upsert(
        { user_id: hardcodedUserId, event_id: eventId, status: currentStatus },
        { onConflict: 'user_id, event_id' } // This targets the unique constraint we made
      );

    if (error) {
      setMessage('Error: ' + error.message);
    } else {
      setMessage(`Your RSVP (${currentStatus}) has been recorded!`);
    }
  };

  if (!event) return <div className="container mx-auto p-4">Loading event...</div>;

  return (
    <main className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">RSVP for: {event.title}</h1>
      <p className="text-gray-600 mb-8">
        On {new Date(event.date).toLocaleString()}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset>
          <legend className="text-lg font-medium mb-4">Will you attend?</legend>
          <div className="flex space-x-4">
            {['Yes', 'No', 'Maybe'].map((option) => (
              <label key={option} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="rsvpStatus"
                  value={option}
                  checked={currentStatus === option}
                  onChange={(e) => setCurrentStatus(e.target.value)}
                  className="h-4 w-4 text-blue-600"
                  required
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={!currentStatus}
          className="w-full bg-blue-500 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
        >
          Submit RSVP
        </button>
      </form>

      {message && <p className="mt-4 p-3 bg-gray-100 rounded-md">{message}</p>}
    </main>
  );
}