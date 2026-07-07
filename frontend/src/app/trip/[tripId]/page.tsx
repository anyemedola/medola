'use client';

import { useParams, useRouter } from 'next/navigation';
import { useTrip } from '@/hooks/useTrip';
import { WorkspacePage } from '@/screens/workspace/WorkspacePage';
import { Button } from '@/components/UI/Button/Button';
import { Text } from '@/components/UI/Text/Text';
import { AppShell } from '@/components/UI/AppShell/AppShell';

export default function WorkspaceRoute() {
  const router = useRouter();
  const params = useParams<{ tripId: string }>();
  const { trip, loading, error } = useTrip(params.tripId);

  if (loading) {
    return (
      <AppShell centered>
        <Text muted as="p">Building your itinerary…</Text>
      </AppShell>
    );
  }
  if (error || !trip) {
    return (
      <AppShell centered>
        <Text muted as="p">{error ?? 'Trip not found.'}</Text>
        <Button variant="primary" size="sm" onClick={() => router.push('/')}>Back home</Button>
      </AppShell>
    );
  }
  return <WorkspacePage trip={trip} onHome={() => router.push('/')} />;
}
