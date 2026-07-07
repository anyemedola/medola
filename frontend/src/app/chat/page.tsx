'use client';

import { useRouter } from 'next/navigation';
import { ChatPage, type TripBrief } from '@/screens/chat/ChatPage';
import { tripsService } from '@/services/tripsService';

const DEMO_DESTINATION = 'Sicily, Italy';
const DEMO_ORIGIN = 'London';
const DEMO_START_DATE = '2026-09-14';

function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function ChatRoute() {
  const router = useRouter();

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
    router.push(`/trip/${trip.trip.id}`);
  };

  return <ChatPage initialDestination={DEMO_DESTINATION} onHome={() => router.push('/')} onComplete={handleComplete} />;
}
