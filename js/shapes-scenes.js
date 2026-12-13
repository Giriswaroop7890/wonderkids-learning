// 28 Shapes with Animated GIF-style Real-World Highlight Scenes

const sceneBox = (bg, inner) =>
  `<svg viewBox="0 0 180 120" class="scene-svg" aria-hidden="true">
    <rect width="180" height="120" rx="18" fill="${bg}"/>
    ${inner}
  </svg>`;

export const SHAPES_DATA = [
  {
    id: 'circle', name: 'Circle', color: '#FF6B6B',
    realWorld: 'Car Wheels & Clock',
    speak: 'Circle! Round and round like car wheels!',
    svg: '<circle cx="60" cy="60" r="46" fill="#FF6B6B" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'Wheels of a Car',
        speak: 'A car has round circle wheels that spin!',
        svg: sceneBox('#E0F4FF', `
          <rect x="0" y="92" width="180" height="28" fill="#94A3B8"/>
          <g class="anim-drive">
            <rect x="34" y="54" width="112" height="32" rx="12" fill="#3B82F6"/>
            <path d="M52 54 L68 32 L114 32 L130 54 Z" fill="#60A5FA"/>
            <rect x="68" y="37" width="20" height="14" rx="3" fill="#E0F4FF"/>
            <rect x="94" y="37" width="20" height="14" rx="3" fill="#E0F4FF"/>
            <circle cx="58" cy="88" r="15" fill="#1E293B" class="shape-highlight"/>
            <circle cx="58" cy="88" r="6" fill="#FFD93D"/>
            <circle cx="122" cy="88" r="15" fill="#1E293B" class="shape-highlight"/>
            <circle cx="122" cy="88" r="6" fill="#FFD93D"/>
          </g>
        `)
      },
      {
        title: 'Wall Clock',
        speak: 'A round clock face is a circle!',
        svg: sceneBox('#FFF3D1', `
          <circle cx="90" cy="60" r="42" fill="#FFFFFF" stroke="#FF6B6B" stroke-width="6" class="shape-highlight"/>
          <circle cx="90" cy="60" r="4" fill="#2D3142"/>
          <line x1="90" y1="60" x2="90" y2="34" stroke="#2D3142" stroke-width="4" stroke-linecap="round"/>
          <line x1="90" y1="60" x2="112" y2="60" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round" class="anim-tick"/>
        `)
      }
    ]
  },
  {
    id: 'square', name: 'Square', color: '#4EA8DE',
    realWorld: 'Window & Gift Box',
    speak: 'Square! Four equal sides like a window!',
    svg: '<rect x="16" y="16" width="88" height="88" rx="10" fill="#4EA8DE" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'House Window',
        speak: 'A house window is a square!',
        svg: sceneBox('#DCFCE7', `
          <rect x="35" y="25" width="110" height="85" rx="6" fill="#FDE68A"/>
          <rect x="64" y="42" width="52" height="52" rx="4" fill="#7DD3FC" stroke="#4EA8DE" stroke-width="5" class="shape-highlight"/>
          <line x1="90" y1="42" x2="90" y2="94" stroke="#4EA8DE" stroke-width="3"/>
          <line x1="64" y1="68" x2="116" y2="68" stroke="#4EA8DE" stroke-width="3"/>
        `)
      },
      {
        title: 'Gift Box',
        speak: 'A present box is a square!',
        svg: sceneBox('#FCE7F3', `
          <rect x="58" y="36" width="64" height="64" rx="6" fill="#4EA8DE" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <rect x="85" y="36" width="10" height="64" fill="#FFD93D"/>
          <rect x="58" y="62" width="64" height="10" fill="#FFD93D"/>
          <circle cx="82" cy="30" r="8" fill="#FF6B6B"/>
          <circle cx="98" cy="30" r="8" fill="#FF6B6B"/>
        `)
      }
    ]
  },
  {
    id: 'triangle', name: 'Triangle', color: '#FF9F43',
    realWorld: 'Pizza Slice & Roof',
    speak: 'Triangle! Three pointy corners like pizza!',
    svg: '<polygon points="60,12 108,104 12,104" fill="#FF9F43" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Yummy Pizza Slice',
        speak: 'A slice of pizza is a triangle!',
        svg: sceneBox('#FFF7ED', `
          <polygon points="90,18 136,98 44,98" fill="#FFD93D" stroke="#FF9F43" stroke-width="6" stroke-linejoin="round" class="shape-highlight"/>
          <rect x="42" y="92" width="96" height="12" rx="6" fill="#D97706"/>
          <circle cx="90" cy="56" r="7" fill="#EF4444"/>
          <circle cx="76" cy="78" r="7" fill="#EF4444"/>
          <circle cx="104" cy="78" r="7" fill="#EF4444"/>
        `)
      },
      {
        title: 'House Roof',
        speak: 'The roof of a house is a triangle!',
        svg: sceneBox('#E0F4FF', `
          <rect x="54" y="64" width="72" height="44" fill="#FDE68A"/>
          <polygon points="90,18 140,66 40,66" fill="#FF6B6B" stroke="#FFF" stroke-width="4" stroke-linejoin="round" class="shape-highlight"/>
          <rect x="82" y="80" width="16" height="28" fill="#92400E"/>
        `)
      }
    ]
  },
  {
    id: 'star', name: 'Star', color: '#FFD93D',
    realWorld: 'Night Sky & Starfish',
    speak: 'Star! Five shiny points in the sky!',
    svg: '<polygon points="60,10 74,42 109,46 83,70 90,105 60,88 30,105 37,70 11,46 46,42" fill="#FFD93D" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Twinkling Night Sky',
        speak: 'Stars twinkle high in the night sky!',
        svg: sceneBox('#1E1B4B', `
          <circle cx="38" cy="34" r="14" fill="#FEF08A"/>
          <polygon points="116,24 123,40 140,42 127,54 130,71 116,62 102,71 105,54 92,42 109,40" fill="#FFD93D" class="shape-highlight"/>
          <circle cx="52" cy="86" r="3" fill="#FFF"/>
          <circle cx="152" cy="84" r="3" fill="#FFF"/>
        `)
      },
      {
        title: 'Ocean Starfish',
        speak: 'A starfish in the ocean is shaped like a star!',
        svg: sceneBox('#CFFAFE', `
          <rect x="0" y="92" width="180" height="28" fill="#FDE68A"/>
          <polygon points="90,26 101,50 128,54 108,72 113,98 90,85 67,98 72,72 52,54 79,50" fill="#FB7185" stroke="#FFF" stroke-width="3" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'heart', name: 'Heart', color: '#FF7EB6',
    realWorld: 'Greeting Card & Cookie',
    speak: 'Heart! Sweet heart shape!',
    svg: '<path d="M60 102 C22 76 10 52 14 34 C18 18 38 14 52 26 L60 34 L68 26 C82 14 102 18 106 34 C110 52 98 76 60 102 Z" fill="#FF7EB6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Love Card',
        speak: 'A greeting card has a bright heart!',
        svg: sceneBox('#FFF1F2', `
          <rect x="44" y="18" width="92" height="84" rx="10" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="4"/>
          <path d="M90 84 C64 66 56 50 59 38 C62 28 75 26 84 34 L90 40 L96 34 C105 26 118 28 121 38 C124 50 116 66 90 84 Z" fill="#FF4D6D" class="shape-highlight"/>
        `)
      },
      {
        title: 'Strawberry',
        speak: 'A sweet strawberry looks like a heart!',
        svg: sceneBox('#ECFDF5', `
          <path d="M90 98 C64 78 58 54 64 40 C70 30 82 32 90 38 C98 32 110 30 116 40 C122 54 116 78 90 98 Z" fill="#EF4444" class="shape-highlight"/>
          <polygon points="78,34 90,22 102,34" fill="#22C55E"/>
        `)
      }
    ]
  },
  {
    id: 'rectangle', name: 'Rectangle', color: '#2ECC71',
    realWorld: 'Door & School Bus',
    speak: 'Rectangle! Two long sides and two short sides!',
    svg: '<rect x="10" y="28" width="100" height="64" rx="10" fill="#2ECC71" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'Front Door',
        speak: 'A tall front door is a rectangle!',
        svg: sceneBox('#FEF9C3', `
          <rect x="64" y="18" width="52" height="90" rx="4" fill="#2ECC71" stroke="#15803D" stroke-width="4" class="shape-highlight"/>
          <circle cx="106" cy="64" r="5" fill="#FFD93D"/>
        `)
      },
      {
        title: 'Phone / Tablet',
        speak: 'Your tablet screen is a rectangle!',
        svg: sceneBox('#E0E7FF', `
          <rect x="34" y="22" width="112" height="76" rx="10" fill="#1E293B"/>
          <rect x="42" y="30" width="96" height="60" rx="6" fill="#38BDF8" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'oval', name: 'Oval', color: '#7C5CFC',
    realWorld: 'Egg & Balloon',
    speak: 'Oval! Stretched round like an egg!',
    svg: '<ellipse cx="60" cy="60" rx="48" ry="34" fill="#7C5CFC" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'Bird Egg',
        speak: 'An egg in a nest is an oval!',
        svg: sceneBox('#FEF3C7', `
          <ellipse cx="90" cy="86" rx="54" ry="18" fill="#92400E"/>
          <ellipse cx="90" cy="60" rx="28" ry="36" fill="#FFFFFF" stroke="#7C5CFC" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Party Balloon',
        speak: 'A floating balloon is an oval!',
        svg: sceneBox('#E0F2FE', `
          <line x1="90" y1="84" x2="90" y2="112" stroke="#64748B" stroke-width="3"/>
          <ellipse cx="90" cy="48" rx="26" ry="34" fill="#EC4899" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'diamond', name: 'Diamond', color: '#14B8A6',
    realWorld: 'Kite & Traffic Sign',
    speak: 'Diamond! Sparkly like a flying kite!',
    svg: '<polygon points="60,10 104,60 60,110 16,60" fill="#14B8A6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Flying Kite',
        speak: 'A kite in the sky is a diamond!',
        svg: sceneBox('#BAE6FD', `
          <path d="M90 88 Q74 104 94 114" fill="none" stroke="#EF4444" stroke-width="3"/>
          <polygon points="90,18 122,52 90,88 58,52" fill="#14B8A6" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Shiny Gem',
        speak: 'A sparkling jewel is a diamond!',
        svg: sceneBox('#F3E8FF', `
          <polygon points="90,16 128,60 90,104 52,60" fill="#38BDF8" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'pentagon', name: 'Pentagon', color: '#F97316',
    realWorld: 'House & Soccer Patch',
    speak: 'Pentagon! Five sides like a cozy house!',
    svg: '<polygon points="60,12 108,46 90,104 30,104 12,46" fill="#F97316" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Cozy House',
        speak: 'The whole front of a house makes a pentagon!',
        svg: sceneBox('#DCFCE7', `
          <polygon points="90,18 134,54 120,104 60,104 46,54" fill="#F97316" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <rect x="80" y="74" width="20" height="30" fill="#FFF"/>
        `)
      },
      {
        title: 'Soccer Ball Patch',
        speak: 'A soccer ball has pentagon patches!',
        svg: sceneBox('#E0F2FE', `
          <circle cx="90" cy="60" r="42" fill="#FFF" stroke="#1E293B" stroke-width="4"/>
          <polygon points="90,38 110,52 102,76 78,76 70,52" fill="#1E293B" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'hexagon', name: 'Hexagon', color: '#EAB308',
    realWorld: 'Bee Honeycomb',
    speak: 'Hexagon! Six sides like a bee honeycomb!',
    svg: '<polygon points="60,12 104,36 104,84 60,108 16,84 16,36" fill="#EAB308" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Bee Honeycomb',
        speak: 'Bees build hexagon honeycombs!',
        svg: sceneBox('#FEF9C3', `
          <polygon points="90,22 122,40 122,76 90,94 58,76 58,40" fill="#F59E0B" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <text x="136" y="42" font-size="24">🐝</text>
        `)
      },
      {
        title: 'Metal Nut',
        speak: 'A tool nut has six hexagon sides!',
        svg: sceneBox('#F1F5F9', `
          <polygon points="90,22 124,41 124,79 90,98 56,79 56,41" fill="#64748B" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <circle cx="90" cy="60" r="14" fill="#F1F5F9"/>
        `)
      }
    ]
  },
  {
    id: 'octagon', name: 'Octagon', color: '#EF4444',
    realWorld: 'Stop Sign',
    speak: 'Octagon! Eight sides like a red Stop sign!',
    svg: '<polygon points="42,14 78,14 106,42 106,78 78,106 42,106 14,78 14,42" fill="#EF4444" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Red Stop Sign',
        speak: 'A street Stop sign is an octagon!',
        svg: sceneBox('#E0F4FF', `
          <rect x="86" y="76" width="8" height="44" fill="#64748B"/>
          <polygon points="74,20 106,20 126,40 126,72 106,92 74,92 54,72 54,40" fill="#EF4444" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <text x="90" y="63" text-anchor="middle" fill="#FFF" font-family="Fredoka" font-weight="700" font-size="18">STOP</text>
        `)
      },
      {
        title: 'Umbrella Top',
        speak: 'An open umbrella looks like an octagon!',
        svg: sceneBox('#ECFEFF', `
          <polygon points="74,22 106,22 126,42 126,74 106,94 74,94 54,74 54,42" fill="#8B5CF6" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <circle cx="90" cy="58" r="5" fill="#FFF"/>
        `)
      }
    ]
  },
  {
    id: 'crescent', name: 'Crescent', color: '#F59E0B',
    realWorld: 'Moon & Croissant',
    speak: 'Crescent! Curved like the moon!',
    svg: '<path d="M78 18 A44 44 0 1 0 78 102 A34 34 0 1 1 78 18 Z" fill="#F59E0B" stroke="#FFF" stroke-width="4"/>',
    scenes: [
      {
        title: 'Crescent Moon',
        speak: 'The moon in the night sky is a crescent!',
        svg: sceneBox('#1E1B4B', `
          <path d="M104 24 A36 36 0 1 0 104 94 A28 28 0 1 1 104 24 Z" fill="#FDE047" class="shape-highlight"/>
          <circle cx="46" cy="36" r="3" fill="#FFF"/>
          <circle cx="144" cy="48" r="3" fill="#FFF"/>
        `)
      },
      {
        title: 'Banana Slice',
        speak: 'A yellow banana curves like a crescent!',
        svg: sceneBox('#FEF9C3', `
          <path d="M114 26 A42 42 0 1 0 114 96 A34 34 0 1 1 114 26 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'semicircle', name: 'Semicircle', color: '#EC4899',
    realWorld: 'Watermelon & Rainbow',
    speak: 'Semicircle! Half of a circle!',
    svg: '<path d="M14 78 A46 46 0 0 1 106 78 Z" fill="#EC4899" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Watermelon Slice',
        speak: 'A watermelon slice is a semicircle!',
        svg: sceneBox('#DCFCE7', `
          <path d="M36 82 A54 54 0 0 0 144 82 Z" fill="#22C55E"/>
          <path d="M44 82 A46 46 0 0 0 136 82 Z" fill="#EF4444" class="shape-highlight"/>
          <circle cx="74" cy="96" r="3" fill="#1E293B"/>
          <circle cx="90" cy="102" r="3" fill="#1E293B"/>
          <circle cx="106" cy="96" r="3" fill="#1E293B"/>
        `)
      },
      {
        title: 'Rainbow Arch',
        speak: 'A rainbow curves like a semicircle!',
        svg: sceneBox('#E0F2FE', `
          <path d="M34 94 A56 56 0 0 1 146 94" fill="none" stroke="#EF4444" stroke-width="10" class="shape-highlight"/>
          <path d="M44 94 A46 46 0 0 1 136 94" fill="none" stroke="#FFD93D" stroke-width="10"/>
          <path d="M54 94 A36 36 0 0 1 126 94" fill="none" stroke="#38BDF8" stroke-width="10"/>
        `)
      }
    ]
  },
  {
    id: 'cross', name: 'Cross', color: '#EF4444',
    realWorld: 'First Aid & Plus Sign',
    speak: 'Cross! Like a helpful First Aid kit!',
    svg: '<path d="M44 14 H76 V44 H106 V76 H76 V106 H44 V76 H14 V44 H44 Z" fill="#EF4444" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'First Aid Box',
        speak: 'A doctor First Aid box has a red cross!',
        svg: sceneBox('#FEF2F2', `
          <rect x="44" y="24" width="92" height="72" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
          <path d="M80 36 H100 V50 H114 V70 H100 V84 H80 V70 H66 V50 H80 Z" fill="#EF4444" class="shape-highlight"/>
        `)
      },
      {
        title: 'Ambulance',
        speak: 'An ambulance has a bright cross!',
        svg: sceneBox('#E0F4FF', `
          <rect x="34" y="34" width="112" height="54" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
          <path d="M74 42 H88 V52 H98 V66 H88 V76 H74 V66 H64 V52 H74 Z" fill="#EF4444" class="shape-highlight"/>
          <circle cx="58" cy="90" r="10" fill="#1E293B"/>
          <circle cx="122" cy="90" r="10" fill="#1E293B"/>
        `)
      }
    ]
  },
  {
    id: 'arrow', name: 'Arrow', color: '#3B82F6',
    realWorld: 'Road Sign & Compass',
    speak: 'Arrow! Points the way to go!',
    svg: '<polygon points="14,44 66,44 66,22 108,60 66,98 66,76 14,76" fill="#3B82F6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Direction Sign',
        speak: 'A road sign uses an arrow to show the way!',
        svg: sceneBox('#DCFCE7', `
          <rect x="86" y="70" width="8" height="44" fill="#64748B"/>
          <polygon points="36,36 106,36 106,20 144,48 106,76 106,60 36,60" fill="#3B82F6" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Play Button',
        speak: 'An arrow points forward!',
        svg: sceneBox('#EDE9FE', `
          <circle cx="90" cy="60" r="42" fill="#FFFFFF"/>
          <polygon points="58,48 92,48 92,34 124,60 92,86 92,72 58,72" fill="#7C5CFC" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'trapezoid', name: 'Trapezoid', color: '#8B5CF6',
    realWorld: 'Toy Boat & Lamp Shade',
    speak: 'Trapezoid! Shaped like a little boat!',
    svg: '<polygon points="32,26 88,26 108,94 12,94" fill="#8B5CF6" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Sailboat Hull',
        speak: 'The bottom of a boat is a trapezoid!',
        svg: sceneBox('#BAE6FD', `
          <rect x="0" y="88" width="180" height="32" fill="#0EA5E9"/>
          <polygon points="90,18 90,64 124,64" fill="#FFFFFF"/>
          <polygon points="48,66 132,66 116,92 64,92" fill="#8B5CF6" stroke="#FFF" stroke-width="3" class="shape-highlight"/>
        `)
      },
      {
        title: 'Lamp Shade',
        speak: 'A glowing lamp shade is a trapezoid!',
        svg: sceneBox('#FEF3C7', `
          <rect x="86" y="72" width="8" height="34" fill="#64748B"/>
          <polygon points="66,24 114,24 134,72 46,72" fill="#F59E0B" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'parallelogram', name: 'Parallelogram', color: '#06B6D4',
    realWorld: 'Eraser & Slanted Roof',
    speak: 'Parallelogram! Like a slanted rectangle!',
    svg: '<polygon points="34,26 108,26 86,94 12,94" fill="#06B6D4" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>',
    scenes: [
      {
        title: 'Slanted Eraser',
        speak: 'A slanted school eraser is a parallelogram!',
        svg: sceneBox('#ECFEFF', `
          <polygon points="54,32 138,32 118,88 34,88" fill="#06B6D4" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Fast Flag',
        speak: 'A waving slanted flag is a parallelogram!',
        svg: sceneBox('#F1F5F9', `
          <rect x="42" y="20" width="8" height="86" fill="#64748B"/>
          <polygon points="50,24 134,24 118,64 50,64" fill="#FF6B6B" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'ring', name: 'Ring', color: '#F43F5E',
    realWorld: 'Donut & Swim Ring',
    speak: 'Ring! A circle with a hole in the middle!',
    svg: '<circle cx="60" cy="60" r="38" fill="none" stroke="#F43F5E" stroke-width="22"/>',
    scenes: [
      {
        title: 'Yummy Donut',
        speak: 'A sweet sprinkle donut is a ring!',
        svg: sceneBox('#FFF1F2', `
          <circle cx="90" cy="60" r="30" fill="none" stroke="#F43F5E" stroke-width="24" class="shape-highlight"/>
          <circle cx="72" cy="40" r="3" fill="#FFD93D"/>
          <circle cx="108" cy="44" r="3" fill="#38BDF8"/>
          <circle cx="106" cy="78" r="3" fill="#2ECC71"/>
        `)
      },
      {
        title: 'Swim Ring',
        speak: 'A pool float ring keeps you floating!',
        svg: sceneBox('#BAE6FD', `
          <circle cx="90" cy="60" r="30" fill="none" stroke="#FF9F43" stroke-width="22" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'arch', name: 'Arch', color: '#10B981',
    realWorld: 'Bridge & Tunnel',
    speak: 'Arch! Curved at the top like a tunnel!',
    svg: '<path d="M22 104 V56 A38 38 0 0 1 98 56 V104 H76 V56 A16 16 0 0 0 44 56 V104 Z" fill="#10B981" stroke="#FFF" stroke-width="4"/>',
    scenes: [
      {
        title: 'Train Tunnel',
        speak: 'A train goes through an arch tunnel!',
        svg: sceneBox('#DCFCE7', `
          <path d="M40 104 V56 A50 50 0 0 1 140 56 V104 H116 V56 A26 26 0 0 0 64 56 V104 Z" fill="#10B981" class="shape-highlight"/>
          <rect x="74" y="76" width="32" height="28" rx="4" fill="#1E293B"/>
        `)
      },
      {
        title: 'Garden Gate',
        speak: 'A curved doorway is an arch!',
        svg: sceneBox('#FEF9C3', `
          <path d="M46 104 V56 A44 44 0 0 1 134 56 V104 Z" fill="#10B981" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'spiral', name: 'Spiral', color: '#D946EF',
    realWorld: 'Snail Shell & Lollipop',
    speak: 'Spiral! Swirly round and round!',
    svg: '<path d="M60 60 m-4 0 a4 4 0 1 0 8 0 a8 8 0 1 0 -16 0 a14 14 0 1 0 28 0 a22 22 0 1 0 -44 0 a32 32 0 1 0 64 0" fill="none" stroke="#D946EF" stroke-width="8" stroke-linecap="round"/>',
    scenes: [
      {
        title: 'Swirly Lollipop',
        speak: 'A sweet lollipop has a spiral swirl!',
        svg: sceneBox('#FDF4FF', `
          <rect x="86" y="72" width="8" height="38" fill="#CBD5E1"/>
          <circle cx="90" cy="48" r="32" fill="#F472B6"/>
          <path d="M90 48 m-3 0 a3 3 0 1 0 6 0 a7 7 0 1 0 -14 0 a12 12 0 1 0 24 0 a18 18 0 1 0 -36 0" fill="none" stroke="#FFF" stroke-width="5" stroke-linecap="round" class="shape-highlight"/>
        `)
      },
      {
        title: 'Snail Shell',
        speak: 'A little snail carries a spiral shell!',
        svg: sceneBox('#ECFDF5', `
          <ellipse cx="90" cy="88" rx="42" ry="12" fill="#84CC16"/>
          <circle cx="90" cy="60" r="28" fill="#D97706"/>
          <path d="M90 60 m-3 0 a3 3 0 1 0 6 0 a7 7 0 1 0 -14 0 a12 12 0 1 0 24 0" fill="none" stroke="#FEF3C7" stroke-width="4" stroke-linecap="round" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'cloud', name: 'Cloud', color: '#38BDF8',
    realWorld: 'Sky Cloud & Cotton',
    speak: 'Cloud! Soft and fluffy in the sky!',
    svg: '<path d="M30 88 H90 A20 20 0 0 0 92 48 A26 26 0 0 0 42 40 A22 22 0 0 0 30 88 Z" fill="#38BDF8" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'Fluffy Sky Cloud',
        speak: 'Clouds float high in the blue sky!',
        svg: sceneBox('#BAE6FD', `
          <path d="M48 84 H132 A18 18 0 0 0 134 48 A24 24 0 0 0 84 40 A20 20 0 0 0 48 84 Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Rain Cloud',
        speak: 'Raindrops fall from a cloud!',
        svg: sceneBox('#E0F2FE', `
          <path d="M48 72 H132 A18 18 0 0 0 134 36 A24 24 0 0 0 84 28 A20 20 0 0 0 48 72 Z" fill="#94A3B8" class="shape-highlight"/>
          <circle cx="70" cy="92" r="4" fill="#3B82F6"/>
          <circle cx="90" cy="98" r="4" fill="#3B82F6"/>
          <circle cx="110" cy="92" r="4" fill="#3B82F6"/>
        `)
      }
    ]
  },
  {
    id: 'teardrop', name: 'Teardrop', color: '#0EA5E9',
    realWorld: 'Raindrop & Water',
    speak: 'Teardrop! Shaped like a drop of water!',
    svg: '<path d="M60 14 C86 48 96 66 96 80 A36 36 0 1 1 24 80 C24 66 34 48 60 14 Z" fill="#0EA5E9" stroke="#FFF" stroke-width="5"/>',
    scenes: [
      {
        title: 'Raindrop',
        speak: 'A falling drop of rain is a teardrop!',
        svg: sceneBox('#E0F2FE', `
          <path d="M90 20 C112 50 120 64 120 76 A30 30 0 1 1 60 76 C60 64 68 50 90 20 Z" fill="#0EA5E9" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      },
      {
        title: 'Green Leaf',
        speak: 'A leaf on a tree has a teardrop shape!',
        svg: sceneBox('#ECFDF5', `
          <path d="M90 20 C112 50 120 64 120 76 A30 30 0 1 1 60 76 C60 64 68 50 90 20 Z" fill="#22C55E" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'cube', name: 'Cube', color: '#6366F1',
    realWorld: 'Dice & Toy Block',
    speak: 'Cube! A 3D box with square sides like a dice!',
    svg: '<polygon points="60,16 102,38 60,60 18,38" fill="#818CF8" stroke="#FFF" stroke-width="3"/><polygon points="18,38 60,60 60,104 18,82" fill="#6366F1" stroke="#FFF" stroke-width="3"/><polygon points="102,38 102,82 60,104 60,60" fill="#4F46E5" stroke="#FFF" stroke-width="3"/>',
    scenes: [
      {
        title: 'Game Dice',
        speak: 'A board game dice is a cube!',
        svg: sceneBox('#EEF2FF', `
          <g class="shape-highlight">
            <polygon points="90,18 128,38 90,58 52,38" fill="#FFFFFF" stroke="#6366F1" stroke-width="3"/>
            <polygon points="52,38 90,58 90,100 52,80" fill="#E0E7FF" stroke="#6366F1" stroke-width="3"/>
            <polygon points="128,38 128,80 90,100 90,58" fill="#C7D2FE" stroke="#6366F1" stroke-width="3"/>
            <circle cx="90" cy="38" r="4" fill="#EF4444"/>
          </g>
        `)
      },
      {
        title: 'Ice Cube',
        speak: 'A cold ice cube is shaped like a cube!',
        svg: sceneBox('#ECFEFF', `
          <g class="shape-highlight">
            <polygon points="90,20 126,38 90,56 54,38" fill="#BAE6FD" stroke="#FFF" stroke-width="3"/>
            <polygon points="54,38 90,56 90,96 54,78" fill="#7DD3FC" stroke="#FFF" stroke-width="3"/>
            <polygon points="126,38 126,78 90,96 90,56" fill="#38BDF8" stroke="#FFF" stroke-width="3"/>
          </g>
        `)
      }
    ]
  },
  {
    id: 'sphere', name: 'Sphere', color: '#F97316',
    realWorld: 'Basketball & Earth',
    speak: 'Sphere! A 3D round ball you can bounce!',
    svg: '<defs><radialGradient id="sph" cx="35%" cy="35%"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#EA580C"/></radialGradient></defs><circle cx="60" cy="60" r="46" fill="url(#sph)" stroke="#FFF" stroke-width="4"/>',
    scenes: [
      {
        title: 'Bouncing Ball',
        speak: 'A bouncy ball is a 3D sphere!',
        svg: sceneBox('#FFF7ED', `
          <circle cx="90" cy="60" r="36" fill="#F97316" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <path d="M54 60 H126 M90 24 V96" stroke="#7C2D12" stroke-width="3"/>
        `)
      },
      {
        title: 'Planet Earth',
        speak: 'Our planet Earth is a giant sphere!',
        svg: sceneBox('#0F172A', `
          <circle cx="90" cy="60" r="38" fill="#38BDF8" stroke="#FFF" stroke-width="3" class="shape-highlight"/>
          <path d="M72 42 Q88 38 96 52 Q84 68 70 58 Z" fill="#22C55E"/>
          <path d="M102 64 Q114 66 112 80 Q98 84 96 72 Z" fill="#22C55E"/>
        `)
      }
    ]
  },
  {
    id: 'cylinder', name: 'Cylinder', color: '#14B8A6',
    realWorld: 'Toy Drum & Cup',
    speak: 'Cylinder! Round like a drum or cup!',
    svg: '<rect x="26" y="30" width="68" height="62" fill="#14B8A6"/><ellipse cx="60" cy="92" rx="34" ry="12" fill="#0D9488"/><ellipse cx="60" cy="30" rx="34" ry="12" fill="#5EEAD4" stroke="#FFF" stroke-width="3"/>',
    scenes: [
      {
        title: 'Musical Drum',
        speak: 'A boom-boom drum is a cylinder!',
        svg: sceneBox('#F0FDFA', `
          <g class="shape-highlight">
            <rect x="56" y="34" width="68" height="54" fill="#EF4444"/>
            <ellipse cx="90" cy="88" rx="34" ry="12" fill="#DC2626"/>
            <ellipse cx="90" cy="34" rx="34" ry="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
          </g>
        `)
      },
      {
        title: 'Milk Cup',
        speak: 'A cup of milk is a cylinder!',
        svg: sceneBox('#E0F2FE', `
          <g class="shape-highlight">
            <rect x="64" y="30" width="52" height="62" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
            <ellipse cx="90" cy="30" rx="26" ry="9" fill="#E2E8F0"/>
          </g>
        `)
      }
    ]
  },
  {
    id: 'cone', name: 'Cone', color: '#EC4899',
    realWorld: 'Ice Cream & Party Hat',
    speak: 'Cone! Pointy on top or bottom like ice cream!',
    svg: '<polygon points="60,14 96,92 24,92" fill="#EC4899" stroke="#FFF" stroke-width="4" stroke-linejoin="round"/><ellipse cx="60" cy="92" rx="36" ry="10" fill="#DB2777"/>',
    scenes: [
      {
        title: 'Ice Cream Cone',
        speak: 'An ice cream cone holds yummy scoops!',
        svg: sceneBox('#FDF2F8', `
          <circle cx="90" cy="40" r="22" fill="#F472B6"/>
          <polygon points="68,48 112,48 90,104" fill="#F59E0B" stroke="#D97706" stroke-width="3" class="shape-highlight"/>
        `)
      },
      {
        title: 'Party Hat',
        speak: 'A birthday party hat is a cone!',
        svg: sceneBox('#FEF9C3', `
          <circle cx="90" cy="20" r="8" fill="#FFD93D"/>
          <polygon points="90,24 124,94 56,94" fill="#EC4899" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
        `)
      }
    ]
  },
  {
    id: 'pyramid', name: 'Pyramid', color: '#F59E0B',
    realWorld: 'Egypt Pyramid & Tent',
    speak: 'Pyramid! Triangle sides meeting at the top!',
    svg: '<polygon points="60,14 20,92 60,104" fill="#FBBF24" stroke="#FFF" stroke-width="3"/><polygon points="60,14 100,92 60,104" fill="#D97706" stroke="#FFF" stroke-width="3"/>',
    scenes: [
      {
        title: 'Desert Pyramid',
        speak: 'Ancient pyramids stand tall in the sand!',
        svg: sceneBox('#FEF3C7', `
          <rect x="0" y="90" width="180" height="30" fill="#FDE68A"/>
          <g class="shape-highlight">
            <polygon points="90,20 46,92 90,102" fill="#FBBF24" stroke="#FFF" stroke-width="3"/>
            <polygon points="90,20 134,92 90,102" fill="#D97706" stroke="#FFF" stroke-width="3"/>
          </g>
        `)
      },
      {
        title: 'Camping Tent',
        speak: 'A camping tent looks like a pyramid!',
        svg: sceneBox('#DCFCE7', `
          <polygon points="90,22 44,96 136,96" fill="#22C55E" stroke="#FFF" stroke-width="4" class="shape-highlight"/>
          <polygon points="90,56 76,96 104,96" fill="#1E293B"/>
        `)
      }
    ]
  },
  {
    id: 'clover', name: 'Clover', color: '#22C55E',
    realWorld: 'Lucky Clover & Flower',
    speak: 'Clover! Four lucky green leaves!',
    svg: '<circle cx="44" cy="44" r="22" fill="#22C55E"/><circle cx="76" cy="44" r="22" fill="#22C55E"/><circle cx="44" cy="76" r="22" fill="#22C55E"/><circle cx="76" cy="76" r="22" fill="#22C55E"/>',
    scenes: [
      {
        title: 'Lucky Clover',
        speak: 'A four-leaf clover grows in the grass!',
        svg: sceneBox('#ECFDF5', `
          <path d="M90 74 Q92 98 104 108" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
          <g class="shape-highlight">
            <circle cx="76" cy="44" r="18" fill="#22C55E"/>
            <circle cx="104" cy="44" r="18" fill="#22C55E"/>
            <circle cx="76" cy="72" r="18" fill="#22C55E"/>
            <circle cx="104" cy="72" r="18" fill="#22C55E"/>
          </g>
        `)
      },
      {
        title: 'Spring Flower',
        speak: 'Flower petals bloom like a clover!',
        svg: sceneBox('#FFF1F2', `
          <g class="shape-highlight">
            <circle cx="76" cy="46" r="18" fill="#FF7EB6"/>
            <circle cx="104" cy="46" r="18" fill="#FF7EB6"/>
            <circle cx="76" cy="74" r="18" fill="#FF7EB6"/>
            <circle cx="104" cy="74" r="18" fill="#FF7EB6"/>
          </g>
          <circle cx="90" cy="60" r="12" fill="#FFD93D"/>
        `)
      }
    ]
  }
];
