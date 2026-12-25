// The twelve, oldest first. Texts and numbers as in the game (Tools/Roster/roster.json).
window.FIGHTERS = [
 {
  "id": "hoplite",
  "name": "HOPLITE",
  "year": "480 BC",
  "place": "Greece",
  "role": "HEAVY",
  "text": "The repeating catapult and the great round shield. Nothing moves you.",
  "gun": "POLYBOLOS",
  "art": "polybolos",
  "level": 4,
  "stats": [
   7,
   5,
   4,
   9
  ],
  "habit": [
   "UNMOVED",
   "You cannot be staggered or suppressed."
  ],
  "skill": [
   "ASPIS",
   "4 seconds behind the shield: it takes 350 damage from the front. You walk at 70% and cannot fire."
  ],
  "power": [
   "BATTLE CRY",
   "Everyone within 14 m staggers and is seen for 6 seconds. Your squad gains 60 armour."
  ]
 },
 {
  "id": "legionary",
  "name": "LEGIONARY",
  "year": "105",
  "place": "Rome",
  "role": "ASSAULT",
  "text": "Heavy bolts that drop with distance. Never fight alone: the wall is the weapon.",
  "gun": "HAND SCORPIO",
  "art": "scorpio",
  "level": 6,
  "stats": [
   7,
   7,
   6,
   7
  ],
  "habit": [
   "COHORT",
   "Take 15% less damage while a squad mate is within 8 m."
  ],
  "skill": [
   "TESTUDO",
   "Plant a wall of shields, 4.2 m wide, 500 strong, for 8 seconds. Your squad shoots through it."
  ],
  "power": [
   "AQUILA",
   "Plant the eagle for 10 seconds: your squad within 12 m deals 20% more damage and heals."
  ]
 },
 {
  "id": "firelancer",
  "name": "FIRE LANCER",
  "year": "1132",
  "place": "Song China",
  "role": "HEAVY",
  "text": "Fifteen metres of fire. Get close and nobody stays.",
  "gun": "FIRE LANCE",
  "art": "firelance",
  "level": 9,
  "stats": [
   9,
   1,
   5,
   8
  ],
  "habit": [
   "BURNING",
   "Your fire burns on for 3 seconds and stops healing."
  ],
  "skill": [
   "THUNDERCLAP",
   "A deafening bomb: 40 damage within 5 m and a long stagger."
  ],
  "power": [
   "THOUSAND ROCKETS",
   "32 rocket arrows on a circle up to 35 m away in 2.5 seconds."
  ]
 },
 {
  "id": "knight",
  "name": "KNIGHT",
  "year": "1346",
  "place": "France",
  "role": "GUARDIAN",
  "text": "Three barrels and a shield. Break their line, then hold your own.",
  "gun": "HAND GONNE",
  "art": "gonne",
  "level": 1,
  "stats": [
   9,
   2,
   6,
   9
  ],
  "habit": [
   "HOME GUARD",
   "Take 25% less damage within 20 m of your Core."
  ],
  "skill": [
   "SHIELD CHARGE",
   "Run 9 m behind the shield: 60 damage and a stagger to everyone in the way."
  ],
  "power": [
   "OATH",
   "8 seconds: your squad within 12 m takes 35% less damage and cannot be staggered."
  ]
 },
 {
  "id": "arbalester",
  "name": "ARBALESTER",
  "year": "1415",
  "place": "Genoa",
  "role": "MARKSMAN",
  "text": "A silent bolt from behind your own wall. Nobody hears where it came from.",
  "gun": "GENOESE CROSSBOW",
  "art": "crossbow",
  "level": 8,
  "stats": [
   8,
   8,
   6,
   5
  ],
  "habit": [
   "HUNTER'S MARK",
   "Your hits mark the target for the whole squad for 5 seconds."
  ],
  "skill": [
   "PAVISE",
   "Set down the great shield: 700 strong, 20 seconds, two at a time."
  ],
  "power": [
   "ARROW STORM",
   "28 arrows fall on a circle up to 45 m away for 4 seconds. A roof is shelter."
  ]
 },
 {
  "id": "samurai",
  "name": "SAMURAI",
  "year": "1575",
  "place": "Japan",
  "role": "MARKSMAN",
  "text": "One shot, one breath. Miss, and there is still the sword.",
  "gun": "TANEGASHIMA",
  "art": "matchlock",
  "level": 1,
  "stats": [
   9,
   9,
   7,
   3
  ],
  "habit": [
   "ZANSHIN",
   "A kill reloads the matchlock at once."
  ],
  "skill": [
   "SMOKE BOMB",
   "A wall of smoke 10 m wide for 7 seconds. Nobody can aim through it."
  ],
  "power": [
   "WAY OF THE SWORD",
   "8 seconds with the katana: 110 damage a cut, 4 m lunges, 30% less damage from the front."
  ]
 },
 {
  "id": "plaguedoctor",
  "name": "PLAGUE DOCTOR",
  "year": "1656",
  "place": "Venice",
  "role": "GUARDIAN",
  "text": "Keeps the squad on its feet, and the enemy off theirs.",
  "gun": "BLUNDERBUSS",
  "art": "blunderbuss",
  "level": 7,
  "stats": [
   7,
   2,
   6,
   8
  ],
  "habit": [
   "FIELD MEDICINE",
   "Squad mates within 10 m start to heal after 4 seconds instead of 8."
  ],
  "skill": [
   "THERIAC",
   "Breaks into a healing mist for 6 seconds: 16 health a second for your squad."
  ],
  "power": [
   "MIASMA",
   "A black fog 14 m wide for 10 seconds: 18 damage a second, no healing, slow feet."
  ]
 },
 {
  "id": "outlaw",
  "name": "OUTLAW",
  "year": "1881",
  "place": "Arizona",
  "role": "ASSAULT",
  "text": "Twelve rounds, no hurry. Every headshot feeds the rifle.",
  "gun": "LEVER RIFLE 1873",
  "art": "lever",
  "level": 3,
  "stats": [
   8,
   7,
   7,
   5
  ],
  "habit": [
   "DEADEYE",
   "A headshot loads two rounds at once."
  ],
  "skill": [
   "DYNAMITE",
   "Rolls and lies still for 1.8 seconds, then bursts: 95 damage at the centre, 30 at 5.5 m."
  ],
  "power": [
   "HIGH NOON",
   "8 seconds of double fire rate, free ammunition and 10% more speed."
  ]
 },
 {
  "id": "raider",
  "name": "RAIDER",
  "year": "1917",
  "place": "Flanders",
  "role": "GUARDIAN",
  "text": "Clears a trench in six shells. Gas goes first.",
  "gun": "TRENCH GUN M97",
  "art": "trenchgun",
  "level": 2,
  "stats": [
   9,
   2,
   6,
   8
  ],
  "habit": [
   "TRENCH SWEEPER",
   "A kill loads two shells."
  ],
  "skill": [
   "GAS GRENADE",
   "A yellow cloud for 6 seconds: 14 damage a second, and nobody heals in it."
  ],
  "power": [
   "OVER THE TOP",
   "Blow the whistle: 8 seconds of 25% more speed and faster reloads for the squad."
  ]
 },
 {
  "id": "frost",
  "name": "FROST",
  "year": "1940",
  "place": "Finland",
  "role": "MARKSMAN",
  "text": "Lie still in the snow and wait. They never know which tree it was.",
  "gun": "M/39 RIFLE",
  "art": "boltrifle",
  "level": 5,
  "stats": [
   9,
   10,
   7,
   3
  ],
  "habit": [
   "STILLNESS",
   "Lying or crouched and still, you are hard to spot and enemies get no warning of your aim."
  ],
  "skill": [
   "SIGNAL FLARE",
   "Shows every enemy within 45 m to your squad for 5 seconds."
  ],
  "power": [
   "WHITEOUT",
   "A snow squall 28 m wide for 9 seconds. Only your squad sees through it."
  ]
 },
 {
  "id": "operator",
  "name": "OPERATOR",
  "year": "2026",
  "place": "Today",
  "role": "ASSAULT",
  "text": "Modern rifle, modern drills. Keep firing, keep moving, chain one win into the next.",
  "gun": "MK 7 CARBINE",
  "art": "carbine",
  "level": 1,
  "stats": [
   7,
   6,
   7,
   6
  ],
  "habit": [
   "MOMENTUM",
   "A kill or assist refills the magazine and gives 15% more speed for 4 seconds."
  ],
  "skill": [
   "FRAG GRENADE",
   "Bounces, then bursts: 75 damage at the centre, 25 at 4.5 m."
  ],
  "power": [
   "FIRE MISSION",
   "Call artillery up to 45 m away: 11 shells in 4 seconds. A roof is shelter."
  ]
 },
 {
  "id": "vanguard",
  "name": "VANGUARD",
  "year": "2140",
  "place": "The future",
  "role": "HEAVY",
  "text": "Carries the future, and the Core. Brace to tighten every burst.",
  "gun": "RAIL REPEATER",
  "art": "railgun",
  "level": 10,
  "stats": [
   8,
   7,
   3,
   9
  ],
  "habit": [
   "CORE RUNNER",
   "No slowdown while carrying a Core, and 20% less damage on the way."
  ],
  "skill": [
   "REACTIVE PLATING",
   "60 extra armour for 6 seconds."
  ],
  "power": [
   "ORBITAL ROD",
   "One strike from orbit after 2 seconds: 200 damage at the centre, 60 at 9 m. A roof is shelter."
  ]
 }
];
