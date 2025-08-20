import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic';

export default async function Home() {
  // REMOVE the date filter temporarily to see ALL events
  const { data: events } = await supabase
    .from('events')
    .select('*')
    // .gt('date', new Date().toISOString())  // COMMENT OUT THIS LINE
    .order('date', { ascending: true });

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">All Events (Testing)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events && events.length > 0 ? (
          events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-6 border">
              <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
              <p className="text-gray-600 mb-4">{event.description}</p>
              <p className="text-sm text-gray-500">
                <strong>When:</strong> {new Date(event.date).toLocaleString()}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                <strong>Where:</strong> {event.city}
              </p>
              <p className={`text-sm font-medium ${
                new Date(event.date) > new Date() 
                  ? 'text-green-600' 
                  : 'text-red-600'
              }`}>
                Status: {new Date(event.date) > new Date() ? 'UPCOMING' : 'PAST'}
              </p>
              <a
                href={`/rsvp/${event.id}`}
                className="mt-4 inline-block bg-blue-500 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded"
              >
                RSVP Now
              </a>
            </div>
          ))
        ) : (
          <p>No events found in database.</p>
        )}
      </div>
    </main>
  );
}