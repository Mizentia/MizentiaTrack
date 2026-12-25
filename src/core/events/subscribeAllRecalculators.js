import { on } from './eventBus.js';
import { EVENT_NAMES } from './eventNames.js';

export function subscribeAllRecalculators(handlers = {}) {
  const unsubscribers = [];
  const register = (events, fn) => {
    if (typeof fn !== 'function') return;
    events.forEach((evt) => unsubscribers.push(on(evt, fn)));
  };

  register(
    [
      EVENT_NAMES.TRANSACTION_CHANGED,
      EVENT_NAMES.LOAN_CHANGED,
      EVENT_NAMES.GOAL_CHANGED,
      EVENT_NAMES.ACCOUNT_CHANGED,
      EVENT_NAMES.PROJECT_CHANGED,
      EVENT_NAMES.PERSON_CHANGED,
      EVENT_NAMES.SETTINGS_CHANGED,
      EVENT_NAMES.DATA_IMPORTED_OR_RESET
    ],
    handlers.onRefreshAll
  );

  register(
    [EVENT_NAMES.TRANSACTION_CHANGED, EVENT_NAMES.LOAN_CHANGED, EVENT_NAMES.GOAL_CHANGED],
    handlers.onGenerateAlerts
  );

  register([EVENT_NAMES.MODE_CHANGED], handlers.onModeChanged);

  return () => unsubscribers.forEach((unsub) => unsub());
}
