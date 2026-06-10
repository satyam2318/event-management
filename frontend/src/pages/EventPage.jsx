import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EventDetails from '../components/EventDetails';
import RSVPForm from '../components/RSVPForm';
import GuestCountBadge from '../components/GuestCountBadge';

function EventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  useEffect(() => {
    if (!id) {
      navigate('/admin');
      return;
    }
    const loadEvent = async () => {
      try {
        const { fetchEventDetails } = await import('../services/api');
        const data = await fetchEventDetails(id);
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [id, navigate]);

  const handleRSVPSuccess = () => {
    setRsvpSuccess(true);
    setTimeout(() => setRsvpSuccess(false), 5000);
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  if (error) return <div className="text-red-500 text-center mt-10">Error: {error}</div>;
  if (!event) return <div className="text-center mt-10">Event not found</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <GuestCountBadge eventId={id} />
      <EventDetails event={event} />
      {rsvpSuccess && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          RSVP submitted successfully!
        </div>
      )}
      <RSVPForm eventId={id} onSuccess={handleRSVPSuccess} />
    </div>
  );
}

export default EventPage;
