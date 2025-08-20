import fastify from "fastify";
import cors from "@fastify/cors";

const gearSets = [
  {
    id: 1,
    name: "AlphaBridge",
    setBonus2: "+100% Health Regen Speed",
    setBonus3: "+5% Weapon Damage",
    setBonus4: "Talent: AlphaBridge",
    setBonus5: "+25% Health Regen, +10% Weapon Damage",
    setBonus6: "Talent: Improved AlphaBridge",
  },
  {
    id: 2,
    name: "Banshee's Shadow",
    setBonus2: "+20% Dark Zone Currency",
    setBonus3: "+10% Damage to Targets Out of Cover",
    setBonus4: "Talent: Banshee",
    setBonus5: "+20% Looted DZ Funds, +5% Damage to Targets Out of Cover",
    setBonus6: "Talent: Improved Banshee",
  },
  {
    id: 3,
    name: "D3-FNC",
    setBonus2: "+15% Protection From Elites",
    setBonus3: "+10% Ballistic Shield Damage Resilience",
    setBonus4: "Talent: FrontLine",
    setBonus5:
      "+15% Protection from Elites, +5% Ballistic Shield Damage Resilience",
    setBonus6: "Talent: Improved FrontLine",
  },
  {
    id: 4,
    name: "DeadEYE",
    setBonus2: "+40% Initial Bullet Stability",
    setBonus3: "+20% Marksman Rifle Critical Hit Damage",
    setBonus4: "Talent: DeadEYE",
    setBonus5:
      "+40% Initial Bullet Stability, +20% Marksman Rifle Critical Hit Damage",
    setBonus6: "Talent: Improved DeadEYE",
  },
  {
    id: 5,
    name: "Final Measure",
    setBonus2: "+25% Exotic Damage Resilience",
    setBonus3: "+15% Protection From Elites",
    setBonus4: "Talent: Final Measure",
    setBonus5: "+15% Exotic Damage Resilience, +15% Protection From Elites",
    setBonus6: "Talent: Improved Final Measure",
  },
  {
    id: 6,
    name: "FireCrest",
    setBonus2: "+3 Incendiary Grenades",
    setBonus3: "+30% Flame Turret Damage, +50% Flame Turret Range",
    setBonus4: "Talent: FireCrest",
    setBonus5:
      "+1 Incendiary Grenade, +5% Flame Turret Range, +20% Flame Turret Damage",
    setBonus6: "Talent: Improved FireCrest",
  },
  {
    id: 7,
    name: "Hunter's Faith",
    setBonus2: "+20% Optimal Range",
    setBonus3: "+10% Headshot Damage",
    setBonus4: "Talent: Hunter's Faith",
    setBonus5: "+20% Optimal Range, +10% Headshot Damage",
    setBonus6: "Talent: Hunter's Precision",
  },
  {
    id: 8,
    name: "Lone Star",
    setBonus2: "+100% Ammo Capacity",
    setBonus3: "+8% LMG Damage, +8% Shotgun Damage",
    setBonus4: "Talent: Lone Star",
    setBonus5: "+50% Ammo Capacity, +12% LMG Damage, +12% Shotgun Damage",
    setBonus6: "Talent: Berserker",
  },
  {
    id: 9,
    name: "Path of the Nomad",
    setBonus2: "+15% Health on Kill",
    setBonus3: "Talent: Nomad's Resolve",
    setBonus4: "Talent: Path of the Nomad",
    setBonus5: "+10% Health on kill, Talent: Improved Nomad's Resolve",
    setBonus6: "Talent: Nomad's Luck",
  },
  {
    id: 10,
    name: "Predator's Mark",
    setBonus2: "+10% Reload Speed",
    setBonus3: "+8% Assault Rifle Damage, +8% SMG Damage",
    setBonus4: "Talent: Predator's Mark",
    setBonus5: "+8% Assault Rifle Damage, +8% SMG Damage, +10% Reload Speed",
    setBonus6: "Talent: Improved Predator's Mark",
  },
  {
    id: 11,
    name: "Reclaimer",
    setBonus2: "+30% Support Station Range",
    setBonus3: "+50% Support Station Duration",
    setBonus4: "Talent: Reclaimer",
    setBonus5: "+15% Support Station Range, +25% Support Station Duration",
    setBonus6:
      "+50% Support Station Health, +100% Support Station Healing Speed, Talent: Improved Reclaimer",
  },
  {
    id: 12,
    name: "Sentry's Call",
    setBonus2: "+30% Accuracy",
    setBonus3: "+10% Headshot Damage",
    setBonus4: "Talent: Sentry's Call",
    setBonus5: "+15% Accuracy, +15% Headshot Damage",
    setBonus6: "Talent: Improved Sentry's Call",
  },
  {
    id: 13,
    name: "Striker's Battlegear",
    setBonus2: "+20% Stability",
    setBonus3: "+10% Armor Damage",
    setBonus4: "Talent: Striker's Battlegear",
    setBonus5: "+10% Stability, +5% Armor Damage",
    setBonus6:
      "Talent: Striker's Persistence, Talent: Improved Striker's Battlegear",
  },
  {
    id: 14,
    name: "Tactician's Authority",
    setBonus2: "+15% Skill Haste",
    setBonus3: "+10% Skill Power",
    setBonus4: "Talent: Tactician's Authority",
    setBonus5: "+5% Skill Power, +5% Skill Haste",
    setBonus6: "Talent: Improved Tactician's Authority",
  },
];

const gearSetTalents = [
  {
    id: 1,
    name1: "AlphaBridge",
    talent1:
      "If your Primary and Secondary Weapon is of the same category, they share the free talent. All talent requirements are ignored for all weapon talents.",

    name2: "Improved AlphaBridge",
    talent2:
      "Inactive personal versions of all Signature Skills are rotating every 6 seconds and can be activated by killing enemy agents or Veteran/Elite NPCs. The Signature Skill that is up on rotation when an enemy is killed is activated for 10 seconds when all primary Stats are balanced between each other. These times are shortened depending on the difference in the ranges of your Primary Attributes. You can no longer manually activate Signature Skills or be affected by Ally Signature skills.",
  },
  {
    id: 2,
    name1: "Banshee",
    talent1:
      "While Rogue, all ammo is completely refilled every 30 seconds. Damage taken from non-Rogue players reduced by 10%. \nWhile not Rogue, damage to Rogue players is increased by 10%. This bonus is increased to 20% for 10 minutes after being killed by a Rogue.",

    name2: "Improved Banshee",
    talent2:
      "While Rogue, the time to clear Manhunt status is decreased by 5% for every group member within 15 meters. All Rogue status actions that result in a rank up are doubled. Rewards for clearing Manhunt status are improved. \nWhile not Rogue, damage to Manhunt status agents is increased by 2% for each Manhunt level the agent has, Rewards for killing Manhunt players are improved.",
  },
  {
    id: 3,
    name1: "FrontLine",
    talent1:
      "Allows using an SMG if one is equipped when Ballistic Shield is deployed. Only Master Rank shield mod is active. Ballistic Shield health is increased by 57% for every 3000 Stamina.",

    name2: "Improved FrontLine",
    talent2:
      "When Ballistic Shield is deployed, melee damage is increased by 2000% and all overhealing the agent receives is applied to the Ballistic Shield as healing. After receiving a damage threshold from receiving Physical or Exotic damage, the Ballistic Shield grants a buff to the agent and all group members within 15 meters for 6 seconds. The duration of the buff is increased by 2 seconds for every 3000 Stamina the player has. \nPhysical Damage: Armor is increased by 30%. \nExotic Damage: Weapon Damage is increased by 30%. \nWhen at 9000 Stamina, Ballistic Shield Health is increased by 200%.",
  },
  {
    id: 4,
    name1: "DeadEYE",
    talent1:
      "When zoomed, Marksman rifles lose headshot bonus, but gain 50% Critical Hit Chance while out of cover and 100% Critical Hit Chance while in cover.",

    name2: "Improved DeadEYE",
    talent2:
      "When zoomed, getting a headshot kill with Marksman rifles will increase Critical Hit Damage by 20% every second, to a maximum of 100%, and will increase stability by 100%. Lasts for 10 seconds, or until no longer zoomed.",
  },
  {
    id: 5,
    name1: "Final Measure",
    talent1:
      "When in range of hostile grenades or mortars, defuses them and adds grenades to your inventory. Can only happen once every 8 seconds.",

    name2: "Improved Final Measure",
    talent2:
      "When a grenade is defused, the player and all group members within 30 meters gain a buff based on the grenade type that was defused. \nEMP/Shock: Skill Power increased by 40% for 8 seconds. \nFragmentation/Incendiary: Weapon Damage increased by 40% for 8 seconds. \nFlashbang/Tear Gas: Armor increased by 40% for 8 seconds.",
  },
  {
    id: 6,
    name1: "FireCrest",
    talent1: "Your Weapon Damage is increased by 15% against burning targets.",

    name2: "Improved FireCrest",
    talent2:
      "Bullets have 2% chance to cause an enemy to burn. Burning targets can cause a fiery explosion when killed, once every 10 seconds. The agent is immune to their own fiery explosions. NPCs set on fire by your Flame Turret will burn 25% longer for every 2000 Electronics.",
  },
  {
    id: 7,
    name1: "Hunter's Faith",
    talent1:
      "Each consecutive shot with a bolt action marksman rifle that hits an enemy deals 3% more damage. The damage bonus is increased by 4% for every 3000 Firearms. The bonus damage is removed once a shot misses a target, upon weapon swap or reloaded, or after 10 seconds.",

    name2: "Improved Hunter's Faith",
    talent2:
      "Headshots double the gained increased damage bonus. 2 consecutive missed shots are needed to lose the bonus damage.",
  },
  {
    id: 8,
    name1: "Lone Star",
    talent1: "When the weapon is holstered, it is instantly reloaded.",

    name2: "Berserker",
    talent2:
      "When a weapon has 50% of its magazine remaining in combat, there is a 75% chance to receive a bonus that activates when the final bullet is fired from the current magazine. Once activated, the magazine is instantly refilled, weapon damage and fire rate is increased by 30%. The bonus is cancelled by reloading, swapping weapons or exiting combat.",
  },
  {
    id: 9,
    name1: "Nomad's Resolve",
    talent1:
      "Grants a constant small amount of healing, allowing the user to regenerate all segments of the health bar during combat.",

    name2: "Path of the Nomad",
    talent2:
      "When receiving fatal damage, you are instantly healed to full health. Can occur once every 4 minutes.",

    name3: "Improved Nomad's Resolve",
    talent3:
      "Increases the amount of healing from Nomad's Resolve. Nomad's Resolve will now overheal.",

    name4: "Nomad's Luck",
    talent4:
      "50% chance to have no cooldown for Path of the Nomad. Take 60% less damage for 10 seconds after Path of the Nomad is triggered.",
  },
  {
    id: 10,
    name1: "Predator's Mark",
    talent1:
      "Hit 10 shots without switching targets to make the target bleed for 50% of damage already done by those bullets.",

    name2: "Improved Predator's Mark",
    talent2:
      "Hitting 10 shots without switching targets now applies The Predator's Mark which makes the target bleed for 50% of the damage already done by those bullets. The Predator's Mark ignores the target's Bleed Resistance. The damage-over-time to the target is increased by 15% for every 3000 Stamina and can critically hit the target. When at 9000 Stamina, the damage-over-time bonus is increased by an additional 120%. The Predator's Mark ignores the Status Effect Immunity of NPCs.",
  },
  {
    id: 11,
    name1: "Reclaimer",
    talent1:
      "Support Station gains the benefit of the Life Support, Immunizer and Ammo Cache mods at the same time.",

    name2: "Improved Reclaimer",
    talent2:
      "Support Station gains a 40% chance to have no cooldown triggered when it is destroyed by an enemy. This chance is increased by 20% for every 3000 Electronics.",
  },
  {
    id: 12,
    name1: "Sentry's Call",
    talent1:
      "Headshots using semi-automatic weapons mark the enemy, increasing the damage inflicted on the target by 5% for a duration of 30 seconds each. A target can receive up to three marks.",

    name2: "Improved Sentry's Call",
    talent2:
      "NPC Targets can now receive up to six marks. After one mark, every headshot on the target has a 50% chance to spread a single mark to additional targets within 25 meters. At six marks, your headshot damage on the target is increased by 100%.",
  },
  {
    id: 13,
    name1: "Striker's Battlegear",
    talent1:
      "Every consecutive hit deals 1% more damage. Stacks up to 100%. Missing shots drops bonus by 2%. Bonus is reduced by 1% every second. It is not possible to gain stacks, and bonus damage is not applied, while under the effects of EMP. Bonus is lost when exiting combat.",

    name2: "Striker's Persistence",
    talent2:
      "Every hit adds 2 stacks of a self-healing bonus; each stack is worth 0.01% of max health per second. Stacks up to 100 hits. This bonus is increased by 0.05% per stack for every 3000 Stamina. Missing shots drops the bonus by 1 stack, and the bonus is reduced by 2 stacks every second. It is not possible to gain stacks, and the self-healing is not applied, while under the effects of EMP. Bonus is lost when exiting combat. While in the Dark Zone, Last Stand, or Skirmish, each hit only adds 1 stack instead of 2 and the healing rate is reduced.",

    name3: "Improved Striker's Battlegear",
    talent3:
      "Every hit increases the bonus damage from Striker's Battlegear by an additional 1%. Missing shots drops the bonus damage from Striker's Battlegear by 1%, and the bonus is reduced by 2% every second. While in the Dark Zone, Last Stand, or Skirmish, the additional 1% bonus damage is not applied.",
  },
  {
    id: 14,
    name1: "Tactician's Authority",
    talent1:
      "Every bullet you hit enemies with adds 1% bonus skill power. Every bullet your deployed skills hit enemies with adds 0.2% bonus skill power. Skill power bonus max is 30%. Bonus is consumed on skill use.",

    name2: "Improved Tactician's Authority",
    talent2:
      "Using a skill while at the max bonus will reset the skill power buff, but will raise the cap to 60%. Using a different skill at 60% has a 40% chance to set the buff power back to 30% while keeping the cap at 60%. This chance is increased by 20% for every 3000 Electronics.",
  },
];

const server = fastify({ logger: true });

server.register(cors, {origin: "*"})

server.get("/gear-sets", async (request, response) => {
  response.type("application/json").code(200);
  return gearSets;
});

interface searchParams {
  id: string;
}

server.get<{ Params: searchParams }>("/gear-sets/:id", async (request, response) => {
  const id = parseInt(request.params.id);
  const gearSet = gearSets.find((item) => item.id === id);

  if (gearSet) {
    response.type("application/json").code(200);
    return gearSet;
  } else {
    response.type("application/json").code(404);
    return { message: "Gear Set ID not found." };
  }
});

server.get("/gear-sets/talents", async (request, response) => {
  response.type("application/json").code(200);
  return gearSetTalents;
});

server.listen({ port: 8003 });
