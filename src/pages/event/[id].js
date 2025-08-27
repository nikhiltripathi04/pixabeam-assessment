import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../../lib/supabaseClient';

export default function EventPage() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { id } = router.query;

  // This is the new function that handles the RSVP submission
  async function handleRsvp(status) {
    // Replace this with a real user ID from your Supabase 'users' table
    const mockUserId = '116e4001-19df-4307-bad6-5d13cb046bea';

    // The 'upsert' command will create a new row if one doesn't exist,
    // or update it if the user has already RSVP'd to this event.
    const { data, error } = await supabase
      .from('rsvps')
      .upsert({
        event_id: id,
        user_id: mockUserId,
        status: status,
      });

    if (error) {
      alert('Error submitting RSVP: ' + error.message);
    } else {
      alert('Your RSVP has been submitted!');
    }
  }

  useEffect(() => {
    if (id) {
      async function getEvent() {
        // ... (The existing getEvent function remains the same)
        setLoading(true);
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .eq('id', id)
          .single();
        if (!error) setEvent(data);
        setLoading(false);
      }
      getEvent();
    }
  }, [id]);

  if (loading) return <p>Loading event details...</p>;
  if (!event) return <p>Event not found.</p>;

  // Add the onClick handlers to the buttons
  return (
    <div style={{ padding: '20px' }}>
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p><strong>Location:</strong> {event.city}</p>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
      <hr style={{ margin: '20px 0' }} />
      <h3>RSVP for this event:</h3>
      <button onClick={() => handleRsvp('Yes')} style={{ marginRight: '10px' }}>Yes</button>
      <button onClick={() => handleRsvp('No')} style={{ marginRight: '10px' }}>No</button>
      <button onClick={() => handleRsvp('Maybe')}>Maybe</button>
    </div>
  );
}