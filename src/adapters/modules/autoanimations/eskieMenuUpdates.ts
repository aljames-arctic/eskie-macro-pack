/**
 * Declarative map of Eskie Effects assets to register into Automated Animations (AA)
 * animation selection dropdown menus.
 *
 * Structure:
 *   `ESKIE_AA_MENU_UPDATES[tier][category][title][assetPath] = { variant, minVersion, color? }`
 *
 * - `tier`: `'free'` (`eskie-effects-free`, `eskie-free.*` paths) or
 *           `'premium'` (`eskie-effects`, `eskie.*` paths).
 * - `category`: `<dbSection>.<menuType>` matching AA's database sections:
 *     - `melee.<type>`      (Melee menu: `generic`, `weapon`, `creature`)
 *     - `range.<type>`      (Range / Melee Switch menu: `weapon`, `spell`, `generic`)
 *     - `return.<type>`     (Returning weapon animations: `weapon`)
 *     - `static.<type>`     (On Token, Aura, Active Effects, Source, Secondary, Target menus)
 *     - `templatefx.<type>` (Templates menu: `circle`, `cone`, `ray`, `square`)
 * - `title`: Display name shown in AA's Animation dropdown (e.g. `'Eskie: Fire'`).
 * - `assetPath`: Sequencer database path. Colors are auto-discovered from the live Sequencer
 *   database either as immediate child keys (e.g. `'eskie-free.fire.01'`) or via an explicit
 *   `{{color}}` placeholder when sub-keys follow the color segment
 *   (e.g. `'eskie-free.poison.01.{{color}}.full'`).
 * - `variant`: Display label shown in AA's Variant dropdown.
 * - `minVersion`: Minimum version of the associated Eskie Effects module required for this entry.
 * - `color`: Optional explicit color key when `assetPath` points directly to a leaf with no color
 *   sub-keys (defaults to `'regular'`).
 */

export type EskieAaDbSection = 'melee' | 'range' | 'return' | 'static' | 'templatefx';

export type EskieAaMenuCategory = `${EskieAaDbSection}.${string}`;

export type EskieAssetTier = 'free' | 'premium';

export interface EskieMenuAssetSpec {
    variant: string;
    minVersion: string;
    color?: string;
}

export type EskieMenuUpdateMap = Partial<
    Record<EskieAaMenuCategory, Record<string, Record<string, EskieMenuAssetSpec>>>
>;

export interface EskieMenuUpdateTables {
    free: EskieMenuUpdateMap;
    premium: EskieMenuUpdateMap;
}

/**
 * Eskie Effects Free (`eskie-effects-free`) dropdown menu map.
 * All paths use the `eskie-free.*` Sequencer database namespace and carry the exact
 * minimum `eskie-effects-free` release version in which each asset was introduced.
 */
export const ESKIE_FREE_MENU_UPDATES: EskieMenuUpdateMap = {
    'melee.generic': {
        'Eskie: Bludgeoning': {
            'eskie-free.attack.melee.generic.01.bludgeoning.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.light.{{color}}.normal': { variant: 'Light', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.bludgeoning.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.1.0' },
        },
        'Eskie: Piercing': {
            'eskie-free.attack.melee.generic.01.piercing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.piercing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.1.0' },
        },
        'Eskie: Slashing': {
            'eskie-free.attack.melee.generic.01.slashing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.1.0' },
            'eskie-free.attack.melee.generic.01.slashing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.1.0' },
        },
        'Eskie: Slice': {
            'eskie-free.slice.01.white': { variant: 'White', minVersion: '1.1.0' },
        },
    },

    'melee.weapon': {
        'Eskie: Chain': {
            'eskie-free.objects.chain.attack.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
        'Eskie: Rope': {
            'eskie-free.objects.rope.attack.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
        'Eskie: Vine': {
            'eskie-free.nature.vine.normal.attack.01.physical': { variant: '01', minVersion: '1.6.0' },
        },
    },

    'melee.creature': {
        'Eskie: Tentacle': {
            'eskie-free.objects.biological.tentacle.attack.01.physical': { variant: '01', minVersion: '1.10.0' },
        },
    },

    'range.weapon': {
        'Eskie: Arrow': {
            'eskie-free.attack.ranged.arrow.01.physical.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.light.{{color}}.normal': { variant: 'Light', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.01.physical.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.4.0' },
        },
        'Eskie: Arrow Ray': {
            'eskie-free.attack.ranged.arrow.ray.physical': { variant: '01', minVersion: '1.4.0' },
        },
        'Eskie: Chain': {
            'eskie-free.objects.chain.ranged.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
        'Eskie: Rope': {
            'eskie-free.objects.rope.ranged.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
    },

    'range.spell': {
        'Eskie: Air': {
            'eskie-free.air.ranged.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Air Ray': {
            'eskie-free.air.ray.01.one_shot': { variant: '01 One Shot', minVersion: '1.13.0' },
            'eskie-free.air.ray.01.loop': { variant: '01 Loop', minVersion: '1.13.0' },
            'eskie-free.air.ray.02.one_shot': { variant: '02 One Shot', minVersion: '1.13.0' },
            'eskie-free.air.ray.02.loop': { variant: '02 Loop', minVersion: '1.13.0' },
        },
        'Eskie: Constellation Line': {
            'eskie-free.star.constellation.line.01': { variant: '01', minVersion: '1.8.0' },
        },
        'Eskie: Demon Hand': {
            'eskie-free.objects.biological.hand.demon_hand.ranged.01.physical.normal': { variant: 'Normal', minVersion: '1.5.0' },
            'eskie-free.objects.biological.hand.demon_hand.ranged.01.physical.latch': { variant: 'Latch', minVersion: '1.5.0' },
        },
        'Eskie: Lightning Bolt': {
            'eskie-free.lightning.lightning_bolt': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Spectral Hand': {
            'eskie-free.objects.biological.hand.spectral_hand.ranged.01.generic.normal': { variant: 'Normal', minVersion: '1.5.0' },
            'eskie-free.objects.biological.hand.spectral_hand.ranged.01.generic.latch': { variant: 'Latch', minVersion: '1.5.0' },
        },
        'Eskie: Tentacle': {
            'eskie-free.objects.biological.tentacle.ranged.01.physical.normal': { variant: '01', minVersion: '1.10.0' },
        },
        'Eskie: Twilight': {
            'eskie-free.twilight.ranged.01': { variant: '01', minVersion: '1.8.0' },
        },
        'Eskie: Vine': {
            'eskie-free.nature.vine.normal.ranged.01.physical.normal': { variant: 'Normal', minVersion: '1.6.0' },
        },
        'Eskie: Void': {
            'eskie-free.void.ranged.01': { variant: '01', minVersion: '1.9.0' },
            'eskie-free.void.ranged.02': { variant: '02', minVersion: '1.9.0' },
        },
        'Eskie: Web': {
            'eskie-free.web.ranged.01': { variant: '01', minVersion: '1.11.0' },
        },
    },

    'static.aura': {
        'Eskie: Fire Aura': {
            'eskie-free.aura.fire.01:': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Generic Aura': {
            'eskie-free.aura.generic.01.inflow': { variant: 'Inflow', minVersion: '1.12.0' },
            'eskie-free.aura.generic.01.outflow': { variant: 'Outflow', minVersion: '1.12.0' },
        },
        'Eskie: Token Aura': {
            'eskie-free.aura.token.generic.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.aura.token.generic.02': { variant: '02', minVersion: '1.1.0' },
        },
        'Eskie: Token Ribbon': {
            'eskie-free.aura.token.ribbon.01': { variant: '01', minVersion: '1.3.0' },
            'eskie-free.aura.token.ribbon.02': { variant: '02', minVersion: '1.3.0' },
        },
        'Eskie: Twilight Aura': {
            'eskie-free.aura.twilight.01': { variant: '01', minVersion: '1.8.0' },
            'eskie-free.aura.token.twilight.01': { variant: 'Token', minVersion: '1.8.0' },
        },
        'Eskie: Water Aura': {
            'eskie-free.aura.water.01:': { variant: '01', minVersion: '1.1.0' },
        },
    },

    'static.buff': {
        'Eskie: Attack Buff': {
            'eskie-free.buff.one_shot.attack': { variant: 'One Shot', minVersion: '1.1.0' },
            'eskie-free.buff.loop.attack': { variant: 'Loop', minVersion: '1.1.0' },
        },
        'Eskie: Defense Buff': {
            'eskie-free.buff.one_shot.defense': { variant: 'One Shot', minVersion: '1.1.0' },
            'eskie-free.buff.loop.defense': { variant: 'Loop', minVersion: '1.1.0' },
        },
        'Eskie: Health Buff': {
            'eskie-free.buff.one_shot.health': { variant: 'One Shot', minVersion: '1.1.0' },
            'eskie-free.buff.loop.health': { variant: 'Loop', minVersion: '1.1.0' },
        },
        'Eskie: Simple Buff': {
            'eskie-free.buff.one_shot.simple': { variant: 'One Shot', minVersion: '1.1.0' },
            'eskie-free.buff.loop.simple': { variant: 'Loop', minVersion: '1.1.0' },
        },
        'Eskie: Sphere Buff': {
            'eskie-free.buff.one_shot.sphere': { variant: 'One Shot', minVersion: '1.1.0' },
            'eskie-free.buff.loop.sphere': { variant: 'Loop', minVersion: '1.1.0' },
        },
    },

    'static.casting': {
        'Eskie: Air Casting': {
            'eskie-free.casting.air.01.center.one_shot': { variant: 'Center One Shot', minVersion: '1.13.0' },
            'eskie-free.casting.air.01.center.loop': { variant: 'Center Loop', minVersion: '1.13.0' },
            'eskie-free.casting.air.01.side.one_shot': { variant: 'Side One Shot', minVersion: '1.13.0' },
            'eskie-free.casting.air.01.side.loop': { variant: 'Side Loop', minVersion: '1.13.0' },
        },
        'Eskie: Arcane Casting': {
            'eskie-free.casting.arcane.01.center.one_shot': { variant: 'Center One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.arcane.01.center.loop': { variant: 'Center Loop', minVersion: '1.7.0' },
            'eskie-free.casting.arcane.01.side.one_shot': { variant: 'Side One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.arcane.01.side.loop': { variant: 'Side Loop', minVersion: '1.7.0' },
        },
        'Eskie: Divine Casting': {
            'eskie-free.casting.divine.01.center.one_shot': { variant: 'Center One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.divine.01.center.loop': { variant: 'Center Loop', minVersion: '1.7.0' },
            'eskie-free.casting.divine.01.side.one_shot': { variant: 'Side One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.divine.01.side.loop': { variant: 'Side Loop', minVersion: '1.7.0' },
        },
        'Eskie: Nature Casting': {
            'eskie-free.casting.nature.01.center.one_shot': { variant: 'Center One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.nature.01.center.loop': { variant: 'Center Loop', minVersion: '1.7.0' },
            'eskie-free.casting.nature.01.side.one_shot': { variant: 'Side One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.nature.01.side.loop': { variant: 'Side Loop', minVersion: '1.7.0' },
        },
        'Eskie: Physical Casting': {
            'eskie-free.casting.physical.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.physical.01.center.loop': { variant: '01 Center Loop', minVersion: '1.7.0' },
            'eskie-free.casting.physical.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.7.0' },
            'eskie-free.casting.physical.01.side.loop': { variant: '01 Side Loop', minVersion: '1.7.0' },
        },
    },

    'static.chains': {
        'Eskie: Chain': {
            'eskie-free.objects.chain.token.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
    },

    'static.conditions': {
        'Eskie: Poison': {
            'eskie-free.poison.01.{{color}}.full': { variant: 'Full', minVersion: '1.3.0' },
            'eskie-free.poison.01.{{color}}.no_base': { variant: 'No Base', minVersion: '1.3.0' },
            'eskie-free.poison.circle.01': { variant: 'Circle', minVersion: '1.3.0' },
        },
        'Eskie: Web': {
            'eskie-free.web.token.01.physical': { variant: '01', minVersion: '1.11.0' },
        },
    },

    'static.creature': {
        'Eskie: Tentacle': {
            'eskie-free.objects.biological.tentacle.01.physical.one_shot': { variant: 'One Shot', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.01.physical.loop': { variant: 'Loop', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.01.physical': { variant: 'Circle', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.token.01.physical': { variant: 'Token', minVersion: '1.10.0' },
        },
    },

    'static.damage': {
        'Eskie: Acid Damage': {
            'eskie-free.damage.acid.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Bludgeoning Damage': {
            'eskie-free.damage.bludgeoning.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Cold Damage': {
            'eskie-free.damage.cold.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Critical Damage': {
            'eskie-free.damage.critical.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Cut Wound': {
            'eskie-free.wounds.cut.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Electricity Damage': {
            'eskie-free.damage.electricity.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Fire Damage': {
            'eskie-free.damage.fire.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Force Damage': {
            'eskie-free.damage.force.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Necrotic Damage': {
            'eskie-free.damage.necrotic.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Piercing Damage': {
            'eskie-free.damage.piercing.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Poison Damage': {
            'eskie-free.damage.poison.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Psychic Damage': {
            'eskie-free.damage.psychic.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Radiant Damage': {
            'eskie-free.damage.radiant.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Slashing Damage': {
            'eskie-free.damage.slashing.01': { variant: '01', minVersion: '1.2.0' },
        },
        'Eskie: Thunder Damage': {
            'eskie-free.damage.thunder.01': { variant: '01', minVersion: '1.2.0' },
        },
    },

    'static.emote': {
        'Eskie: Angry': {
            'eskie-free.emote.angry.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Blush': {
            'eskie-free.emote.blush.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Cigarette': {
            'eskie-free.emote.cigarette.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Cry': {
            'eskie-free.emote.cry.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Disgusted': {
            'eskie-free.emote.disgusted.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Drunk Bubbles': {
            'eskie-free.emote.drunk_bubbles.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Laugh': {
            'eskie-free.emote.laugh.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Love': {
            'eskie-free.emote.love.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Nervous': {
            'eskie-free.emote.nervous.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Shout': {
            'eskie-free.emote.shout.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Soul Sucked': {
            'eskie-free.emote.soul_sucked.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Surprised': {
            'eskie-free.emote.surprised.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
        },
    },

    'static.energy': {
        'Eskie: Energy Pulse': {
            'eskie-free.pulse.energy.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.pulse.energy.02.fast': { variant: '02 Fast', minVersion: '1.1.0' },
            'eskie-free.pulse.energy.02.slow': { variant: '02 Slow', minVersion: '1.1.0' },
            'eskie-free.pulse.energy.03.fast': { variant: '03 Fast', minVersion: '1.1.0' },
            'eskie-free.pulse.energy.03.slow': { variant: '03 Slow', minVersion: '1.1.0' },
            'eskie-free.pulse.energy.04': { variant: '04', minVersion: '1.1.0' },
        },
        'Eskie: Filigree Pulse': {
            'eskie-free.pulse.filigree.01': { variant: '01', minVersion: '1.12.0' },
        },
    },

    'static.environment': {
        'Eskie: Beacon': {
            'eskie-free.environment.beacon.generic.01': { variant: '01', minVersion: '1.3.0' },
        },
        'Eskie: Bokeh': {
            'eskie-free.environment.lighting.bokeh.{{color}}.few': { variant: 'Few', minVersion: '1.1.0' },
            'eskie-free.environment.lighting.bokeh.{{color}}.many': { variant: 'Many', minVersion: '1.1.0' },
            'eskie-free.environment.lighting.bokeh.{{color}}.large': { variant: 'Large', minVersion: '1.1.0' },
        },
        'Eskie: God Ray': {
            'eskie-free.environment.lighting.god_ray.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Portal': {
            'eskie-free.environment.portal.generic.01.center.one_shot.full': { variant: 'Center One Shot', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.center.one_shot.no_base': { variant: 'Center One Shot (No Base)', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.center.loop.full': { variant: 'Center Loop', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.center.loop.no_base': { variant: 'Center Loop (No Base)', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.side.one_shot.full': { variant: 'Side One Shot', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.side.one_shot.no_base': { variant: 'Side One Shot (No Base)', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.side.loop.full': { variant: 'Side Loop', minVersion: '1.9.0' },
            'eskie-free.environment.portal.generic.01.side.loop.no_base': { variant: 'Side Loop (No Base)', minVersion: '1.9.0' },
        },
        'Eskie: Portal Enter': {
            'eskie-free.environment.portal.token.enter.01.center': { variant: 'Center', minVersion: '1.9.0' },
            'eskie-free.environment.portal.token.enter.01.side': { variant: 'Side', minVersion: '1.9.0' },
        },
        'Eskie: Rolling Fog': {
            'eskie-free.environment.fog.rolling.01.{{color}}.single': { variant: 'Single', minVersion: '1.3.0' },
            'eskie-free.environment.fog.rolling.01.{{color}}.few': { variant: 'Few', minVersion: '1.3.0' },
        },
        'Eskie: Shine': {
            'eskie-free.environment.lighting.shine.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Stylized Glow': {
            'eskie-free.environment.lighting.glow.stylized.circle.01': { variant: 'Circle', minVersion: '1.3.0' },
            'eskie-free.environment.lighting.glow.stylized.pentagon.01': { variant: 'Pentagon', minVersion: '1.3.0' },
        },
        'Eskie: Water Ripples': {
            'eskie-free.environment.water.ripples.floating.01': { variant: '01', minVersion: '1.10.0' },
        },
        'Eskie: Web': {
            'eskie-free.environment.web.01.physical': { variant: '01', minVersion: '1.11.0' },
        },
        'Eskie: Wisp': {
            'eskie-free.environment.wisp.01.{{color}}.single': { variant: 'Single', minVersion: '1.3.0' },
            'eskie-free.environment.wisp.01.{{color}}.few': { variant: 'Few', minVersion: '1.3.0' },
        },
    },

    'static.fire': {
        'Eskie: Embers': {
            'eskie-free.burn.embers': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Fire': {
            'eskie-free.fire.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.fire.02': { variant: '02', minVersion: '1.1.0' },
            'eskie-free.fire.03': { variant: '03', minVersion: '1.1.0' },
        },
    },

    'static.generic': {
        'Eskie: Air': {
            'eskie-free.air.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Bird Wings': {
            'eskie-free.wings.bird.01': { variant: 'Both', minVersion: '1.1.0', color: 'regular' },
            'eskie-free.wings.one_wing.bird.01': { variant: 'Single', minVersion: '1.1.0', color: 'regular' },
        },
        'Eskie: Crashing Sword': {
            'eskie-free.objects.crashing_weapon.sword': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: D20 Ability Check': {
            'eskie-free.ui.ability_check.d20.01.roll.default': { variant: 'Roll Default', minVersion: '1.7.0' },
            'eskie-free.ui.ability_check.d20.01.roll.pass': { variant: 'Roll Pass', minVersion: '1.7.0' },
            'eskie-free.ui.ability_check.d20.01.roll.fail': { variant: 'Roll Fail', minVersion: '1.7.0' },
            'eskie-free.ui.ability_check.d20.01.static.default': { variant: 'Static Default', minVersion: '1.7.0' },
            'eskie-free.ui.ability_check.d20.01.static.pass': { variant: 'Static Pass', minVersion: '1.7.0' },
            'eskie-free.ui.ability_check.d20.01.static.fail': { variant: 'Static Fail', minVersion: '1.7.0' },
        },
        'Eskie: Rope': {
            'eskie-free.objects.rope.token.01.physical': { variant: '01', minVersion: '1.5.0' },
        },
        'Eskie: Slice': {
            'eskie-free.slice.01.white': { variant: 'White', minVersion: '1.1.0' },
        },
        'Eskie: Title Bar Filigree': {
            'eskie-free.ui.title_bar.filigree.01': { variant: '01', minVersion: '1.12.0' },
        },
        'Eskie: Token Trail': {
            'eskie-free.trail.token.generic.01': { variant: 'Generic 01', minVersion: '1.1.0' },
            'eskie-free.trail.token.swimming.01': { variant: 'Swimming', minVersion: '1.10.0' },
        },
        'Eskie: Touch': {
            'eskie-free.attack.touch.generic.01': { variant: '01', minVersion: '1.3.0' },
        },
        'Eskie: Velocity': {
            'eskie-free.velocity.01': { variant: '01', minVersion: '1.1.0' },
        },
    },

    'static.leaves': {
        'Eskie: Leaves': {
            'eskie-free.nature.leaves.particle.01': { variant: '01', minVersion: '1.6.0' },
        },
    },

    'static.lightning': {
        'Eskie: Lightning': {
            'eskie-free.lightning.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.lightning.02': { variant: '02', minVersion: '1.1.0' },
            'eskie-free.lightning.03': { variant: '03', minVersion: '1.1.0' },
            'eskie-free.lightning.04': { variant: '04', minVersion: '1.1.0' },
        },
    },

    'static.marker': {
        'Eskie: Reticle': {
            'eskie-free.crosshair.reticle.generic_01': { variant: '01', minVersion: '1.7.0' },
        },
    },

    'static.nature': {
        'Eskie: Flower Particle': {
            'eskie-free.nature.flower.particle.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Rose': {
            'eskie-free.nature.flower.rose.01': { variant: '01', minVersion: '1.6.0' },
        },
    },

    'static.particles': {
        'Eskie: Particle': {
            'eskie-free.particle.01.one_shot': { variant: '01 One Shot', minVersion: '1.1.0' },
            'eskie-free.particle.01.loop': { variant: '01 Loop', minVersion: '1.1.0' },
            'eskie-free.particle.02': { variant: '02', minVersion: '1.1.0' },
            'eskie-free.particle.03': { variant: '03', minVersion: '1.1.0' },
            'eskie-free.particle.04': { variant: '04', minVersion: '1.1.0' },
            'eskie-free.particle.05': { variant: '05', minVersion: '1.1.0' },
            'eskie-free.particle.06': { variant: '06', minVersion: '1.1.0' },
            'eskie-free.particle.07': { variant: '07', minVersion: '1.1.0' },
            'eskie-free.particle.08': { variant: '08', minVersion: '1.1.0' },
        },
        'Eskie: Shooting Star': {
            'eskie-free.star.shooting_star.01': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Star': {
            'eskie-free.star.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.star.02': { variant: '02', minVersion: '1.1.0' },
            'eskie-free.star.03': { variant: '03', minVersion: '1.1.0' },
        },
        'Eskie: Twinkling Star': {
            'eskie-free.star.twinkling_star.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.star.twinkling_star.02': { variant: '02', minVersion: '1.1.0' },
        },
    },

    'static.smoke': {
        'Eskie: Smoke': {
            'eskie-free.smoke.01': { variant: '01', minVersion: '1.1.0' },
            'eskie-free.smoke.02': { variant: '02', minVersion: '1.1.0' },
            'eskie-free.smoke.03': { variant: '03', minVersion: '1.1.0' },
            'eskie-free.smoke.04': { variant: '04', minVersion: '1.1.0' },
            'eskie-free.smoke.05': { variant: '05', minVersion: '1.1.0' },
            'eskie-free.smoke.06': { variant: '06', minVersion: '1.3.0' },
            'eskie-free.smoke.07': { variant: '07', minVersion: '1.3.0' },
        },
    },

    'static.spell': {
        'Eskie: Void': {
            'eskie-free.void.01': { variant: '01', minVersion: '1.9.0' },
            'eskie-free.void.circle.01': { variant: 'Circle 01', minVersion: '1.9.0' },
            'eskie-free.void.circle.02': { variant: 'Circle 02', minVersion: '1.9.0' },
            'eskie-free.void.circle.03': { variant: 'Circle 03', minVersion: '1.9.0' },
            'eskie-free.void.token.01.{{color}}.single': { variant: 'Token Single', minVersion: '1.9.0' },
            'eskie-free.void.token.01.{{color}}.few': { variant: 'Token Few', minVersion: '1.9.0' },
        },
    },

    'static.symbol': {
        'Eskie: Air Symbol': {
            'eskie-free.symbol.air.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Bear Symbol': {
            'eskie-free.symbol.animal.bear': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Constellation': {
            'eskie-free.symbol.constellation.complete.01.balance': { variant: 'Complete', minVersion: '1.8.0' },
            'eskie-free.symbol.constellation.stars_only.balance': { variant: 'Stars Only', minVersion: '1.8.0' },
            'eskie-free.symbol.constellation.symbol_only.01.balance': { variant: 'Balance Symbol', minVersion: '1.8.0' },
        },
        'Eskie: Crown Banner': {
            'eskie-free.symbol.banner.crown.01': { variant: '01', minVersion: '1.12.0' },
        },
        'Eskie: Eagle Symbol': {
            'eskie-free.symbol.animal.eagle': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Elk Symbol': {
            'eskie-free.symbol.animal.elk': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Evil Face': {
            'eskie-free.symbol.evil_face.01': { variant: '01', minVersion: '1.7.0' },
        },
        'Eskie: Eye': {
            'eskie-free.symbol.eye.01': { variant: '01', minVersion: '1.3.0' },
        },
        'Eskie: Filigree': {
            'eskie-free.symbol.filigree.01': { variant: '01', minVersion: '1.12.0' },
        },
        'Eskie: Poison Skull': {
            'eskie-free.symbol.skull.poison': { variant: '01', minVersion: '1.3.0' },
        },
        'Eskie: Tiger Symbol': {
            'eskie-free.symbol.animal.tiger': { variant: '01', minVersion: '1.1.0' },
        },
        'Eskie: Wolf Symbol': {
            'eskie-free.symbol.animal.wolf': { variant: '01', minVersion: '1.1.0' },
        },
    },

    'static.vines': {
        'Eskie: Vine': {
            'eskie-free.nature.vine.normal.01.physical': { variant: '01', minVersion: '1.6.0' },
            'eskie-free.nature.vine.normal.token.01.physical': { variant: 'Token', minVersion: '1.6.0' },
        },
    },

    'templatefx.circle': {
        'Eskie: Air Circle': {
            'eskie-free.air.circle.01.one_shot.{{color}}.radius_10ft': { variant: 'One Shot (10ft)', minVersion: '1.13.0' },
            'eskie-free.air.circle.01.one_shot.{{color}}.radius_20ft': { variant: 'One Shot (20ft)', minVersion: '1.13.0' },
            'eskie-free.air.circle.01.one_shot.{{color}}.radius_30ft': { variant: 'One Shot (30ft)', minVersion: '1.13.0' },
            'eskie-free.air.circle.01.loop.{{color}}.radius_10ft': { variant: 'Loop (10ft)', minVersion: '1.13.0' },
            'eskie-free.air.circle.01.loop.{{color}}.radius_20ft': { variant: 'Loop (20ft)', minVersion: '1.13.0' },
            'eskie-free.air.circle.01.loop.{{color}}.radius_30ft': { variant: 'Loop (30ft)', minVersion: '1.13.0' },
        },
        'Eskie: Arrow Shower': {
            'eskie-free.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_10ft': { variant: 'One Shot (10ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_20ft': { variant: 'One Shot (20ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_30ft': { variant: 'One Shot (30ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_60ft': { variant: 'One Shot (60ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_10ft': { variant: 'Loop (10ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_20ft': { variant: 'Loop (20ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_30ft': { variant: 'Loop (30ft)', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_60ft': { variant: 'Loop (60ft)', minVersion: '1.4.0' },
        },
        'Eskie: Poison': {
            'eskie-free.poison.circle.01': { variant: '01', minVersion: '1.3.0' },
        },
        'Eskie: Tentacle Ring': {
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_10ft': { variant: 'One Shot (10ft)', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_20ft': { variant: 'One Shot (20ft)', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_30ft': { variant: 'One Shot (30ft)', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_10ft': { variant: 'Loop (10ft)', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_20ft': { variant: 'Loop (20ft)', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_30ft': { variant: 'Loop (30ft)', minVersion: '1.10.0' },
        },
        'Eskie: Twilight Shower': {
            'eskie-free.twilight.circle.shower.01.{{color}}.radius_05ft': { variant: '05ft', minVersion: '1.8.0' },
            'eskie-free.twilight.circle.shower.01.{{color}}.radius_10ft': { variant: '10ft', minVersion: '1.8.0' },
            'eskie-free.twilight.circle.shower.01.{{color}}.radius_20ft': { variant: '20ft', minVersion: '1.8.0' },
        },
        'Eskie: Vine Circle': {
            'eskie-free.nature.vine.normal.circle.01.physical.{{color}}.radius_10ft': { variant: '10ft', minVersion: '1.6.0' },
            'eskie-free.nature.vine.normal.circle.01.physical.{{color}}.radius_20ft': { variant: '20ft', minVersion: '1.6.0' },
            'eskie-free.nature.vine.normal.circle.01.physical.{{color}}.radius_30ft': { variant: '30ft', minVersion: '1.6.0' },
        },
        'Eskie: Void Circle': {
            'eskie-free.void.circle.01': { variant: '01', minVersion: '1.9.0' },
            'eskie-free.void.circle.02': { variant: '02', minVersion: '1.9.0' },
            'eskie-free.void.circle.03': { variant: '03', minVersion: '1.9.0' },
        },
        'Eskie: Web Circle': {
            'eskie-free.web.circle.01.physical.{{color}}.radius_10ft': { variant: '10ft', minVersion: '1.11.0' },
            'eskie-free.web.circle.01.physical.{{color}}.radius_20ft': { variant: '20ft', minVersion: '1.11.0' },
            'eskie-free.web.circle.01.physical.{{color}}.radius_30ft': { variant: '30ft', minVersion: '1.11.0' },
        },
    },

    'templatefx.cone': {
        'Eskie: Arrow Cone': {
            'eskie-free.attack.ranged.arrow.cone.thin.physical': { variant: 'Thin', minVersion: '1.4.0' },
            'eskie-free.attack.ranged.arrow.cone.wide.physical': { variant: 'Wide', minVersion: '1.4.0' },
        },
        'Eskie: Tentacle Cone': {
            'eskie-free.objects.biological.tentacle.cone.thin.01.physical': { variant: 'Thin', minVersion: '1.10.0' },
            'eskie-free.objects.biological.tentacle.cone.wide.01.physical': { variant: 'Wide', minVersion: '1.10.0' },
        },
        'Eskie: Web Cone': {
            'eskie-free.web.cone.thin.physical': { variant: 'Thin', minVersion: '1.11.0' },
            'eskie-free.web.cone.wide.physical': { variant: 'Wide', minVersion: '1.11.0' },
        },
    },

    'templatefx.ray': {
        'Eskie: Air Ray': {
            'eskie-free.air.ray.01.one_shot': { variant: '01 One Shot', minVersion: '1.13.0' },
            'eskie-free.air.ray.01.loop': { variant: '01 Loop', minVersion: '1.13.0' },
            'eskie-free.air.ray.02.one_shot': { variant: '02 One Shot', minVersion: '1.13.0' },
            'eskie-free.air.ray.02.loop': { variant: '02 Loop', minVersion: '1.13.0' },
        },
        'Eskie: Arrow Ray': {
            'eskie-free.attack.ranged.arrow.ray.physical': { variant: '01', minVersion: '1.4.0' },
        },
        'Eskie: Constellation Line': {
            'eskie-free.star.constellation.line.01': { variant: '01', minVersion: '1.8.0' },
        },
        'Eskie: Lightning Bolt': {
            'eskie-free.lightning.lightning_bolt': { variant: '01', minVersion: '1.1.0' },
        },
    },

    'templatefx.square': {
        'Eskie: Web Rectangle': {
            'eskie-free.web.rectangle.01.physical.{{color}}.05x05ft': { variant: '05x05ft', minVersion: '1.11.0' },
            'eskie-free.web.rectangle.01.physical.{{color}}.10x10ft': { variant: '10x10ft', minVersion: '1.11.0' },
            'eskie-free.web.rectangle.01.physical.{{color}}.20x20ft': { variant: '20x20ft', minVersion: '1.11.0' },
        },
    },
};

/**
 * Eskie Effects Premium (`eskie-effects`) dropdown menu map.
 * All paths use the `eskie.*` Sequencer database namespace and are verified against
 * `eskie-effects` v1.13.0 (`minVersion: '1.13.0'`). Skipped completely when only
 * `eskie-effects-free` is active.
 */
export const ESKIE_PREMIUM_MENU_UPDATES: EskieMenuUpdateMap = {
    'melee.generic': {
        'Eskie: Bludgeoning': {
            'eskie.attack.melee.generic.01.bludgeoning.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.bludgeoning.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Piercing': {
            'eskie.attack.melee.generic.01.piercing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.piercing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Slashing': {
            'eskie.attack.melee.generic.01.slashing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.generic.01.slashing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Slice': {
            'eskie.slice.01.color': { variant: 'Color', minVersion: '1.13.0' },
            'eskie.slice.01.white': { variant: 'White', minVersion: '1.13.0' },
            'eskie.slice.01.black': { variant: 'Black', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Bludgeoning': {
            'eskie.attack.melee.twilight.01.bludgeoning.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.bludgeoning.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Piercing': {
            'eskie.attack.melee.twilight.01.piercing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.piercing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Slashing': {
            'eskie.attack.melee.twilight.01.slashing.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.melee.twilight.01.slashing.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
    },

    'melee.weapon': {
        'Eskie: Chain': {
            'eskie.objects.chain.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.chain.attack.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Grappling Hook': {
            'eskie.objects.grappling_hook.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.grappling_hook.attack.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Meat Hook': {
            'eskie.objects.meat_hook.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.meat_hook.attack.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Rope': {
            'eskie.objects.rope.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.rope.attack.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Spiked Chain': {
            'eskie.objects.spiked_chain.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.attack.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Vine': {
            'eskie.nature.vine.normal.attack.01.physical': { variant: 'Normal Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.attack.01.color': { variant: 'Normal Color', minVersion: '1.13.0' },
            'eskie.nature.vine.rose.attack.01.physical': { variant: 'Rose', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.attack.01.physical': { variant: 'Thorny Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.attack.01.color': { variant: 'Thorny Color', minVersion: '1.13.0' },
        },
    },

    'melee.creature': {
        'Eskie: Tentacle': {
            'eskie.objects.biological.tentacle.attack.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.attack.01.shadow': { variant: 'Shadow', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.attack.01.spectral': { variant: 'Spectral', minVersion: '1.13.0' },
        },
    },

    'range.weapon': {
        'Eskie: Arrow': {
            'eskie.attack.ranged.arrow.01.physical.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.physical.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
        'Eskie: Arrow Ray': {
            'eskie.attack.ranged.arrow.ray.physical': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Chain': {
            'eskie.objects.chain.ranged.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.chain.ranged.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Grappling Hook': {
            'eskie.objects.grappling_hook.ranged.01.physical.normal': { variant: 'Physical Normal', minVersion: '1.13.0' },
            'eskie.objects.grappling_hook.ranged.01.physical.latch': { variant: 'Physical Latch', minVersion: '1.13.0' },
            'eskie.objects.grappling_hook.ranged.01.color.normal': { variant: 'Color Normal', minVersion: '1.13.0' },
            'eskie.objects.grappling_hook.ranged.01.color.latch': { variant: 'Color Latch', minVersion: '1.13.0' },
        },
        'Eskie: Meat Hook': {
            'eskie.objects.meat_hook.ranged.01.physical.normal': { variant: 'Physical Normal', minVersion: '1.13.0' },
            'eskie.objects.meat_hook.ranged.01.physical.latch': { variant: 'Physical Latch', minVersion: '1.13.0' },
            'eskie.objects.meat_hook.ranged.01.color.normal': { variant: 'Color Normal', minVersion: '1.13.0' },
            'eskie.objects.meat_hook.ranged.01.color.latch': { variant: 'Color Latch', minVersion: '1.13.0' },
        },
        'Eskie: Rope': {
            'eskie.objects.rope.ranged.01.physical': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.rope.ranged.01.color': { variant: 'Color', minVersion: '1.13.0' },
        },
        'Eskie: Spiked Chain': {
            'eskie.objects.spiked_chain.ranged.01.physical.normal': { variant: 'Physical Normal', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.ranged.01.physical.latch': { variant: 'Physical Latch', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.ranged.01.color.normal': { variant: 'Color Normal', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.ranged.01.color.latch': { variant: 'Color Latch', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Arrow': {
            'eskie.attack.ranged.arrow.01.twilight.light.{{color}}.fast': { variant: 'Light (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.light.{{color}}.normal': { variant: 'Light', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.light.{{color}}.slow': { variant: 'Light (Slow)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.medium.{{color}}.fast': { variant: 'Medium (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.medium.{{color}}.slow': { variant: 'Medium (Slow)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.heavy.{{color}}.fast': { variant: 'Heavy (Fast)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.heavy.{{color}}.normal': { variant: 'Heavy', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.01.twilight.heavy.{{color}}.slow': { variant: 'Heavy (Slow)', minVersion: '1.13.0' },
        },
    },

    'range.spell': {
        'Eskie: Air': {
            'eskie.air.ranged.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Air Ray': {
            'eskie.air.ray.01.one_shot': { variant: '01 One Shot', minVersion: '1.13.0' },
            'eskie.air.ray.01.loop': { variant: '01 Loop', minVersion: '1.13.0' },
            'eskie.air.ray.02.one_shot': { variant: '02 One Shot', minVersion: '1.13.0' },
            'eskie.air.ray.02.loop': { variant: '02 Loop', minVersion: '1.13.0' },
        },
        'Eskie: Constellation Line': {
            'eskie.star.constellation.line.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Demon Hand': {
            'eskie.objects.biological.hand.demon_hand.ranged.01.physical.normal': { variant: 'Physical Normal', minVersion: '1.13.0' },
            'eskie.objects.biological.hand.demon_hand.ranged.01.physical.latch': { variant: 'Physical Latch', minVersion: '1.13.0' },
            'eskie.objects.biological.hand.demon_hand.ranged.01.color.normal': { variant: 'Color Normal', minVersion: '1.13.0' },
            'eskie.objects.biological.hand.demon_hand.ranged.01.color.latch': { variant: 'Color Latch', minVersion: '1.13.0' },
        },
        'Eskie: Lightning Bolt': {
            'eskie.lightning.lightning_bolt': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Slice': {
            'eskie.slice.01_ranged.color': { variant: 'Color', minVersion: '1.13.0' },
            'eskie.slice.01_ranged.white': { variant: 'White', minVersion: '1.13.0' },
            'eskie.slice.01_ranged.black': { variant: 'Black', minVersion: '1.13.0' },
        },
        'Eskie: Spectral Hand': {
            'eskie.objects.biological.hand.spectral_hand.ranged.01.generic.normal': { variant: 'Normal', minVersion: '1.13.0' },
            'eskie.objects.biological.hand.spectral_hand.ranged.01.generic.latch': { variant: 'Latch', minVersion: '1.13.0' },
        },
        'Eskie: Tentacle': {
            'eskie.objects.biological.tentacle.ranged.01.physical.normal': { variant: 'Physical', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.ranged.01.shadow.normal': { variant: 'Shadow', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.ranged.01.spectral.normal': { variant: 'Spectral', minVersion: '1.13.0' },
        },
        'Eskie: Twilight': {
            'eskie.twilight.ranged.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Vine': {
            'eskie.nature.vine.normal.ranged.01.physical.normal': { variant: 'Normal Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.ranged.01.color.normal': { variant: 'Normal Color', minVersion: '1.13.0' },
            'eskie.nature.vine.rose.ranged.01.physical.normal': { variant: 'Rose', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.ranged.01.physical.normal': { variant: 'Thorny Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.ranged.01.color.normal': { variant: 'Thorny Color', minVersion: '1.13.0' },
        },
        'Eskie: Void': {
            'eskie.void.ranged.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.void.ranged.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Web': {
            'eskie.web.ranged.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.web.ranged.02.normal': { variant: '02 Normal', minVersion: '1.13.0' },
            'eskie.web.ranged.02.latch': { variant: '02 Latch', minVersion: '1.13.0' },
        },
    },

    'static.aura': {
        'Eskie: Cursed Energy Aura': {
            'eskie.aura.token.generic.cursed_energy.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.aura.token.generic.cursed_energy.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Filigree Aura': {
            'eskie.aura.filigree.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.aura.filigree.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Fire Aura': {
            'eskie.aura.fire.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Generic Aura': {
            'eskie.aura.generic.01.inflow': { variant: '01 Inflow', minVersion: '1.13.0' },
            'eskie.aura.generic.01.outflow': { variant: '01 Outflow', minVersion: '1.13.0' },
            'eskie.aura.generic.02.inflow': { variant: '02 Inflow', minVersion: '1.13.0' },
            'eskie.aura.generic.02.outflow': { variant: '02 Outflow', minVersion: '1.13.0' },
            'eskie.aura.generic.03.inflow': { variant: '03 Inflow', minVersion: '1.13.0' },
            'eskie.aura.generic.03.outflow': { variant: '03 Outflow', minVersion: '1.13.0' },
            'eskie.aura.generic.04.inflow': { variant: '04 Inflow', minVersion: '1.13.0' },
            'eskie.aura.generic.04.outflow': { variant: '04 Outflow', minVersion: '1.13.0' },
            'eskie.aura.generic.05.inflow': { variant: '05 Inflow', minVersion: '1.13.0' },
            'eskie.aura.generic.05.outflow': { variant: '05 Outflow', minVersion: '1.13.0' },
        },
        'Eskie: Token Aura': {
            'eskie.aura.token.generic.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.aura.token.generic.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Token Ribbon': {
            'eskie.aura.token.ribbon.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.aura.token.ribbon.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Aura': {
            'eskie.aura.twilight.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.aura.twilight.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.aura.twilight.03': { variant: '03', minVersion: '1.13.0' },
            'eskie.aura.token.twilight.01': { variant: 'Token 01', minVersion: '1.13.0' },
            'eskie.aura.token.twilight.02': { variant: 'Token 02', minVersion: '1.13.0' },
            'eskie.aura.token.twilight.03': { variant: 'Token 03', minVersion: '1.13.0' },
            'eskie.aura.token.twilight.04': { variant: 'Token 04', minVersion: '1.13.0' },
        },
        'Eskie: Water Aura': {
            'eskie.aura.water.01': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.buff': {
        'Eskie: Attack Buff': {
            'eskie.buff.one_shot.attack': { variant: 'One Shot', minVersion: '1.13.0' },
            'eskie.buff.loop.attack': { variant: 'Loop', minVersion: '1.13.0' },
        },
        'Eskie: Defense Buff': {
            'eskie.buff.one_shot.defense': { variant: 'One Shot', minVersion: '1.13.0' },
            'eskie.buff.loop.defense': { variant: 'Loop', minVersion: '1.13.0' },
        },
        'Eskie: Health Buff': {
            'eskie.buff.one_shot.health': { variant: 'One Shot', minVersion: '1.13.0' },
            'eskie.buff.loop.health': { variant: 'Loop', minVersion: '1.13.0' },
        },
        'Eskie: Simple Buff': {
            'eskie.buff.one_shot.simple': { variant: 'One Shot', minVersion: '1.13.0' },
            'eskie.buff.loop.simple': { variant: 'Loop', minVersion: '1.13.0' },
        },
        'Eskie: Sphere Buff': {
            'eskie.buff.one_shot.sphere': { variant: 'One Shot', minVersion: '1.13.0' },
            'eskie.buff.loop.sphere': { variant: 'Loop', minVersion: '1.13.0' },
        },
    },

    'static.casting': {
        'Eskie: Air Casting': {
            'eskie.casting.air.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.air.01.center.loop': { variant: '01 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.air.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.air.01.side.loop': { variant: '01 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.air.02.center.one_shot': { variant: '02 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.air.02.center.loop': { variant: '02 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.air.02.side.one_shot': { variant: '02 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.air.02.side.loop': { variant: '02 Side Loop', minVersion: '1.13.0' },
        },
        'Eskie: Arcane Casting': {
            'eskie.casting.arcane.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.arcane.01.center.loop': { variant: '01 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.arcane.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.arcane.01.side.loop': { variant: '01 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.arcane.02.center.one_shot': { variant: '02 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.arcane.02.center.loop': { variant: '02 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.arcane.02.side.one_shot': { variant: '02 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.arcane.02.side.loop': { variant: '02 Side Loop', minVersion: '1.13.0' },
        },
        'Eskie: Divine Casting': {
            'eskie.casting.divine.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.divine.01.center.loop': { variant: '01 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.divine.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.divine.01.side.loop': { variant: '01 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.divine.02.center.one_shot': { variant: '02 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.divine.02.center.loop': { variant: '02 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.divine.02.side.one_shot': { variant: '02 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.divine.02.side.loop': { variant: '02 Side Loop', minVersion: '1.13.0' },
        },
        'Eskie: Nature Casting': {
            'eskie.casting.nature.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.nature.01.center.loop': { variant: '01 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.nature.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.nature.01.side.loop': { variant: '01 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.nature.02.center.one_shot': { variant: '02 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.nature.02.center.loop': { variant: '02 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.nature.02.side.one_shot': { variant: '02 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.nature.02.side.loop': { variant: '02 Side Loop', minVersion: '1.13.0' },
        },
        'Eskie: Physical Casting': {
            'eskie.casting.physical.01.center.one_shot': { variant: '01 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.01.center.loop': { variant: '01 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.physical.01.side.one_shot': { variant: '01 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.01.side.loop': { variant: '01 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.physical.02.center.one_shot': { variant: '02 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.02.center.loop': { variant: '02 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.physical.02.side.one_shot': { variant: '02 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.02.side.loop': { variant: '02 Side Loop', minVersion: '1.13.0' },
            'eskie.casting.physical.03.center.one_shot': { variant: '03 Center One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.03.center.loop': { variant: '03 Center Loop', minVersion: '1.13.0' },
            'eskie.casting.physical.03.side.one_shot': { variant: '03 Side One Shot', minVersion: '1.13.0' },
            'eskie.casting.physical.03.side.loop': { variant: '03 Side Loop', minVersion: '1.13.0' },
        },
    },

    'static.chains': {
        'Eskie: Chain': {
            'eskie.objects.chain.token.01.physical': { variant: '01 Physical', minVersion: '1.13.0' },
            'eskie.objects.chain.token.01.color': { variant: '01 Color', minVersion: '1.13.0' },
            'eskie.objects.chain.token.02.physical': { variant: '02 Physical', minVersion: '1.13.0' },
            'eskie.objects.chain.token.02.color': { variant: '02 Color', minVersion: '1.13.0' },
        },
        'Eskie: Spiked Chain': {
            'eskie.objects.spiked_chain.token.01.physical': { variant: '01 Physical', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.token.01.color': { variant: '01 Color', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.token.02.physical': { variant: '02 Physical', minVersion: '1.13.0' },
            'eskie.objects.spiked_chain.token.02.color': { variant: '02 Color', minVersion: '1.13.0' },
        },
    },

    'static.conditions': {
        'Eskie: Poison': {
            'eskie.poison.01.{{color}}.full': { variant: 'Full', minVersion: '1.13.0' },
            'eskie.poison.01.{{color}}.no_base': { variant: 'No Base', minVersion: '1.13.0' },
            'eskie.poison.circle.01': { variant: 'Circle', minVersion: '1.13.0' },
        },
        'Eskie: Web': {
            'eskie.web.token.01.physical': { variant: '01 Physical', minVersion: '1.13.0' },
            'eskie.web.token.01.transparent': { variant: '01 Transparent', minVersion: '1.13.0' },
            'eskie.web.token.02.physical': { variant: '02 Physical', minVersion: '1.13.0' },
            'eskie.web.token.02.transparent': { variant: '02 Transparent', minVersion: '1.13.0' },
        },
    },

    'static.creature': {
        'Eskie: Tentacle': {
            'eskie.objects.biological.tentacle.01.physical.one_shot': { variant: 'Physical One Shot', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.01.physical.loop': { variant: 'Physical Loop', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.01.physical': { variant: 'Physical Circle', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.token.01.physical': { variant: 'Physical Token', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.01.shadow.one_shot': { variant: 'Shadow One Shot', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.01.shadow.loop': { variant: 'Shadow Loop', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.01.shadow': { variant: 'Shadow Circle', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.token.01.shadow': { variant: 'Shadow Token', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.01.spectral.one_shot': { variant: 'Spectral One Shot', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.01.spectral.loop': { variant: 'Spectral Loop', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.01.spectral': { variant: 'Spectral Circle', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.token.01.spectral': { variant: 'Spectral Token', minVersion: '1.13.0' },
        },
    },

    'static.damage': {
        'Eskie: Acid Damage': {
            'eskie.damage.acid.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Bludgeoning Damage': {
            'eskie.damage.bludgeoning.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Cold Damage': {
            'eskie.damage.cold.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Critical Damage': {
            'eskie.damage.critical.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.damage.critical.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.damage.critical.03': { variant: '03', minVersion: '1.13.0' },
        },
        'Eskie: Cut Wound': {
            'eskie.wounds.cut.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
            'eskie.wounds.cut.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Electricity Damage': {
            'eskie.damage.electricity.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Fire Damage': {
            'eskie.damage.fire.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Force Damage': {
            'eskie.damage.force.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Necrotic Damage': {
            'eskie.damage.necrotic.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Piercing Damage': {
            'eskie.damage.piercing.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Poison Damage': {
            'eskie.damage.poison.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Psychic Damage': {
            'eskie.damage.psychic.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Radiant Damage': {
            'eskie.damage.radiant.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Slashing Damage': {
            'eskie.damage.slashing.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Thunder Damage': {
            'eskie.damage.thunder.01': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.emote': {
        'Eskie: Angry': {
            'eskie.emote.angry.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.angry.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Blush': {
            'eskie.emote.blush.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Cigarette': {
            'eskie.emote.cigarette.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Confused': {
            'eskie.emote.confused.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Cry': {
            'eskie.emote.cry.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Disgusted': {
            'eskie.emote.disgusted.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.disgusted.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Drunk Bubbles': {
            'eskie.emote.drunk_bubbles.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Emote Bubble': {
            'eskie.emote.emote_bubble.confused': { variant: 'Confused', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.emote_bubble.smug': { variant: 'Smug', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.emote_bubble.thank_you': { variant: 'Thank You', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.emote_bubble.wink': { variant: 'Wink', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Laugh': {
            'eskie.emote.laugh.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.emote.laugh.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Love': {
            'eskie.emote.love.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Nervous': {
            'eskie.emote.nervous.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.nervous.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Shout': {
            'eskie.emote.shout.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Soul Sucked': {
            'eskie.emote.soul_sucked.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Surprised': {
            'eskie.emote.surprised.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
            'eskie.emote.surprised.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Whistle': {
            'eskie.emote.whistle.01': { variant: '01', minVersion: '1.13.0', color: 'regular' },
        },
    },

    'static.energy': {
        'Eskie: Energy Pulse': {
            'eskie.pulse.energy.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.pulse.energy.02.fast': { variant: '02 Fast', minVersion: '1.13.0' },
            'eskie.pulse.energy.02.slow': { variant: '02 Slow', minVersion: '1.13.0' },
            'eskie.pulse.energy.03.fast': { variant: '03 Fast', minVersion: '1.13.0' },
            'eskie.pulse.energy.03.slow': { variant: '03 Slow', minVersion: '1.13.0' },
            'eskie.pulse.energy.04': { variant: '04', minVersion: '1.13.0' },
        },
        'Eskie: Filigree Pulse': {
            'eskie.pulse.filigree.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.pulse.filigree.02': { variant: '02', minVersion: '1.13.0' },
        },
    },

    'static.environment': {
        'Eskie: Beacon': {
            'eskie.environment.beacon.generic.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Bokeh': {
            'eskie.environment.lighting.bokeh.{{color}}.few': { variant: 'Few', minVersion: '1.13.0' },
            'eskie.environment.lighting.bokeh.{{color}}.many': { variant: 'Many', minVersion: '1.13.0' },
            'eskie.environment.lighting.bokeh.{{color}}.large': { variant: 'Large', minVersion: '1.13.0' },
        },
        'Eskie: Doorway Portal': {
            'eskie.environment.portal.doorway.01.center.one_shot.full': { variant: 'Center One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.center.one_shot.no_base': { variant: 'Center One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.center.loop.full': { variant: 'Center Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.center.loop.no_base': { variant: 'Center Loop (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.side.one_shot.full': { variant: 'Side One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.side.one_shot.no_base': { variant: 'Side One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.side.loop.full': { variant: 'Side Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.doorway.01.side.loop.no_base': { variant: 'Side Loop (No Base)', minVersion: '1.13.0' },
        },
        'Eskie: Galaxy Background': {
            'eskie.environment.background.galaxy.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.environment.background.galaxy.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: God Ray': {
            'eskie.environment.lighting.god_ray.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.environment.lighting.god_ray.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Portal': {
            'eskie.environment.portal.generic.01.center.one_shot.full': { variant: 'Center One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.center.one_shot.no_base': { variant: 'Center One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.center.loop.full': { variant: 'Center Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.center.loop.no_base': { variant: 'Center Loop (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.side.one_shot.full': { variant: 'Side One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.side.one_shot.no_base': { variant: 'Side One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.side.loop.full': { variant: 'Side Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.generic.01.side.loop.no_base': { variant: 'Side Loop (No Base)', minVersion: '1.13.0' },
        },
        'Eskie: Portal Enter': {
            'eskie.environment.portal.token.enter.01.center': { variant: 'Center', minVersion: '1.13.0' },
            'eskie.environment.portal.token.enter.01.side': { variant: 'Side', minVersion: '1.13.0' },
        },
        'Eskie: Rolling Fog': {
            'eskie.environment.fog.rolling.01.{{color}}.single': { variant: 'Single', minVersion: '1.13.0' },
            'eskie.environment.fog.rolling.01.{{color}}.few': { variant: 'Few', minVersion: '1.13.0' },
        },
        'Eskie: Shine': {
            'eskie.environment.lighting.shine.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Stylized Glow': {
            'eskie.environment.lighting.glow.stylized.circle.01': { variant: 'Circle', minVersion: '1.13.0' },
            'eskie.environment.lighting.glow.stylized.pentagon.01': { variant: 'Pentagon', minVersion: '1.13.0' },
        },
        'Eskie: Tear Portal': {
            'eskie.environment.portal.tear.01.center.one_shot.full': { variant: 'Center One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.center.one_shot.no_base': { variant: 'Center One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.center.loop.full': { variant: 'Center Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.center.loop.no_base': { variant: 'Center Loop (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.side.one_shot.full': { variant: 'Side One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.side.one_shot.no_base': { variant: 'Side One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.side.loop.full': { variant: 'Side Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.tear.01.side.loop.no_base': { variant: 'Side Loop (No Base)', minVersion: '1.13.0' },
        },
        'Eskie: Warp Portal': {
            'eskie.environment.portal.warp.01.center.one_shot.full': { variant: 'Center One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.center.one_shot.no_base': { variant: 'Center One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.center.loop.full': { variant: 'Center Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.center.loop.no_base': { variant: 'Center Loop (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.side.one_shot.full': { variant: 'Side One Shot', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.side.one_shot.no_base': { variant: 'Side One Shot (No Base)', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.side.loop.full': { variant: 'Side Loop', minVersion: '1.13.0' },
            'eskie.environment.portal.warp.01.side.loop.no_base': { variant: 'Side Loop (No Base)', minVersion: '1.13.0' },
        },
        'Eskie: Water Ripples': {
            'eskie.environment.water.ripples.floating.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.environment.water.ripples.floating.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.environment.water.ripples.floating.03': { variant: '03', minVersion: '1.13.0' },
        },
        'Eskie: Web': {
            'eskie.environment.web.01.physical': { variant: '01 Physical', minVersion: '1.13.0' },
            'eskie.environment.web.01.transparent': { variant: '01 Transparent', minVersion: '1.13.0' },
            'eskie.environment.web.02.physical': { variant: '02 Physical', minVersion: '1.13.0' },
            'eskie.environment.web.02.transparent': { variant: '02 Transparent', minVersion: '1.13.0' },
            'eskie.environment.web.03.physical': { variant: '03 Physical', minVersion: '1.13.0' },
            'eskie.environment.web.03.transparent': { variant: '03 Transparent', minVersion: '1.13.0' },
            'eskie.environment.web.04.physical': { variant: '04 Physical', minVersion: '1.13.0' },
            'eskie.environment.web.04.transparent': { variant: '04 Transparent', minVersion: '1.13.0' },
            'eskie.environment.web.05.physical': { variant: '05 Physical', minVersion: '1.13.0' },
            'eskie.environment.web.05.transparent': { variant: '05 Transparent', minVersion: '1.13.0' },
        },
        'Eskie: Wisp': {
            'eskie.environment.wisp.01.{{color}}.single': { variant: 'Single', minVersion: '1.13.0' },
            'eskie.environment.wisp.01.{{color}}.few': { variant: 'Few', minVersion: '1.13.0' },
        },
    },

    'static.fire': {
        'Eskie: Embers': {
            'eskie.burn.embers': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Fire': {
            'eskie.fire.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.fire.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.fire.03': { variant: '03', minVersion: '1.13.0' },
        },
        'Eskie: Fire Dragon': {
            'eskie.fire.fire_dragon.01': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.generic': {
        'Eskie: Air': {
            'eskie.air.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Angel Wings': {
            'eskie.wings.angel.01': { variant: 'Both', minVersion: '1.13.0', color: 'regular' },
            'eskie.wings.one_wing.angel.01': { variant: 'Single', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Bird Wings': {
            'eskie.wings.bird.01': { variant: '01 Both', minVersion: '1.13.0', color: 'regular' },
            'eskie.wings.one_wing.bird.01': { variant: '01 Single', minVersion: '1.13.0', color: 'regular' },
            'eskie.wings.bird.02': { variant: '02 Both', minVersion: '1.13.0', color: 'regular' },
            'eskie.wings.one_wing.bird.02': { variant: '02 Single', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Crashing Sword': {
            'eskie.objects.crashing_weapon.sword': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: D20 Ability Check': {
            'eskie.ui.ability_check.d20.01.roll.default': { variant: 'Roll Default', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.pass': { variant: 'Roll Pass', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.fail': { variant: 'Roll Fail', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.blank': { variant: 'Roll Blank', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.exclamation_mark': { variant: 'Roll Exclamation Mark', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.skull': { variant: 'Roll Skull', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.star': { variant: 'Roll Star', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.strength': { variant: 'Roll Strength', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.dexterity': { variant: 'Roll Dexterity', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.constitution': { variant: 'Roll Constitution', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.intelligence': { variant: 'Roll Intelligence', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.wisdom': { variant: 'Roll Wisdom', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.charisma': { variant: 'Roll Charisma', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.fortitude': { variant: 'Roll Fortitude', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.reflex': { variant: 'Roll Reflex', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.roll.will': { variant: 'Roll Will', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.default': { variant: 'Static Default', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.pass': { variant: 'Static Pass', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.fail': { variant: 'Static Fail', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.blank': { variant: 'Static Blank', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.exclamation_mark': { variant: 'Static Exclamation Mark', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.skull': { variant: 'Static Skull', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.star': { variant: 'Static Star', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.strength': { variant: 'Static Strength', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.dexterity': { variant: 'Static Dexterity', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.constitution': { variant: 'Static Constitution', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.intelligence': { variant: 'Static Intelligence', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.wisdom': { variant: 'Static Wisdom', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.charisma': { variant: 'Static Charisma', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.fortitude': { variant: 'Static Fortitude', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.reflex': { variant: 'Static Reflex', minVersion: '1.13.0' },
            'eskie.ui.ability_check.d20.01.static.will': { variant: 'Static Will', minVersion: '1.13.0' },
        },
        'Eskie: Devil Wings': {
            'eskie.wings.devil.01': { variant: 'Both', minVersion: '1.13.0', color: 'regular' },
            'eskie.wings.one_wing.devil.01': { variant: 'Single', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Rope': {
            'eskie.objects.rope.token.01.physical': { variant: '01 Physical', minVersion: '1.13.0' },
            'eskie.objects.rope.token.01.color': { variant: '01 Color', minVersion: '1.13.0' },
            'eskie.objects.rope.token.02.physical': { variant: '02 Physical', minVersion: '1.13.0' },
            'eskie.objects.rope.token.02.color': { variant: '02 Color', minVersion: '1.13.0' },
        },
        'Eskie: Slice': {
            'eskie.slice.01.color': { variant: 'Color', minVersion: '1.13.0' },
            'eskie.slice.01.white': { variant: 'White', minVersion: '1.13.0' },
            'eskie.slice.01.black': { variant: 'Black', minVersion: '1.13.0' },
        },
        'Eskie: Title Bar Filigree': {
            'eskie.ui.title_bar.filigree.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.ui.title_bar.filigree.02': { variant: '02', minVersion: '1.13.0' },
        },
        'Eskie: Token Trail': {
            'eskie.trail.token.generic.01': { variant: 'Generic 01', minVersion: '1.13.0' },
            'eskie.trail.token.generic.02': { variant: 'Generic 02', minVersion: '1.13.0' },
            'eskie.trail.token.swimming.01': { variant: 'Swimming 01', minVersion: '1.13.0' },
            'eskie.trail.token.swimming.02': { variant: 'Swimming 02', minVersion: '1.13.0' },
        },
        'Eskie: Touch': {
            'eskie.attack.touch.generic.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Velocity': {
            'eskie.velocity.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.velocity.02': { variant: '02', minVersion: '1.13.0' },
        },
    },

    'static.leaves': {
        'Eskie: Leaves': {
            'eskie.nature.leaves.particle.01': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.lightning': {
        'Eskie: Lightning': {
            'eskie.lightning.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.lightning.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.lightning.03': { variant: '03', minVersion: '1.13.0' },
            'eskie.lightning.04': { variant: '04', minVersion: '1.13.0' },
        },
    },

    'static.marker': {
        'Eskie: Reticle': {
            'eskie.crosshair.reticle.generic_01': { variant: '01', minVersion: '1.13.0' },
            'eskie.crosshair.reticle.generic_02': { variant: '02', minVersion: '1.13.0' },
        },
    },

    'static.nature': {
        'Eskie: Flower Particle': {
            'eskie.nature.flower.particle.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Rose': {
            'eskie.nature.flower.rose.01': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.particles': {
        'Eskie: Particle': {
            'eskie.particle.01.one_shot': { variant: '01 One Shot', minVersion: '1.13.0' },
            'eskie.particle.01.loop': { variant: '01 Loop', minVersion: '1.13.0' },
            'eskie.particle.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.particle.03': { variant: '03', minVersion: '1.13.0' },
            'eskie.particle.04': { variant: '04', minVersion: '1.13.0' },
            'eskie.particle.05': { variant: '05', minVersion: '1.13.0' },
            'eskie.particle.06': { variant: '06', minVersion: '1.13.0' },
            'eskie.particle.07': { variant: '07', minVersion: '1.13.0' },
            'eskie.particle.08': { variant: '08', minVersion: '1.13.0' },
        },
        'Eskie: Shooting Star': {
            'eskie.star.shooting_star.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.star.shooting_star.02': { variant: '02', minVersion: '1.13.0', color: 'regular' },
        },
        'Eskie: Star': {
            'eskie.star.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.star.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.star.03': { variant: '03', minVersion: '1.13.0' },
        },
        'Eskie: Twinkling Star': {
            'eskie.star.twinkling_star.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.star.twinkling_star.02': { variant: '02', minVersion: '1.13.0' },
        },
    },

    'static.smoke': {
        'Eskie: Smoke': {
            'eskie.smoke.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.smoke.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.smoke.03': { variant: '03', minVersion: '1.13.0' },
            'eskie.smoke.04': { variant: '04', minVersion: '1.13.0' },
            'eskie.smoke.05': { variant: '05', minVersion: '1.13.0' },
            'eskie.smoke.06': { variant: '06', minVersion: '1.13.0' },
            'eskie.smoke.07': { variant: '07', minVersion: '1.13.0' },
        },
    },

    'static.spell': {
        'Eskie: Void': {
            'eskie.void.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.void.circle.01': { variant: 'Circle 01', minVersion: '1.13.0' },
            'eskie.void.circle.02': { variant: 'Circle 02', minVersion: '1.13.0' },
            'eskie.void.circle.03': { variant: 'Circle 03', minVersion: '1.13.0' },
            'eskie.void.token.01.{{color}}.single': { variant: 'Token 01 Single', minVersion: '1.13.0' },
            'eskie.void.token.01.{{color}}.few': { variant: 'Token 01 Few', minVersion: '1.13.0' },
            'eskie.void.token.02.{{color}}.single': { variant: 'Token 02 Single', minVersion: '1.13.0' },
            'eskie.void.token.02.{{color}}.few': { variant: 'Token 02 Few', minVersion: '1.13.0' },
            'eskie.void.token.03.{{color}}.single': { variant: 'Token 03 Single', minVersion: '1.13.0' },
            'eskie.void.token.03.{{color}}.few': { variant: 'Token 03 Few', minVersion: '1.13.0' },
        },
    },

    'static.symbol': {
        'Eskie: Air Symbol': {
            'eskie.symbol.air.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Bear Symbol': {
            'eskie.symbol.animal.bear': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Constellation': {
            'eskie.symbol.constellation.complete.01.aid': { variant: '01 Aid', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.balance': { variant: '01 Balance', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.death': { variant: '01 Death', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.fire': { variant: '01 Fire', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.flower': { variant: '01 Flower', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.moon': { variant: '01 Moon', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.sun': { variant: '01 Sun', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.twins': { variant: '01 Twins', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.valor': { variant: '01 Valor', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.01.water': { variant: '01 Water', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.aid': { variant: '02 Aid', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.balance': { variant: '02 Balance', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.death': { variant: '02 Death', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.fire': { variant: '02 Fire', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.flower': { variant: '02 Flower', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.moon': { variant: '02 Moon', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.sun': { variant: '02 Sun', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.twins': { variant: '02 Twins', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.valor': { variant: '02 Valor', minVersion: '1.13.0' },
            'eskie.symbol.constellation.complete.02.water': { variant: '02 Water', minVersion: '1.13.0' },
        },
        'Eskie: Constellation Stars': {
            'eskie.symbol.constellation.stars_only.aid': { variant: 'Aid', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.balance': { variant: 'Balance', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.death': { variant: 'Death', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.fire': { variant: 'Fire', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.flower': { variant: 'Flower', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.moon': { variant: 'Moon', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.sun': { variant: 'Sun', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.twins': { variant: 'Twins', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.valor': { variant: 'Valor', minVersion: '1.13.0' },
            'eskie.symbol.constellation.stars_only.water': { variant: 'Water', minVersion: '1.13.0' },
        },
        'Eskie: Constellation Symbol': {
            'eskie.symbol.constellation.symbol_only.01.aid': { variant: '01 Aid', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.balance': { variant: '01 Balance', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.death': { variant: '01 Death', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.fire': { variant: '01 Fire', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.flower': { variant: '01 Flower', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.moon': { variant: '01 Moon', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.sun': { variant: '01 Sun', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.twins': { variant: '01 Twins', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.valor': { variant: '01 Valor', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.01.water': { variant: '01 Water', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.aid': { variant: '02 Aid', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.balance': { variant: '02 Balance', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.death': { variant: '02 Death', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.fire': { variant: '02 Fire', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.flower': { variant: '02 Flower', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.moon': { variant: '02 Moon', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.sun': { variant: '02 Sun', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.twins': { variant: '02 Twins', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.valor': { variant: '02 Valor', minVersion: '1.13.0' },
            'eskie.symbol.constellation.symbol_only.02.water': { variant: '02 Water', minVersion: '1.13.0' },
        },
        'Eskie: Crown Banner': {
            'eskie.symbol.banner.crown.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Dragon Banner': {
            'eskie.symbol.banner.dragon.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Eagle Symbol': {
            'eskie.symbol.animal.eagle': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Elk Symbol': {
            'eskie.symbol.animal.elk': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Evil Face': {
            'eskie.symbol.evil_face.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Eye': {
            'eskie.symbol.eye.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Filigree': {
            'eskie.symbol.filigree.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.symbol.filigree.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.symbol.filigree.03': { variant: '03', minVersion: '1.13.0' },
            'eskie.symbol.filigree.04': { variant: '04', minVersion: '1.13.0' },
            'eskie.symbol.filigree.05': { variant: '05', minVersion: '1.13.0' },
            'eskie.symbol.filigree.06': { variant: '06', minVersion: '1.13.0' },
        },
        'Eskie: Lion Banner': {
            'eskie.symbol.banner.lion.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Poison Skull': {
            'eskie.symbol.skull.poison': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Sword Banner': {
            'eskie.symbol.banner.sword.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Tiger Symbol': {
            'eskie.symbol.animal.tiger': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Tree Banner': {
            'eskie.symbol.banner.tree.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Wolf Symbol': {
            'eskie.symbol.animal.wolf': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'static.vines': {
        'Eskie: Vine': {
            'eskie.nature.vine.normal.01.physical': { variant: 'Normal Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.01.color': { variant: 'Normal Color', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.token.01.physical': { variant: 'Normal Token (Physical)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.token.01.color': { variant: 'Normal Token (Color)', minVersion: '1.13.0' },
            'eskie.nature.vine.rose.01.physical': { variant: 'Rose', minVersion: '1.13.0' },
            'eskie.nature.vine.rose.token.01.physical': { variant: 'Rose Token', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.01.physical': { variant: 'Thorny Physical', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.01.color': { variant: 'Thorny Color', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.token.01.physical': { variant: 'Thorny Token (Physical)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.token.01.color': { variant: 'Thorny Token (Color)', minVersion: '1.13.0' },
        },
    },

    'templatefx.circle': {
        'Eskie: Air Circle': {
            'eskie.air.circle.01.one_shot.{{color}}.radius_10ft': { variant: 'One Shot (10ft)', minVersion: '1.13.0' },
            'eskie.air.circle.01.one_shot.{{color}}.radius_20ft': { variant: 'One Shot (20ft)', minVersion: '1.13.0' },
            'eskie.air.circle.01.one_shot.{{color}}.radius_30ft': { variant: 'One Shot (30ft)', minVersion: '1.13.0' },
            'eskie.air.circle.01.loop.{{color}}.radius_10ft': { variant: 'Loop (10ft)', minVersion: '1.13.0' },
            'eskie.air.circle.01.loop.{{color}}.radius_20ft': { variant: 'Loop (20ft)', minVersion: '1.13.0' },
            'eskie.air.circle.01.loop.{{color}}.radius_30ft': { variant: 'Loop (30ft)', minVersion: '1.13.0' },
        },
        'Eskie: Arrow Shower': {
            'eskie.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_10ft': { variant: 'One Shot (10ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_20ft': { variant: 'One Shot (20ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_30ft': { variant: 'One Shot (30ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.one_shot.{{color}}.radius_60ft': { variant: 'One Shot (60ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_10ft': { variant: 'Loop (10ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_20ft': { variant: 'Loop (20ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_30ft': { variant: 'Loop (30ft)', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.circle.shower.physical.loop.{{color}}.radius_60ft': { variant: 'Loop (60ft)', minVersion: '1.13.0' },
        },
        'Eskie: Poison': {
            'eskie.poison.circle.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Tentacle Ring': {
            'eskie.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_10ft': { variant: 'Physical One Shot (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_20ft': { variant: 'Physical One Shot (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.physical.one_shot.{{color}}.radius_30ft': { variant: 'Physical One Shot (30ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_10ft': { variant: 'Physical Loop (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_20ft': { variant: 'Physical Loop (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.physical.loop.{{color}}.radius_30ft': { variant: 'Physical Loop (30ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.one_shot.{{color}}.radius_10ft': { variant: 'Shadow One Shot (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.one_shot.{{color}}.radius_20ft': { variant: 'Shadow One Shot (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.one_shot.{{color}}.radius_30ft': { variant: 'Shadow One Shot (30ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.loop.{{color}}.radius_10ft': { variant: 'Shadow Loop (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.loop.{{color}}.radius_20ft': { variant: 'Shadow Loop (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.shadow.loop.{{color}}.radius_30ft': { variant: 'Shadow Loop (30ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.one_shot.{{color}}.radius_10ft': { variant: 'Spectral One Shot (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.one_shot.{{color}}.radius_20ft': { variant: 'Spectral One Shot (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.one_shot.{{color}}.radius_30ft': { variant: 'Spectral One Shot (30ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.loop.{{color}}.radius_10ft': { variant: 'Spectral Loop (10ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.loop.{{color}}.radius_20ft': { variant: 'Spectral Loop (20ft)', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.circle.ring.01.spectral.loop.{{color}}.radius_30ft': { variant: 'Spectral Loop (30ft)', minVersion: '1.13.0' },
        },
        'Eskie: Twilight Shower': {
            'eskie.twilight.circle.shower.01.{{color}}.radius_05ft': { variant: '05ft', minVersion: '1.13.0' },
            'eskie.twilight.circle.shower.01.{{color}}.radius_10ft': { variant: '10ft', minVersion: '1.13.0' },
            'eskie.twilight.circle.shower.01.{{color}}.radius_20ft': { variant: '20ft', minVersion: '1.13.0' },
        },
        'Eskie: Vine Circle': {
            'eskie.nature.vine.normal.circle.01.physical.{{color}}.radius_10ft': { variant: 'Normal Physical (10ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.circle.01.physical.{{color}}.radius_20ft': { variant: 'Normal Physical (20ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.circle.01.physical.{{color}}.radius_30ft': { variant: 'Normal Physical (30ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.circle.01.color.{{color}}.radius_10ft': { variant: 'Normal Color (10ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.circle.01.color.{{color}}.radius_20ft': { variant: 'Normal Color (20ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.normal.circle.01.color.{{color}}.radius_30ft': { variant: 'Normal Color (30ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.physical.{{color}}.radius_10ft': { variant: 'Thorny Physical (10ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.physical.{{color}}.radius_20ft': { variant: 'Thorny Physical (20ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.physical.{{color}}.radius_30ft': { variant: 'Thorny Physical (30ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.color.{{color}}.radius_10ft': { variant: 'Thorny Color (10ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.color.{{color}}.radius_20ft': { variant: 'Thorny Color (20ft)', minVersion: '1.13.0' },
            'eskie.nature.vine.thorny.circle.01.color.{{color}}.radius_30ft': { variant: 'Thorny Color (30ft)', minVersion: '1.13.0' },
        },
        'Eskie: Void Circle': {
            'eskie.void.circle.01': { variant: '01', minVersion: '1.13.0' },
            'eskie.void.circle.02': { variant: '02', minVersion: '1.13.0' },
            'eskie.void.circle.03': { variant: '03', minVersion: '1.13.0' },
        },
        'Eskie: Web Circle': {
            'eskie.web.circle.01.physical.{{color}}.radius_10ft': { variant: 'Physical (10ft)', minVersion: '1.13.0' },
            'eskie.web.circle.01.physical.{{color}}.radius_20ft': { variant: 'Physical (20ft)', minVersion: '1.13.0' },
            'eskie.web.circle.01.physical.{{color}}.radius_30ft': { variant: 'Physical (30ft)', minVersion: '1.13.0' },
            'eskie.web.circle.01.transparent.{{color}}.radius_10ft': { variant: 'Transparent (10ft)', minVersion: '1.13.0' },
            'eskie.web.circle.01.transparent.{{color}}.radius_20ft': { variant: 'Transparent (20ft)', minVersion: '1.13.0' },
            'eskie.web.circle.01.transparent.{{color}}.radius_30ft': { variant: 'Transparent (30ft)', minVersion: '1.13.0' },
        },
    },

    'templatefx.cone': {
        'Eskie: Arrow Cone': {
            'eskie.attack.ranged.arrow.cone.thin.physical': { variant: 'Thin', minVersion: '1.13.0' },
            'eskie.attack.ranged.arrow.cone.wide.physical': { variant: 'Wide', minVersion: '1.13.0' },
        },
        'Eskie: Tentacle Cone': {
            'eskie.objects.biological.tentacle.cone.thin.01.physical': { variant: 'Physical Thin', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.cone.wide.01.physical': { variant: 'Physical Wide', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.cone.thin.01.shadow': { variant: 'Shadow Thin', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.cone.wide.01.shadow': { variant: 'Shadow Wide', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.cone.thin.01.spectral': { variant: 'Spectral Thin', minVersion: '1.13.0' },
            'eskie.objects.biological.tentacle.cone.wide.01.spectral': { variant: 'Spectral Wide', minVersion: '1.13.0' },
        },
        'Eskie: Web Cone': {
            'eskie.web.cone.thin.physical': { variant: 'Physical Thin', minVersion: '1.13.0' },
            'eskie.web.cone.wide.physical': { variant: 'Physical Wide', minVersion: '1.13.0' },
            'eskie.web.cone.thin.transparent': { variant: 'Transparent Thin', minVersion: '1.13.0' },
            'eskie.web.cone.wide.transparent': { variant: 'Transparent Wide', minVersion: '1.13.0' },
        },
    },

    'templatefx.ray': {
        'Eskie: Air Ray': {
            'eskie.air.ray.01.one_shot': { variant: '01 One Shot', minVersion: '1.13.0' },
            'eskie.air.ray.01.loop': { variant: '01 Loop', minVersion: '1.13.0' },
            'eskie.air.ray.02.one_shot': { variant: '02 One Shot', minVersion: '1.13.0' },
            'eskie.air.ray.02.loop': { variant: '02 Loop', minVersion: '1.13.0' },
        },
        'Eskie: Arrow Ray': {
            'eskie.attack.ranged.arrow.ray.physical': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Constellation Line': {
            'eskie.star.constellation.line.01': { variant: '01', minVersion: '1.13.0' },
        },
        'Eskie: Lightning Bolt': {
            'eskie.lightning.lightning_bolt': { variant: '01', minVersion: '1.13.0' },
        },
    },

    'templatefx.square': {
        'Eskie: Web Rectangle': {
            'eskie.web.rectangle.01.physical.{{color}}.05x05ft': { variant: 'Physical (05x05ft)', minVersion: '1.13.0' },
            'eskie.web.rectangle.01.physical.{{color}}.10x10ft': { variant: 'Physical (10x10ft)', minVersion: '1.13.0' },
            'eskie.web.rectangle.01.physical.{{color}}.20x20ft': { variant: 'Physical (20x20ft)', minVersion: '1.13.0' },
            'eskie.web.rectangle.01.transparent.{{color}}.05x05ft': { variant: 'Transparent (05x05ft)', minVersion: '1.13.0' },
            'eskie.web.rectangle.01.transparent.{{color}}.10x10ft': { variant: 'Transparent (10x10ft)', minVersion: '1.13.0' },
            'eskie.web.rectangle.01.transparent.{{color}}.20x20ft': { variant: 'Transparent (20x20ft)', minVersion: '1.13.0' },
        },
    },
};

export const ESKIE_AA_MENU_UPDATES: EskieMenuUpdateTables = {
    free: ESKIE_FREE_MENU_UPDATES,
    premium: ESKIE_PREMIUM_MENU_UPDATES,
};
