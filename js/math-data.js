// Mathematics Dataset for Ages 2-5: Numbers 0-10, Tracing Strokes, and Shapes

export const NUMBER_DATA = [
  { num: 0, word: 'Zero', emoji: '🥚', color: '#94A3B8', speak: 'Zero! Nothing in the nest!' },
  { num: 1, word: 'One', emoji: '☀️', color: '#FF6B6B', speak: 'One! One bright sun!' },
  { num: 2, word: 'Two', emoji: '🍒', color: '#4EA8DE', speak: 'Two! Two sweet cherries!' },
  { num: 3, word: 'Three', emoji: '🎈', color: '#FF9F43', speak: 'Three! Three floating balloons!' },
  { num: 4, word: 'Four', emoji: '🍀', color: '#2ECC71', speak: 'Four! Four lucky leaves!' },
  { num: 5, word: 'Five', emoji: '⭐', color: '#7C5CFC', speak: 'Five! Five shiny stars!' },
  { num: 6, word: 'Six', emoji: '🦋', color: '#FF7EB6', speak: 'Six! Six fluttering butterflies!' },
  { num: 7, word: 'Seven', emoji: '🌈', color: '#10B981', speak: 'Seven! Seven rainbow colors!' },
  { num: 8, word: 'Eight', emoji: '🐙', color: '#F59E0B', speak: 'Eight! Eight octopus arms!' },
  { num: 9, word: 'Nine', emoji: '🍓', color: '#EC4899', speak: 'Nine! Nine juicy strawberries!' },
  { num: 10, word: 'Ten', emoji: '🖐️', color: '#3B82F6', speak: 'Ten! Ten little fingers!' }
];

export const NUMBER_STROKES = {
  0: [[[0.5, 0.16], [0.28, 0.3], [0.26, 0.5], [0.3, 0.72], [0.5, 0.84], [0.7, 0.72], [0.74, 0.5], [0.72, 0.3], [0.5, 0.16]]],
  1: [[[0.36, 0.28], [0.52, 0.16], [0.52, 0.84]], [[0.32, 0.84], [0.7, 0.84]]],
  2: [[[0.28, 0.32], [0.46, 0.16], [0.68, 0.22], [0.72, 0.4], [0.26, 0.84], [0.74, 0.84]]],
  3: [[[0.28, 0.24], [0.52, 0.16], [0.7, 0.28], [0.5, 0.48], [0.72, 0.64], [0.54, 0.84], [0.28, 0.76]]],
  4: [[[0.62, 0.84], [0.62, 0.16], [0.24, 0.6], [0.76, 0.6]]],
  5: [[[0.7, 0.16], [0.32, 0.16], [0.3, 0.46], [0.56, 0.44], [0.72, 0.62], [0.58, 0.84], [0.28, 0.78]]],
  6: [[[0.66, 0.2], [0.44, 0.18], [0.28, 0.44], [0.3, 0.74], [0.52, 0.84], [0.72, 0.7], [0.68, 0.52], [0.48, 0.48], [0.3, 0.58]]],
  7: [[[0.24, 0.16], [0.74, 0.16], [0.4, 0.84]]],
  8: [[[0.5, 0.48], [0.3, 0.34], [0.34, 0.18], [0.5, 0.16], [0.66, 0.2], [0.68, 0.36], [0.5, 0.48], [0.28, 0.64], [0.34, 0.82], [0.5, 0.84], [0.68, 0.8], [0.7, 0.62], [0.5, 0.48]]],
  9: [[[0.7, 0.36], [0.52, 0.5], [0.3, 0.44], [0.28, 0.26], [0.5, 0.16], [0.7, 0.28], [0.7, 0.64], [0.54, 0.84], [0.32, 0.78]]]
};

export const SHAPES_DATA = [
  {
    id: 'circle', name: 'Circle', color: '#FF6B6B',
    realWorld: 'Sun ☀️ & Wheel 🎡',
    speak: 'Circle! Round and round like the sun!',
    svg: '<circle cx="60" cy="60" r="46" fill="#FF6B6B" stroke="#FFF" stroke-width="5"/>'
  },
  {
    id: 'square', name: 'Square', color: '#4EA8DE',
    realWorld: 'Window 🪟 & Gift 🎁',
    speak: 'Square! Four equal sides!',
    svg: '<rect x="16" y="16" width="88" height="88" rx="10" fill="#4EA8DE" stroke="#FFF" stroke-width="5"/>'
  },
  {
    id: 'triangle', name: 'Triangle', color: '#FF9F43',
    realWorld: 'Pizza 🍕 & Tent ⛺',
    speak: 'Triangle! Three pointy corners!',
    svg: '<polygon points="60,12 108,104 12,104" fill="#FF9F43" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>'
  },
  {
    id: 'star', name: 'Star', color: '#FFD93D',
    realWorld: 'Twinkle Star ⭐',
    speak: 'Star! Five shiny points!',
    svg: '<polygon points="60,10 74,42 109,46 83,70 90,105 60,88 30,105 37,70 11,46 46,42" fill="#FFD93D" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>'
  },
  {
    id: 'heart', name: 'Heart', color: '#FF7EB6',
    realWorld: 'Love Heart ❤️',
    speak: 'Heart! Sweet heart shape!',
    svg: '<path d="M60 102 C22 76 10 52 14 34 C18 18 38 14 52 26 L60 34 L68 26 C82 14 102 18 106 34 C110 52 98 76 60 102 Z" fill="#FF7EB6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>'
  },
  {
    id: 'rectangle', name: 'Rectangle', color: '#2ECC71',
    realWorld: 'Door 🚪 & Book 📘',
    speak: 'Rectangle! Two long sides and two short sides!',
    svg: '<rect x="10" y="28" width="100" height="64" rx="10" fill="#2ECC71" stroke="#FFF" stroke-width="5"/>'
  },
  {
    id: 'oval', name: 'Oval', color: '#7C5CFC',
    realWorld: 'Egg 🥚 & Balloon 🎈',
    speak: 'Oval! Stretched like an egg!',
    svg: '<ellipse cx="60" cy="60" rx="48" ry="34" fill="#7C5CFC" stroke="#FFF" stroke-width="5"/>'
  },
  {
    id: 'diamond', name: 'Diamond', color: '#14B8A6',
    realWorld: 'Kite 🪁 & Gem 💎',
    speak: 'Diamond! Sparkly like a kite!',
    svg: '<polygon points="60,10 104,60 60,110 16,60" fill="#14B8A6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>'
  }
];
