import { useEffect, useState } from 'react';
import { on } from '../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../core/events/eventNames.js';

export function useDbTick(events = Object.values(EVENT_NAMES)) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    const unsubs = events.map((name) => on(name, bump));
    return () => unsubs.forEach((u) => u());
  }, []);

  return tick;
}
