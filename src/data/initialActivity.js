const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const now = Date.now();

export const DEFAULT_ACTIVITY = [
  { id: 'e1', icon: '✅', action: 'Activated 4 games',     target: 'Games · 2 brands',             person: 'Emma Wilson', timestamp: now - 12 * MIN,  today: true },
  { id: 'e2', icon: '🖼', action: 'Updated a cover image', target: 'Images · Nova Games',          person: 'Daniel Kim',  timestamp: now - 38 * MIN,  today: true },
  { id: 'e3', icon: '⇅', action: 'Changed lobby ordering', target: 'Games · 3 brands',             person: 'You',         timestamp: now - 1 * HOUR,  today: true },
  { id: 'e4', icon: '🏷', action: 'Updated the Featured label', target: 'Labels · Games',          person: 'Emma Wilson', timestamp: now - 2 * HOUR,  today: true },
  { id: 'e5', icon: '🖼', action: 'Added Bluelf.img',      target: 'Images · Atlas Games',         person: 'Daniel Kim',  timestamp: now - 21 * HOUR, today: false },
  { id: 'e6', icon: '🏷', action: 'Applied the Popular label', target: 'Labels · Gates of Olympus', person: 'You',        timestamp: now - 23 * HOUR, today: false },
  { id: 'e7', icon: '✅', action: 'Updated game availability', target: 'Games · Sweet Bonanza',    person: 'Emma Wilson', timestamp: now - 28 * HOUR, today: false },
];
