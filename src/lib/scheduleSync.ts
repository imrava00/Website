const SCHEDULE_SYNC_CHANNEL = 'imanuel-schedule-sync';
const SCHEDULE_SYNC_EVENT = 'imanuel-schedule-sync';

export function notifyScheduleChanged(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(SCHEDULE_SYNC_EVENT));
  } catch {
    // Ignore dispatch errors
  }
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const channel = new BroadcastChannel(SCHEDULE_SYNC_CHANNEL);
      channel.postMessage({ type: 'updated', ts: Date.now() });
      channel.close();
    } catch {
      // Ignore BroadcastChannel errors
    }
  }
}

export function subscribeScheduleChanged(onUpdate: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleWindowEvent = () => onUpdate();
  window.addEventListener(SCHEDULE_SYNC_EVENT, handleWindowEvent);

  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(SCHEDULE_SYNC_CHANNEL);
      channel.onmessage = () => onUpdate();
    } catch {
      channel = null;
    }
  }

  return () => {
    window.removeEventListener(SCHEDULE_SYNC_EVENT, handleWindowEvent);
    if (channel) {
      try {
        channel.close();
      } catch {
        // Ignore close errors
      }
    }
  };
}
