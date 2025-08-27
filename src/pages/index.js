import { useState, useEffect } from "react";
import { supabase } from '../../lib/supabaseClient';
import Link from 'next/link'; 

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getEvents() {
      setLoading(true);

      const { data, error } = await supabase
        .from('events')
        .select('*');
      
      if (!error) {
        setEvents(data);
      } else {
        console.error('Error fetching events:', error);
      }
      setLoading(false);
    }

    getEvents();
  }, []);

  if (loading) {
    return <p>Loading events...</p>;
  }

  if (!events.length) {
    return <p>No upcoming events found.</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Upcoming Events</h1>
      {events.map((event) => (
        <div key={event.id} style={{ border: '1px solid #ddd', margin: '10px 0', padding: '15px', borderRadius: '5px' }}>
          <Link href={`/event/${event.id}`}>
            <h2 style={{ cursor: 'pointer' }}>{event.title}</h2>
          </Link>
          <p>{event.description}</p>
          <p><strong>Location:</strong> {event.city}</p>
          <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}