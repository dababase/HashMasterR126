// The event this deployment serves. Judges never type a code: the app loads
// this event straight onto the sign-in screen (Google or email link).
// A link with ?event=CODE overrides it (handy for testing).
export const EVENT_CODE = 'HashMasterR126'

// Shown before sign-in, while the event's own name and round (from the
// database) haven't loaded yet.
export const EVENT_LABEL = 'Hash Masters Challenge'
export const ROUND_LABEL = 'Preliminary Round'
