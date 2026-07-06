import { useNavigate, useParams } from 'react-router-dom';
import { LandingPage } from './pages/landing/LandingPage';
import { ChatPage, type TripBrief } from './pages/chat/ChatPage';
import { WorkspacePage } from './pages/workspace/WorkspacePage';
import { useTrip } from './hooks/useTrip';
import { tripsService } from './services/tripsService';

const DEMO_DESTINATION = 'Sicily, Italy';
const DEMO_ORIGIN = 'London';
const DEMO_START_DATE = '2026-09-14';

function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function LandingRoute() {
  const navigate = useNavigate();
  return <LandingPage onStart={() => navigate('/chat')} />;
}

export function ChatRoute() {
  const navigate = useNavigate();

  const handleComplete = async (brief: TripBrief) => {
    const trip = await tripsService.planTrip({
      origin: DEMO_ORIGIN,
      destination: DEMO_DESTINATION,
      startDate: DEMO_START_DATE,
      endDate: addDays(DEMO_START_DATE, brief.nights),
      travelers: brief.travelers,
      budgetCeiling: brief.budget,
      currency: 'USD',
      pace: brief.pace,
      interests: brief.vibes,
    });
    navigate(`/trip/${trip.trip.id}`);
  };

  return <ChatPage initialDestination={DEMO_DESTINATION} onHome={() => navigate('/')} onComplete={handleComplete} />;
}

export function WorkspaceRoute() {
  const navigate = useNavigate();
  const { tripId } = useParams<{ tripId: string }>();
  const { trip, loading, error } = useTrip(tripId);

  if (loading) {
    return (
      <div className="app-shell" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
        <p className="muted">Building your itinerary…</p>
      </div>
    );
  }
  if (error || !trip) {
    return (
      <div className="app-shell" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p className="muted">{error ?? 'Trip not found.'}</p>
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/')}>Back home</button>
      </div>
    );
  }
  return <WorkspacePage trip={trip} onHome={() => navigate('/')} />;
}
