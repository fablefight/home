const fighters = [
  {
    "id": 0,
    "name": "Knight",
    "role": "guardian",
    "hp": "230",
    "cost": "3",
    "skill": "Living Shield",
    "description": "Allies behind the knight within 4 units take 25% less direct damage.",
    "counter": "Resists physical hits. Vulnerable to magic and poison."
  },
  {
    "id": 1,
    "name": "Elven Archer",
    "role": "archer",
    "hp": "65",
    "cost": "3",
    "skill": "Aimed Shot",
    "description": "Range 10. With cover at distance 3 or more, damage +25%. Below 3, damage −45%.",
    "counter": "Steps back between shots. Fast raiders close the gap."
  },
  {
    "id": 2,
    "name": "Zombie",
    "role": "guardian",
    "hp": "210",
    "cost": "3",
    "skill": "Relentless",
    "description": "Regains 2% health per second. Bites cut healing received by 35% for 3 seconds.",
    "counter": "Outlasts light hits. Focused fire overwhelms regeneration."
  },
  {
    "id": 3,
    "name": "Dryad",
    "role": "healer",
    "hp": "82",
    "cost": "4",
    "skill": "Living Bark",
    "description": "Heals one ally, then restores 3% health per second for 3 seconds.",
    "counter": "Sustains a lone defender. Limited against area damage."
  },
  {
    "id": 4,
    "name": "Wolf",
    "role": "rogue",
    "hp": "80",
    "cost": "2",
    "skill": "Interception",
    "description": "Hunts enemies threatening allied shooters or healers and deals 30% extra damage to them.",
    "counter": "Reaches allies quickly. Roots stop the pursuit."
  },
  {
    "id": 5,
    "name": "Griffin",
    "role": "lancer",
    "hp": "270",
    "cost": "4",
    "skill": "Dive",
    "description": "Once per summon, after moving 5 units, dives for 90% extra damage and stuns for 0.6 seconds. Two nearby foes take half the hit. Gains a 6-second shield worth 50% of max health.",
    "counter": "Prefers flying targets and deals 60% more damage to them. After a dive, the target resists further dive effects for 5 seconds."
  },
  {
    "id": 6,
    "name": "Vampire",
    "role": "rogue",
    "hp": "105",
    "cost": "4",
    "skill": "Blood Feast",
    "description": "Heals for 40% of direct damage dealt. A kill restores another 12% health.",
    "counter": "Armor reduces both damage and recovery."
  },
  {
    "id": 7,
    "name": "Skeleton",
    "role": "lancer",
    "hp": "66",
    "cost": "2",
    "skill": "Reassembly",
    "description": "Revives once with 30% health. Spear deals 30% more damage to fast enemies.",
    "counter": "Delays a charge even after falling."
  },
  {
    "id": 8,
    "name": "Orc",
    "role": "guardian",
    "hp": "195",
    "cost": "4",
    "skill": "Rage",
    "description": "Below half health, damage rises 45%. A second foe takes 45% of the strike.",
    "counter": "Threatens close pairs. Exposed to ranged fire."
  },
  {
    "id": 9,
    "name": "Golem",
    "role": "giant",
    "hp": "360",
    "cost": "5",
    "skill": "Stone Shell",
    "description": "Takes 50% less physical damage and resists movement slows.",
    "counter": "Magic bypasses the shell."
  },
  {
    "id": 10,
    "name": "Dwarf",
    "role": "guardian",
    "hp": "185",
    "cost": "3",
    "skill": "Shield and Hammer",
    "description": "Takes 55% less arrow damage. Hits weaken armor for 4 seconds.",
    "counter": "Opens a gap for allied attacks."
  },
  {
    "id": 11,
    "name": "Goblin",
    "role": "bomber",
    "hp": "65",
    "cost": "3",
    "skill": "Last Bomb",
    "description": "Bombs bypass armor and hit up to 3 nearby foes. Death blast deals 80% attack damage.",
    "counter": "Most effective against tight formations."
  },
  {
    "id": 12,
    "name": "Troll",
    "role": "giant",
    "hp": "290",
    "cost": "5",
    "skill": "Respite",
    "description": "After 3 seconds without taking damage, regains 6% health per second.",
    "counter": "Poison and burning delay recovery."
  },
  {
    "id": 13,
    "name": "Minotaur",
    "role": "giant",
    "hp": "250",
    "cost": "5",
    "skill": "Ram",
    "description": "After moving 5 units, deals double damage, knocks back and stuns for 0.7 seconds.",
    "counter": "Needs room for another charge."
  },
  {
    "id": 14,
    "name": "Centaur",
    "role": "lancer",
    "hp": "170",
    "cost": "4",
    "skill": "Cavalry Lance",
    "description": "After moving 5 units, damage +65%. The spear hits a second foe for 55%.",
    "counter": "Strong against aligned foes. Slows delay the charge."
  },
  {
    "id": 15,
    "name": "Unicorn",
    "role": "healer",
    "hp": "155",
    "cost": "4",
    "skill": "Cleanse",
    "description": "Healing clears poison, burns, slows and healing penalties from one ally.",
    "counter": "Roots and stuns remain."
  },
  {
    "id": 16,
    "name": "Pegasus",
    "role": "lancer",
    "hp": "155",
    "cost": "4",
    "skill": "Winged Guard",
    "description": "Every third hit shields the most wounded nearby ally for 28 damage over 4 seconds.",
    "counter": "Requires sustained attacks."
  },
  {
    "id": 17,
    "name": "Dragon",
    "role": "mage",
    "hp": "280",
    "cost": "6",
    "skill": "Fire Breath",
    "description": "Burns the target and up to 3 foes behind it for 3 seconds.",
    "counter": "Another dragon within 7 reduces direct damage by 30% and further weakens burns and splash."
  },
  {
    "id": 18,
    "name": "Phoenix",
    "role": "mage",
    "hp": "135",
    "cost": "5",
    "skill": "Rebirth",
    "description": "Revives once with 40% health. Nearby allies of other kinds recover 18% health.",
    "counter": "Other phoenixes receive no healing."
  },
  {
    "id": 19,
    "name": "Hydra",
    "role": "giant",
    "hp": "340",
    "cost": "6",
    "skill": "Three Heads",
    "description": "Hits up to two extra foes at 65% power. Each restores 3% health.",
    "counter": "No extra healing in duels."
  },
  {
    "id": 20,
    "name": "Wyvern",
    "role": "rogue",
    "hp": "165",
    "cost": "4",
    "skill": "Venom Dive",
    "description": "Hunts shooters and healers. Its bite poisons the target for 4 seconds. Poison ignores armor.",
    "counter": "Cleansing ends the poison early."
  },
  {
    "id": 21,
    "name": "Basilisk",
    "role": "frost",
    "hp": "170",
    "cost": "4",
    "skill": "Stone Gaze",
    "description": "Hits slow movement. Every third hit roots for 1.3 seconds.",
    "counter": "A second gaze on the same target within 0.75 seconds deals half damage without slowing or rooting it."
  },
  {
    "id": 22,
    "name": "Manticore",
    "role": "archer",
    "hp": "175",
    "cost": "5",
    "skill": "Sky Hunt",
    "description": "Poisons for 4 seconds. Deals 35% more damage to fliers.",
    "counter": "Without cover, deals 25% less damage to ground targets."
  },
  {
    "id": 23,
    "name": "Chimera",
    "role": "giant",
    "hp": "270",
    "cost": "6",
    "skill": "Three Jaws",
    "description": "Cycles through a sweep, venomous bite and a 0.65-second stun.",
    "counter": "The sweep can hit three foes."
  },
  {
    "id": 24,
    "name": "Gargoyle",
    "role": "guardian",
    "hp": "220",
    "cost": "4",
    "skill": "Stone Stance",
    "description": "Physical damage taken drops by 15% while moving and 45% after 1 second standing still.",
    "counter": "Magic bypasses both defenses."
  },
  {
    "id": 25,
    "name": "Harpy",
    "role": "rogue",
    "hp": "100",
    "cost": "3",
    "skill": "Rear Raid",
    "description": "Prioritizes nearby shooters and healers over distant guards.",
    "counter": "Vulnerable to aerial hunters."
  },
  {
    "id": 26,
    "name": "Fairy",
    "role": "healer",
    "hp": "58",
    "cost": "3",
    "skill": "Twin Lights",
    "description": "Heals one ally at full power and a second at 55%.",
    "counter": "Both allies must be within reach."
  },
  {
    "id": 27,
    "name": "Angel",
    "role": "healer",
    "hp": "165",
    "cost": "5",
    "skill": "Rescue Shield",
    "description": "Below 35% health, allies receive 40% more healing from the angel and a 45-point shield for 5 seconds.",
    "counter": "Shield cooldown is 7 seconds."
  },
  {
    "id": 28,
    "name": "Demon",
    "role": "mage",
    "hp": "190",
    "cost": "5",
    "skill": "Sacrificial Flame",
    "description": "Spends 2% max health per strike for 35% more direct damage and 3 seconds of burning.",
    "counter": "Long fights drain health even without enemy hits."
  },
  {
    "id": 29,
    "name": "Imp",
    "role": "rogue",
    "hp": "70",
    "cost": "2",
    "skill": "Crystal Breaker",
    "description": "Deals 85% extra damage to crystals. Hits reduce enemy damage by 15% for 2 seconds.",
    "counter": "Best with a clear path to the crystal."
  },
  {
    "id": 30,
    "name": "Ghost",
    "role": "frost",
    "hp": "105",
    "cost": "3",
    "skill": "Incorporeal",
    "description": "Physical damage taken −45%, magic damage taken +30%. Hits slow enemies.",
    "counter": "Resists arrows but fears spells."
  },
  {
    "id": 31,
    "name": "Banshee",
    "role": "bard",
    "hp": "110",
    "cost": "4",
    "skill": "Wail",
    "description": "Enemies within 4 deal 15% less damage. Hits halve healing received for 4 seconds.",
    "counter": "A second wail on the same target within 0.75 seconds deals half damage without extending the healing penalty."
  },
  {
    "id": 32,
    "name": "Lich",
    "role": "mage",
    "hp": "120",
    "cost": "5",
    "skill": "Soul Harvest",
    "description": "A nearby ally’s death restores 15% health. Slowed or rooted targets take 35% extra damage.",
    "counter": "Benefits from frost and roots."
  },
  {
    "id": 33,
    "name": "Mummy",
    "role": "guardian",
    "hp": "215",
    "cost": "3",
    "skill": "Cursed Wraps",
    "description": "Hits reduce healing by 75% for 4 seconds. Poison and burns deal half damage to the mummy.",
    "counter": "Counters sustained healing."
  },
  {
    "id": 34,
    "name": "Werewolf",
    "role": "rogue",
    "hp": "185",
    "cost": "4",
    "skill": "Scent of Blood",
    "description": "Hunts wounded enemies. Against targets below half health, deals 35% more damage and heals for 25% of damage dealt.",
    "counter": "Finishes off wounded foes after a volley. Skeleton spears are especially dangerous to him."
  },
  {
    "id": 35,
    "name": "Yeti",
    "role": "giant",
    "hp": "310",
    "cost": "5",
    "skill": "Frost Stomp",
    "description": "Every third hit slows the target and nearby foes and cuts attack speed by 25% for 3 seconds.",
    "counter": "Tight groups are slowed together."
  },
  {
    "id": 36,
    "name": "Treant",
    "role": "giant",
    "hp": "370",
    "cost": "5",
    "skill": "Living Roots",
    "description": "Roots for 1.5 seconds every 5 seconds. While stationary, restores 1.5% health per second to a nearby wounded ally.",
    "counter": "Healing stops during pursuit."
  },
  {
    "id": 37,
    "name": "Myconid",
    "role": "healer",
    "hp": "125",
    "cost": "3",
    "skill": "Spore Cloud",
    "description": "Heals allies. On death, restores 15% health to nearby allies and poisons nearby foes for 3 seconds.",
    "counter": "The cloud reaches both sides within 3.5 units."
  },
  {
    "id": 38,
    "name": "Slime",
    "role": "guardian",
    "hp": "190",
    "cost": "2",
    "skill": "Sticky Coat",
    "description": "Hits slow enemies. Melee attackers are slowed for 2 seconds.",
    "counter": "Ranged attackers avoid the backlash."
  },
  {
    "id": 39,
    "name": "Kraken",
    "role": "mage",
    "hp": "220",
    "cost": "5",
    "skill": "Abyssal Grip",
    "description": "Every third hit pulls the target in and roots it for 0.6 seconds. Nearby foes take 45% damage.",
    "counter": "Breaks the enemy’s spacing."
  },
  {
    "id": 40,
    "name": "Spider",
    "role": "rogue",
    "hp": "90",
    "cost": "3",
    "skill": "Hunting Web",
    "description": "Prefers fast foes. Bites poison. Every 4 seconds, roots for 1.5 seconds.",
    "counter": "Trapped foes can still attack."
  },
  {
    "id": 41,
    "name": "Scorpion",
    "role": "guardian",
    "hp": "180",
    "cost": "3",
    "skill": "Corrosive Venom",
    "description": "Ignores armor and deals 1.5% of max health per second, capped at 8.",
    "counter": "Dangerous to armored giants."
  },
  {
    "id": 42,
    "name": "Scarab",
    "role": "guardian",
    "hp": "240",
    "cost": "4",
    "skill": "Protective Shell",
    "description": "Starts with a 35-point shield. On death, grants nearby allies 24 shield points for 5 seconds.",
    "counter": "Protects allies within 3.5 units."
  },
  {
    "id": 43,
    "name": "Lizardfolk",
    "role": "lancer",
    "hp": "140",
    "cost": "3",
    "skill": "Armor Hunter",
    "description": "Deals 35% extra damage to armored foes. Hits weaken armor for 4 seconds.",
    "counter": "Allied archers benefit from the breach."
  },
  {
    "id": 44,
    "name": "Triton",
    "role": "lancer",
    "hp": "145",
    "cost": "3",
    "skill": "Countercurrent",
    "description": "Hits slow. Every 4 seconds, knocks a fast foe back and resets its charge.",
    "counter": "Keeps raiders away from support."
  },
  {
    "id": 45,
    "name": "Naga",
    "role": "archer",
    "hp": "175",
    "cost": "4",
    "skill": "Prey Mark",
    "description": "Poison lasts 3 seconds. Mark boosts direct hits from other kinds by 15% for 4 seconds. Hits do not extend either effect.",
    "counter": "Another allied naga within 7 reduces strike power by 26%."
  },
  {
    "id": 46,
    "name": "Ifrit",
    "role": "bomber",
    "hp": "155",
    "cost": "5",
    "skill": "Wildfire",
    "description": "Ignites the target and up to three nearby foes for 4 seconds.",
    "counter": "Burning interrupts troll recovery."
  },
  {
    "id": 47,
    "name": "Undine",
    "role": "healer",
    "hp": "170",
    "cost": "4",
    "skill": "Healing Wave",
    "description": "Healing jumps to two more allies at 65% and 40% power and clears slows.",
    "counter": "Best when several allies are injured together."
  },
  {
    "id": 48,
    "name": "Sylph",
    "role": "bard",
    "hp": "110",
    "cost": "3",
    "skill": "Tailwind",
    "description": "Allies within 4.5 move and attack 18% faster.",
    "counter": "Multiple tailwinds do not stack."
  },
  {
    "id": 49,
    "name": "Earth Titan",
    "role": "giant",
    "hp": "410",
    "cost": "6",
    "skill": "Bulwark",
    "description": "Takes 40% less direct damage. Nearby ground allies take 18% less.",
    "counter": "Every third hit weakens armor for 4 seconds."
  }
];
