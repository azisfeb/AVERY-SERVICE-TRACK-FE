import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Home() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    async function get() {
      // Example simple call to Supabase to verify setup
      try {
        const { data } = await supabase.rpc('now');
        setTime(JSON.stringify(data));
      } catch (err) {
        setTime('Supabase not configured');
      }
    }
    get();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>AVERY Service Track — Frontend</h1>
      <p>Server time (example Supabase RPC call): {time}</p>
      <p>This is a starter scaffold. Implement dashboard and auth next.</p>
    </main>
  );
}
