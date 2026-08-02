export interface FeatureCard {
  eyebrow: string;
  title: string;
  copy: string;
}

export interface StepItem {
  number: string;
  title: string;
  copy: string;
}

export const featureCards: FeatureCard[] = [
  {
    eyebrow: 'Offline-first',
    title: 'The game lives between the two devices.',
    copy: 'No cloud dependency. No account wall. Bluetooth keeps the match local, private, and immediate.',
  },
  {
    eyebrow: 'Cross-platform',
    title: 'Android and iOS, side by side.',
    copy: 'BTChess is designed for mixed-device rooms, so the match starts wherever the players already are.',
  },
  {
    eyebrow: 'Fast setup',
    title: 'Pair, place, and play.',
    copy: 'The flow is short by design. The first move should feel closer than opening an app store page.',
  },
];

export const steps: StepItem[] = [
  {
    number: '01',
    title: 'Choose your opponent device',
    copy: 'BTChess finds the nearby device in the room and makes the pairing ritual feel almost invisible.',
  },
  {
    number: '02',
    title: 'Connect over Bluetooth',
    copy: 'No internet means no waiting for networks, no sign-in friction, and no extra setup just to begin.',
  },
  {
    number: '03',
    title: 'Move pieces in sync',
    copy: 'Each move stays mirrored across both screens so the board feels immediate, calm, and reliable.',
  },
];

export const notes: string[] = [
  'Bluetooth pairing tuned for low-friction starts.',
  'Offline gameplay keeps the match private and stable.',
  'Cross-platform flow built for Android and iOS rooms.',
  'A chess experience designed to feel social, not remote.',
];
