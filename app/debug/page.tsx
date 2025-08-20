import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic';

export default async function DebugPage() {
  // Test basic connection
  const { data: testData, error: testError } = await supabase
    .from('events')
    .select('*')
    .limit(1);

  // Test without date filter
  const { data: allEvents } = await supabase
    .from('events')
    .select('*');

  // Test with date filter
  const { data: upcomingEvents } = await supabase
    .from('events')
    .select('*')
    .gt('date', new Date().toISOString());

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Debug Connection</h1>
      
      <div className="mb-8 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">Connection Test:</h2>
        <pre>{JSON.stringify({ testData, testError }, null, 2)}</pre>
      </div>

      <div className="mb-8 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">All Events (no filter):</h2>
        <pre>{JSON.stringify(allEvents, null, 2)}</pre>
      </div>

      <div className="p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">Upcoming Events (with date filter):</h2>
        <pre>{JSON.stringify(upcomingEvents, null, 2)}</pre>
      </div>
    </main>
  );
}