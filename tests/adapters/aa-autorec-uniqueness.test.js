import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';

import '../../src/animation/index.js';
import { adapter } from '../../src/adapters/index.js';
import {
    AutoanimationsModuleAdapter,
    AA_ACTION_MENUS,
    AA_ALL_MENUS,
    normalizeAutorecLabel,
} from '../../src/adapters/modules/autoanimations/autoanimations-module-adapter.js';
import { generateAutorecUpdate } from '../../src/ui/autoanimations/updateMenu.js';

test('EMP global AA registry has zero duplicate normalized labels across all action menus and within aefx', () => {
    const aaMenu = adapter.autorec.aa.menu;

    // 1. No duplicates across all 6 item/action menus (AA searches all of them together)
    const seenActionLabels = new Map();
    const actionDuplicates = [];
    for (const menuKey of AA_ACTION_MENUS) {
        for (const entry of (aaMenu[menuKey] ?? [])) {
            const norm = normalizeAutorecLabel(entry.label);
            assert.ok(norm.length > 0, `Empty label found in AA menu '${menuKey}'`);
            if (seenActionLabels.has(norm)) {
                const prev = seenActionLabels.get(norm);
                actionDuplicates.push(`"${entry.label}" (${menuKey}) collides with "${prev.label}" (${prev.menuKey})`);
            } else {
                seenActionLabels.set(norm, { menuKey, label: entry.label });
            }
        }
    }
    assert.deepEqual(
        actionDuplicates,
        [],
        `Duplicate AA action-menu Global Autorec labels detected:\n${actionDuplicates.join('\n')}`
    );

    // 2. No duplicates within aefx
    const seenAefxLabels = new Map();
    const aefxDuplicates = [];
    for (const entry of (aaMenu.aefx ?? [])) {
        const norm = normalizeAutorecLabel(entry.label);
        assert.ok(norm.length > 0, 'Empty label found in AA menu "aefx"');
        if (seenAefxLabels.has(norm)) {
            aefxDuplicates.push(`"${entry.label}" collides with "${seenAefxLabels.get(norm)}"`);
        } else {
            seenAefxLabels.set(norm, entry.label);
        }
    }
    assert.deepEqual(
        aefxDuplicates,
        [],
        `Duplicate AA aefx Global Autorec labels detected:\n${aefxDuplicates.join('\n')}`
    );
});

test('AutoanimationsModuleAdapter.register prevents same-menu and cross-action-menu duplicate labels (case- and space-insensitive)', async () => {
    const aa = new AutoanimationsModuleAdapter({
        melee: [],
        range: [],
        ontoken: [],
        templatefx: [],
        preset: [],
        aura: [],
        aefx: [],
    });

    await aa.register('eldritchBlast', 'ranged-target', 'eskie.effect.eldritchBlast', {}, '0.0.1', 'Eldritch Blast');
    // Case/space variant in same menu replaces in-place
    await aa.register('eldritchBlastAlt', 'ranged-target', 'eskie.effect.eldritchBlast', {}, '0.0.2', 'eldritchblast');
    assert.equal(aa.menu.range.length, 1);
    assert.equal(aa.menu.range[0].metaData.version, '0.0.2');

    // Registering the same normalized label in a different action menu replaces the old action-menu entry
    await aa.register('eldritchBlastToken', 'token', 'eskie.effect.eldritchBlast', {}, '0.0.3', 'Eldritch Blast');
    assert.equal(aa.menu.range.length, 0, 'stale entry in range must be removed when moving to ontoken');
    assert.equal(aa.menu.ontoken.length, 1);
    assert.equal(aa.menu.ontoken[0].metaData.version, '0.0.3');

    // Registering the same label in aefx (separate Active Effects hook) does not remove the action-menu entry
    await aa.register('eldritchBlastEffect', 'effect', 'eskie.effect.eldritchBlast', {}, '0.0.1', 'Eldritch Blast');
    assert.equal(aa.menu.ontoken.length, 1);
    assert.equal(aa.menu.aefx.length, 1);
});

test('generateAutorecUpdate detects cross-menu custom conflicts, migrates cross-menu EMP entries, and outputs zero duplicates', async () => {
    const origGet = game.settings.get;

    const existingMenus = {
        melee: [],
        range: [],
        ontoken: [
            // Non-EMP custom entry colliding across tabs with incoming range entry (different case/spacing)
            { id: 'custom-1', label: 'eldritchblast', metaData: { name: 'Custom User', version: '1.0.0' } },
            // Stale EMP entry that moved from ontoken -> templatefx
            { id: 'emp-old-1', label: 'Gravity Fissure', metaData: { name: 'Eskie Macro Pack', version: '0.0.1' } },
        ],
        templatefx: [],
        preset: [],
        aura: [],
        aefx: [],
    };

    game.settings.get = (_mod, key) => {
        if (key === 'aaAutorec') return { version: '5' };
        const menuName = String(key).replace('aaAutorec-', '');
        return existingMenus[menuName] ?? [];
    };

    try {
        const incoming = {
            melee: [],
            range: [
                { id: 'emp-eb-1', label: 'Eldritch Blast', metaData: { name: 'Eskie Macro Pack', version: '0.0.1' } },
                // Duplicate incoming label in another action menu must be skipped
                { id: 'emp-gf-dup', label: 'gravity fissure', metaData: { name: 'Eskie Macro Pack', version: '0.0.1' } },
            ],
            ontoken: [],
            templatefx: [
                { id: 'emp-gf-new', label: 'Gravity Fissure', metaData: { name: 'Eskie Macro Pack', version: '0.0.2' } },
            ],
            preset: [],
            aura: [],
            aefx: [],
        };

        const result = await generateAutorecUpdate(incoming);

        // 1. Custom entry in ontoken blocked incoming Eldritch Blast in range -> zero duplicates
        assert.equal(result.newSettings.range.some((e) => normalizeAutorecLabel(e.label) === 'eldritchblast'), false);
        assert.equal(result.newSettings.ontoken.some((e) => e.id === 'custom-1'), true);
        assert.equal(result.customEntriesList.some((e) => e.id === 'custom-1'), true);

        // 2. Duplicate incoming Gravity Fissure across range & templatefx produced only ONE entry across all action menus
        const allActionEntries = AA_ACTION_MENUS.flatMap((m) => result.newSettings[m] ?? []);
        const gfEntries = allActionEntries.filter((e) => normalizeAutorecLabel(e.label) === 'gravityfissure');
        assert.equal(gfEntries.length, 1, 'Gravity Fissure must appear at most once across all AA action menus');

        // 3. Global uniqueness invariant across all action menus in generated newSettings
        const seen = new Set();
        for (const m of AA_ACTION_MENUS) {
            for (const entry of (result.newSettings[m] ?? [])) {
                const norm = normalizeAutorecLabel(entry.label);
                assert.equal(seen.has(norm), false, `Duplicate normalized label "${norm}" in generated AA newSettings`);
                seen.add(norm);
            }
        }
        assert.ok(AA_ALL_MENUS.every((m) => Array.isArray(result.newSettings[m])));
    } finally {
        game.settings.get = origGet;
    }
});
