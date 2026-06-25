// ============================================================
// A Little Journey For Ritika ❤️ — Constants & Configuration
// ============================================================

import { CardData, NoButtonLevel, SceneConfig } from '@/types';

// Scene configurations
export const SCENES: SceneConfig[] = [
  { id: 0, name: 'Loading', backgroundColor: '#0a0a0f' },
  { id: 1, name: 'Switzerland', backgroundColor: '#0d1117' },
  { id: 2, name: 'Rose Reveal', backgroundColor: '#1a0a10' },
  { id: 3, name: 'Envelope', backgroundColor: '#1a1510' },
  { id: 4, name: 'Letter', backgroundColor: '#1a1510' },
  { id: 5, name: 'Things I Noticed', backgroundColor: '#0d1117' },
  { id: 6, name: 'Anime Interlude', backgroundColor: '#1a0520' },
  { id: 7, name: 'Stargazing', backgroundColor: '#050510' },
  { id: 8, name: 'No Button Challenge', backgroundColor: '#0d1117' },
  { id: 9, name: 'YES Celebration', backgroundColor: '#1a0520' },
  { id: 10, name: 'Date Planner', backgroundColor: '#0d1117' },
  { id: 11, name: 'Email Confirm', backgroundColor: '#0d1117' },
  { id: 12, name: 'Grand Finale', backgroundColor: '#050510' },
];

// Restaurants
export const RESTAURANTS = [
  {
    id: "roof-asian",
    name: "The Roof Asian Grill & Bar",
    description: "Romantic rooftop dining under the stars ✨",
    emoji: "🌃",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: "lumara",
    name: "Lumara Bar & Kitchen",
    description: "Japanese-inspired fine dining 🇯🇵",
    emoji: "🎌",
    color: "from-pink-500 to-rose-500",
  },
];
// No Button Levels
export const NO_BUTTON_LEVELS: NoButtonLevel[] = [
  { level: 1, behavior: 'slow', message: 'The No button is nervous 😭' },
  { level: 2, behavior: 'fast', message: 'The No button is reconsidering its life choices 🤔' },
  { level: 3, behavior: 'teleport', message: 'The No button has submitted a resignation letter 💀' },
  { level: 4, behavior: 'shrink', message: 'The No button has left the chat 😂' },
  { level: 5, behavior: 'disappear', message: 'The No button has officially retired 🎉' },
];

// Things I Noticed Cards
export const NOTICED_CARDS: CardData[] = [
  {
    emoji: '🐾',
    title: 'The Gentle Heart',
    description: `

One of the first things I noticed about you was your kind heart. The way you care for people, love animals, and find happiness in the little things says so much about who you are. Your kindness has a quiet way of making everything around you feel warmer. I truly admire that part of you, and I hope you always keep that gentle heart because it's one of your most beautiful qualities.`,
    gradient: 'from-amber-500/20 to-orange-500/20',
  },
  {
    emoji: '🏔',
    title: 'The Dreamer',
    description: `

I always enjoy listening when you talk about the places you want to visit and the dreams you hope to achieve. The excitement in your eyes whenever you mention Switzerland or your future plans is something special. I genuinely hope every destination you dream of becomes a beautiful memory and every goal you set turns into reality.`,
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    emoji: '📖',
    title: 'The Curious Mind',
    description: `

Your curiosity is one of the qualities I admire the most. You always want to learn, grow, and understand things beyond the surface. The way you keep improving yourself is inspiring, and I hope you never stop exploring, asking questions, and becoming the wonderful person you're meant to be.`,
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    emoji: '☕',
    title: 'The Little Joys',
    description: ` 

Sometimes it's the smallest things that tell the biggest story about someone. Your love for coffee, cooking, dancing, sports, and the joy you find in simple moments are what make you uniquely you. I hope life always gives you countless little reasons to smile, because those little joys are what make every moment with you feel special. ❤️`,
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
];

// Particle Colors
export const GOLDEN_COLORS = [
  '#FFD700', '#FFC107', '#FFAB00', '#FF8F00', '#FFE082',
  '#FFD54F', '#FFCA28', '#FFC107', '#FFB300', '#FFA000',
];

export const ROSE_COLORS = [
  '#ff4d6d', '#ff6b81', '#ff8fa3', '#ffb3c1', '#ffc2d1',
  '#c9184a', '#e01e5a', '#ff0a54', '#ff477e', '#ff7096',
];

export const SAKURA_COLORS = [
  '#FFB7C5', '#FF94A8', '#FFD1DC', '#FFC0CB', '#FFE4E9',
  '#FADADD', '#F8C8DC', '#FFB6C1', '#FF69B4', '#FF85A2',
];

export const CONFETTI_COLORS = [
  '#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6eb4',
  '#c084fc', '#f59e0b', '#10b981', '#3b82f6', '#ec4899',
];

// Letter content
export const LETTER_CONTENT = `My Special One ❤️

From the day I met you, even the smallest moments with you have felt different. Your smile, your kindness, and the way you make everything feel peaceful is something I truly admire.

So today, I just want to steal a little time from this busy world — to laugh with you, talk endlessly, hold your hand, and create another beautiful memory together.

No big plans, no perfect moments needed… just you, me, and a night to remember.

Will you go on a date with me? ❤️

Just bring your beautiful smile,
that’s already my favourite part.
`;

// Loading texts
export const LOADING_TEXTS = [
  'Creating a little world...',
  'For someone special...',
  'Welcome, Ritika ❤️',
];

// Time options
export const TIME_OPTIONS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM',
];
