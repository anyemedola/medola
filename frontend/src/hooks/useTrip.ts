import { useCallback, useEffect, useState } from 'react';
import type { TripView } from '../types/trip';
import { tripsService } from '../services/tripsService';

export function useTrip(tripId: string | undefined) {
  const [trip, setTrip] = useState<TripView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!tripId) return;
    setLoading(true);
    setError(null);
    tripsService
      .getTrip(tripId)
      .then(setTrip)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Failed to load trip'))
      .finally(() => setLoading(false));
  }, [tripId]);

  useEffect(() => {
    load();
  }, [load]);

  const adjustBudget = useCallback(
    async (amount: number, currency: string) => {
      if (!tripId) return;
      const updated = await tripsService.adjustBudget(tripId, amount, currency);
      setTrip(updated);
    },
    [tripId],
  );

  return { trip, loading, error, reload: load, adjustBudget };
}
