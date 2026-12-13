// Science Dataset for Ages 2-5: Space (3D Planets & Rockets), Plants, Animals (66+ Babies), Vehicles

export const PLANETS_DATA = [
  {
    name: 'Sun', emoji: '☀️', color: '#F59E0B', radius: 26, orbit: 0, speed: 0,
    speak: 'The Sun! A giant glowing star that keeps Earth warm!',
    madeOf: 'Super hot glowing hydrogen and helium gases (plasma).',
    howMade: 'Born 4.6 billion years ago when a giant cloud of space gas and dust collapsed under gravity!',
    funFact: 'About 1 million Earths could fit inside the Sun!'
  },
  {
    name: 'Mercury', emoji: '🪨', color: '#94A3B8', radius: 7, orbit: 48, speed: 0.028,
    speak: 'Mercury! The smallest planet, closest to the Sun!',
    madeOf: 'A huge iron metal core covered by a thin rocky crust with craters.',
    howMade: 'Formed from heavy metal and rock dust close to the young Sun.',
    funFact: 'A year on Mercury is only 88 Earth days!'
  },
  {
    name: 'Venus', emoji: '🟡', color: '#FBBF24', radius: 11, orbit: 72, speed: 0.021,
    speak: 'Venus! The brightest, hottest planet!',
    madeOf: 'Rocky surface with volcanoes, wrapped in thick yellow carbon dioxide clouds.',
    howMade: 'Formed from rocky space pebbles sticking together about 4.5 billion years ago.',
    funFact: 'Venus spins backwards compared to most other planets!'
  },
  {
    name: 'Earth', emoji: '🌍', color: '#3B82F6', radius: 12, orbit: 100, speed: 0.016,
    speak: 'Earth! Our home planet with blue oceans and green land!',
    madeOf: 'An iron-nickel core, hot rocky mantle, rocky crust, 71% liquid water oceans, and breathable air!',
    howMade: 'Formed 4.5 billion years ago from swirling space rocks and ice pulled together by gravity!',
    funFact: 'Earth is the only known planet with liquid water oceans and living plants, animals, and people!'
  },
  {
    name: 'Mars', emoji: '🔴', color: '#EF4444', radius: 9, orbit: 128, speed: 0.013,
    speak: 'Mars! The dusty Red Planet!',
    madeOf: 'Rock and iron-rich red dust (rust!) with giant volcanoes and icy poles.',
    howMade: 'Built from rocky planetesimals colliding in the early solar system.',
    funFact: 'Mars has the tallest volcano in the solar system, Olympus Mons!'
  },
  {
    name: 'Jupiter', emoji: '🟠', color: '#F97316', radius: 22, orbit: 168, speed: 0.009,
    speak: 'Jupiter! The biggest planet in our solar system!',
    madeOf: 'Mostly hydrogen and helium gas with swirling colorful storm clouds.',
    howMade: 'Grew a massive rocky-icy core first, then pulled in huge amounts of gas!',
    funFact: 'Jupiter has a giant storm called the Great Red Spot that is bigger than Earth!'
  },
  {
    name: 'Saturn', emoji: '🪐', color: '#EAB308', radius: 19, orbit: 212, speed: 0.007, hasRings: true,
    speak: 'Saturn! Famous for its beautiful shiny rings!',
    madeOf: 'Hydrogen and helium gas, with rings made of billions of ice and rock chunks!',
    howMade: 'Formed from gas and ice far from the Sun; its rings may be from shattered icy moons.',
    funFact: 'Saturn is so light that it could float in a giant bathtub of water!'
  },
  {
    name: 'Uranus', emoji: '🩵', color: '#22D3EE', radius: 14, orbit: 252, speed: 0.005,
    speak: 'Uranus! An icy blue planet that spins on its side!',
    madeOf: 'Icy water, ammonia, and methane gas (which makes it look icy blue!).',
    howMade: 'Formed from icy materials in the cold outer solar system.',
    funFact: 'Uranus rolls around the Sun sideways like a bowling ball!'
  },
  {
    name: 'Neptune', emoji: '🔵', color: '#6366F1', radius: 14, orbit: 288, speed: 0.004,
    speak: 'Neptune! A windy, deep blue planet far away!',
    madeOf: 'Hot dense water, ammonia, and methane ices under thick blue clouds.',
    howMade: 'Formed from ice and rock in the chilly outer solar system.',
    funFact: 'Neptune has the fastest winds in the solar system!'
  }
];

export const ROCKETS_DATA = [
  {
    name: 'Saturn V',
    emoji: '🚀',
    role: 'Moon Rocket',
    height: '111 meters (as tall as a 36-story building!)',
    fuel: 'RP-1 Kerosene + Liquid Oxygen (Stage 1) & Liquid Hydrogen (Stages 2 & 3)',
    speak: 'Saturn Five! The giant rocket that carried astronauts to the Moon!'
  },
  {
    name: 'Falcon 9',
    emoji: '🛸',
    role: 'Reusable Booster Rocket',
    height: '70 meters',
    fuel: 'Sub-cooled RP-1 Kerosene + Liquid Oxygen',
    speak: 'Falcon Nine! Its first stage lands back on Earth so it can fly again!'
  },
  {
    name: 'Space Shuttle',
    emoji: '✈️',
    role: 'Winged Spaceplane',
    height: '56 meters',
    fuel: 'Liquid Hydrogen + Liquid Oxygen + 2 Solid Rocket Boosters',
    speak: 'Space Shuttle! Launched like a rocket and landed on a runway like an airplane!'
  },
  {
    name: 'Artemis SLS',
    emoji: '🔥',
    role: 'Deep Space Rocket',
    height: '98 meters',
    fuel: 'Liquid Hydrogen + Liquid Oxygen + Twin Solid Boosters',
    speak: 'Artemis SLS! Built to send astronauts back to the Moon and on to Mars!'
  },
  {
    name: 'Soyuz',
    emoji: '🛰️',
    role: 'Space Station Ferry',
    height: '46 meters',
    fuel: 'Kerosene + Liquid Oxygen',
    speak: 'Soyuz! A super reliable rocket that carries astronauts to the Space Station!'
  },
  {
    name: 'Starship',
    emoji: '✨',
    role: 'Mars Super Rocket',
    height: '121 meters (tallest rocket ever!)',
    fuel: 'Liquid Methane + Liquid Oxygen',
    speak: 'Starship! A shiny stainless-steel rocket designed to fly people to Mars!'
  }
];

export const ANIMALS_DATA = [
  { name: 'Lion', emoji: '🦁', sound: 'Roar! King of the jungle!', home: 'Savanna 🌾', baby: 'Cub 🦁', food: 'Meat 🥩' },
  { name: 'Elephant', emoji: '🐘', sound: 'Pawoo! Big floppy ears and a long trunk!', home: 'Jungle 🌴', baby: 'Calf 🐘', food: 'Leaves 🌿' },
  { name: 'Cow', emoji: '🐮', sound: 'Moo, moo! Gives us fresh milk!', home: 'Farm 🚜', baby: 'Calf 🐮', food: 'Grass 🌱' },
  { name: 'Dog', emoji: '🐶', sound: 'Woof, woof! Friendly puppy!', home: 'House 🏠', baby: 'Puppy 🐶', food: 'Bone 🦴' },
  { name: 'Cat', emoji: '🐱', sound: 'Meow, meow! Purrs softly!', home: 'House 🏠', baby: 'Kitten 🐱', food: 'Fish 🐟' },
  { name: 'Duck', emoji: '🦆', sound: 'Quack, quack! Loves to swim!', home: 'Pond 💧', baby: 'Duckling 🐤', food: 'Seeds 🌾' },
  { name: 'Frog', emoji: '🐸', sound: 'Ribbit, ribbit! Hop, hop!', home: 'Pond 💧', baby: 'Tadpole 🐟', food: 'Flies 🪰' },
  { name: 'Monkey', emoji: '🐒', sound: 'Ooh, ooh, aah, aah! Swings on trees!', home: 'Tree 🌳', baby: 'Infant 🐒', food: 'Banana 🍌' },
  { name: 'Rabbit', emoji: '🐰', sound: 'Twitch, twitch! Soft fluffy tail!', home: 'Burrow 🕳️', baby: 'Bunny 🐰', food: 'Carrot 🥕' },
  { name: 'Panda', emoji: '🐼', sound: 'Munch, munch! Loves bamboo!', home: 'Forest 🎋', baby: 'Cub 🐼', food: 'Bamboo 🎋' },
  { name: 'Owl', emoji: '🦉', sound: 'Hoot, hoot! Awake at night!', home: 'Tree Hole 🌳', baby: 'Owlet 🦉', food: 'Bugs 🐛' },
  { name: 'Bee', emoji: '🐝', sound: 'Buzz, buzz! Makes sweet honey!', home: 'Hive 🍯', baby: 'Larva 🐛', food: 'Nectar 🌸' },
  { name: 'Bird', emoji: '🐦', sound: 'Tweet, tweet! Flies in the sky!', home: 'Nest 🪺', baby: 'Chick 🐣', food: 'Worms 🪱' },
  { name: 'Bear', emoji: '🐻', sound: 'Grrr! Sleeps in a cozy cave!', home: 'Cave 🪨', baby: 'Cub 🐻', food: 'Honey 🍯' },
  { name: 'Fish', emoji: '🐠', sound: 'Blub, blub! Swims underwater!', home: 'Ocean 🌊', baby: 'Fry 🐟', food: 'Seaweed 🌿' },
  { name: 'Sheep', emoji: '🐑', sound: 'Baa, baa! Soft fluffy wool!', home: 'Farm 🚜', baby: 'Lamb 🐑', food: 'Grass 🌱' }
];

// 66 Baby Animal Examples (16 original + 50 more!)
export const BABY_ANIMALS_DATA = [
  { name: 'Dog', emoji: '🐶', baby: 'Puppy' },
  { name: 'Cat', emoji: '🐱', baby: 'Kitten' },
  { name: 'Cow', emoji: '🐮', baby: 'Calf' },
  { name: 'Duck', emoji: '🦆', baby: 'Duckling' },
  { name: 'Frog', emoji: '🐸', baby: 'Tadpole' },
  { name: 'Sheep', emoji: '🐑', baby: 'Lamb' },
  { name: 'Lion', emoji: '🦁', baby: 'Cub' },
  { name: 'Bear', emoji: '🐻', baby: 'Cub' },
  { name: 'Owl', emoji: '🦉', baby: 'Owlet' },
  { name: 'Rabbit', emoji: '🐰', baby: 'Bunny' },
  { name: 'Bird', emoji: '🐦', baby: 'Chick' },
  { name: 'Fish', emoji: '🐠', baby: 'Fry' },
  { name: 'Elephant', emoji: '🐘', baby: 'Calf' },
  { name: 'Panda', emoji: '🐼', baby: 'Cub' },
  { name: 'Bee', emoji: '🐝', baby: 'Larva' },
  { name: 'Monkey', emoji: '🐒', baby: 'Infant' },
  // 50+ More Baby Animals
  { name: 'Horse', emoji: '🐴', baby: 'Foal' },
  { name: 'Kangaroo', emoji: '🦘', baby: 'Joey' },
  { name: 'Deer', emoji: '🦌', baby: 'Fawn' },
  { name: 'Goat', emoji: '🐐', baby: 'Kid' },
  { name: 'Pig', emoji: '🐷', baby: 'Piglet' },
  { name: 'Tiger', emoji: '🐯', baby: 'Cub' },
  { name: 'Wolf', emoji: '🐺', baby: 'Pup' },
  { name: 'Whale', emoji: '🐳', baby: 'Calf' },
  { name: 'Dolphin', emoji: '🐬', baby: 'Calf' },
  { name: 'Penguin', emoji: '🐧', baby: 'Chick' },
  { name: 'Eagle', emoji: '🦅', baby: 'Eaglet' },
  { name: 'Swan', emoji: '🦢', baby: 'Cygnet' },
  { name: 'Goose', emoji: '🪿', baby: 'Gosling' },
  { name: 'Butterfly', emoji: '🦋', baby: 'Caterpillar' },
  { name: 'Fox', emoji: '🦊', baby: 'Kit' },
  { name: 'Squirrel', emoji: '🐿️', baby: 'Kit' },
  { name: 'Koala', emoji: '🐨', baby: 'Joey' },
  { name: 'Giraffe', emoji: '🦒', baby: 'Calf' },
  { name: 'Zebra', emoji: '🦓', baby: 'Foal' },
  { name: 'Hippo', emoji: '🦛', baby: 'Calf' },
  { name: 'Rhino', emoji: '🦏', baby: 'Calf' },
  { name: 'Gorilla', emoji: '🦍', baby: 'Infant' },
  { name: 'Turtle', emoji: '🐢', baby: 'Hatchling' },
  { name: 'Crocodile', emoji: '🐊', baby: 'Hatchling' },
  { name: 'Snake', emoji: '🐍', baby: 'Snakelet' },
  { name: 'Shark', emoji: '🦈', baby: 'Pup' },
  { name: 'Seal', emoji: '🦭', baby: 'Pup' },
  { name: 'Otter', emoji: '🦦', baby: 'Pup' },
  { name: 'Bat', emoji: '🦇', baby: 'Pup' },
  { name: 'Hedgehog', emoji: '🦔', baby: 'Hoglet' },
  { name: 'Beaver', emoji: '🦫', baby: 'Kit' },
  { name: 'Camel', emoji: '🐪', baby: 'Calf' },
  { name: 'Llama', emoji: '🦙', baby: 'Cria' },
  { name: 'Turkey', emoji: '🦃', baby: 'Poult' },
  { name: 'Peacock', emoji: '🦚', baby: 'Peachick' },
  { name: 'Chicken', emoji: '🐔', baby: 'Chick' },
  { name: 'Rooster', emoji: '🐓', baby: 'Cockerel' },
  { name: 'Mouse', emoji: '🐭', baby: 'Pinky' },
  { name: 'Hamster', emoji: '🐹', baby: 'Pup' },
  { name: 'Polar Bear', emoji: '🐻‍❄️', baby: 'Cub' },
  { name: 'Leopard', emoji: '🐆', baby: 'Cub' },
  { name: 'Bison', emoji: '🦬', baby: 'Calf' },
  { name: 'Moose', emoji: '🫎', baby: 'Calf' },
  { name: 'Boar', emoji: '🐗', baby: 'Piglet' },
  { name: 'Octopus', emoji: '🐙', baby: 'Larva' },
  { name: 'Crab', emoji: '🦀', baby: 'Zoea' },
  { name: 'Spider', emoji: '🕷️', baby: 'Spiderling' },
  { name: 'Ladybug', emoji: '🐞', baby: 'Larva' },
  { name: 'Skunk', emoji: '🦨', baby: 'Kit' },
  { name: 'Raccoon', emoji: '🦝', baby: 'Kit' }
];

export const VEHICLES_DATA = [
  { name: 'Car', emoji: '🚗', sound: 'Vroom, vroom! Beep, beep!', place: 'Land', helper: 'Driver 🧑' },
  { name: 'Firetruck', emoji: '🚒', sound: 'Nee-naw, nee-naw! Rushing to help!', place: 'Land', helper: 'Firefighter 🧑‍🚒' },
  { name: 'Police Car', emoji: '🚓', sound: 'Wee-oo, wee-oo! Keeping us safe!', place: 'Land', helper: 'Police Officer 👮' },
  { name: 'School Bus', emoji: '🚌', sound: 'Beep, beep! Going to school!', place: 'Land', helper: 'Bus Driver 🧑' },
  { name: 'Train', emoji: '🚂', sound: 'Choo, choo! Riding on the tracks!', place: 'Land', helper: 'Engineer 👷' },
  { name: 'Airplane', emoji: '✈️', sound: 'Whoosh! Flying high above the clouds!', place: 'Sky', helper: 'Pilot 👨‍✈️' },
  { name: 'Helicopter', emoji: '🚁', sound: 'Chop, chop, chop! Spinning blades!', place: 'Sky', helper: 'Pilot 👨‍✈️' },
  { name: 'Rocket', emoji: '🚀', sound: 'Three, two, one, blast off to space!', place: 'Sky', helper: 'Astronaut 👩‍🚀' },
  { name: 'Sailboat', emoji: '⛵', sound: 'Splash! Sailing on the ocean waves!', place: 'Water', helper: 'Sailor 🧑‍✈️' },
  { name: 'Ship', emoji: '🚢', sound: 'Toot, toot! Big ship on the sea!', place: 'Water', helper: 'Captain 👨‍✈️' }
];
