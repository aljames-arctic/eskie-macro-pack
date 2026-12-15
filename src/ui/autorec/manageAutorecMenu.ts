import { MODULE_ID } from '../../lib/constants.js';
import { log } from '../../lib/logger.js';
import { localize, format } from '../../lib/utils.js';
import { BaseFoundryAdapter } from '../../adapters/foundry/index.js';
import {
    autorecUpdateFormApplication,
    countEmpAutoanimationsEntries,
    uninstallEmpFromAutoAnimations,
} from '../autoanimations/updateMenu.js';
import {
    BlfxAutorecUpdateFormApplication,
    generateBlfxAutorecUpdate,
    countEmpBlfxEntries,
    uninstallEmpFromBlfx,
} from '../blfx/updateMenu.js';
import {
    isBlfxAutorecAvailable,
    isBlfxCustomAutoRecUpdatesEnabled,
    promptEnableBlfxUpdates,
} from '../../adapters/modules/blfx/blfx-module-adapter.js';
import { autorecManager } from '../../adapters/modules/autorec/autorec-module-adapter.js';
import {
    AUTOREC_SYSTEM_CATEGORIES,
    AUTOREC_SYSTEM_DEFINITIONS,
    AutorecSystemCategory,
    getActiveSystemCategory,
    getConfiguredAutorecSystems,
    hasSelectedAutorecSystems,
    normalizeAutorecSystems,
} from '../../adapters/modules/autorec/system-catalog.js';

const foundryPlatform = new BaseFoundryAdapter();

function readSystemsFromForm(form: any, formData?: any): Record<AutorecSystemCategory, boolean> {
    const checkboxes = form?.querySelectorAll?.('input[type="checkbox"][name^="autorecSystem_"]');
    if (checkboxes && checkboxes.length > 0) {
        const raw: Record<string, boolean> = {};
        for (const cb of checkboxes) {
            const cat = String(cb.name).replace('autorecSystem_', '');
            raw[cat] = Boolean(cb.checked);
        }
        return normalizeAutorecSystems(raw);
    }

    const rawData = formData?.object ?? formData ?? {};
    const parsed: Record<string, boolean> = {};
    for (const category of AUTOREC_SYSTEM_CATEGORIES) {
        parsed[category] = Boolean(rawData[`autorecSystem_${category}`]);
    }
    return normalizeAutorecSystems(parsed);
}

/**
 * Modern ApplicationV2 menu for configuring Eskie Macro Pack auto-recognition integrations:
 * selecting game system animation filters, configuring target destinations via dropdown,
 * triggering filtered preset sync submenus, and uninstalling EMP presets from AA and BLFX.
 */
export class ConfigureAutorecApp extends (foundryPlatform.HandlebarsApplicationMixin(foundryPlatform.ApplicationV2) as any) {
    onSelectedCallback?: ((target: string) => Promise<void> | void) | null;

    constructor(options: any = {}) {
        super(options);
        this.onSelectedCallback = options.onSelectedCallback ?? null;
    }

    static DEFAULT_OPTIONS = {
        id: 'empConfigureAutorecMenu',
        classes: ['eskie-world-scripts-form', 'eskie-autorec-destination-app', 'eskie-manage-autorec-app'],
        tag: 'form',
        window: {
            title: 'EMP.configureAutorec.menuTitle'
        },
        position: {
            width: 660,
            height: 'auto'
        },
        form: {
            handler: ConfigureAutorecApp._formHandler,
            closeOnSubmit: true
        }
    };

    static get PARTS() {
        return {
            form: {
                template: `modules/${MODULE_ID}/src/ui/autorec/manageAutorecMenu.html`
            }
        };
    }

    async _prepareContext(_options: any): Promise<any> {
        const isAaActive = Boolean(game.modules?.get('autoanimations')?.active);
        const isBlfxActive = isBlfxAutorecAvailable();

        const activeCount = (isAaActive ? 1 : 0) + (isBlfxActive ? 1 : 0);
        const hasActiveAutorec = activeCount >= 1;
        const hasMultipleAutorec = activeCount >= 2;

        let currentTarget = game.settings?.get(MODULE_ID, 'autorecTarget') ?? 'ask';
        if (currentTarget === 'ask' && !hasMultipleAutorec) {
            if (isAaActive) currentTarget = 'autoanimations';
            else if (isBlfxActive) currentTarget = 'blfx';
            else currentTarget = 'none';
        }

        const configuredSystems = getConfiguredAutorecSystems();
        const activeSystemCategory = getActiveSystemCategory();
        const categoryCounts = autorecManager.getSystemCategoryCounts();
        const systemFilters = AUTOREC_SYSTEM_DEFINITIONS.map((def) => ({
            id: def.id,
            name: localize(def.labelKey, def.fallbackLabel),
            description: localize(def.descriptionKey, def.fallbackDescription),
            icon: def.icon,
            enabled: configuredSystems[def.id],
            count: categoryCounts[def.id] ?? 0,
            isActiveWorldSystem: activeSystemCategory === def.id,
        }));
        const hasSelectedSystems = hasSelectedAutorecSystems(configuredSystems);

        const aaInstalledCount = isAaActive ? (await countEmpAutoanimationsEntries()).total : 0;
        const blfxInstalledCount = isBlfxActive ? countEmpBlfxEntries().total : 0;

        return {
            currentTarget,
            isAaActive,
            isBlfxActive,
            hasActiveAutorec,
            hasMultipleAutorec,
            systemFilters,
            hasSelectedSystems,
            aaInstalledCount,
            blfxInstalledCount,
        };
    }

    _onRender(context: any, options: any): void | Promise<void> {
        (super._onRender as any)?.(context, options);

        // Live visual feedback when toggling system filter switches
        const systemCheckboxes = this.element?.querySelectorAll?.('input[type="checkbox"][name^="autorecSystem_"]') ?? [];
        const noSystemNotice = this.element?.querySelector?.('.eskie-system-filter-empty-note');
        for (const cb of systemCheckboxes) {
            cb.addEventListener('change', () => {
                const card = cb.closest?.('.eskie-system-filter-card');
                if (card) card.classList.toggle('active', Boolean(cb.checked));
                if (noSystemNotice) {
                    const liveSystems = readSystemsFromForm(this.element);
                    noSystemNotice.style.display = hasSelectedAutorecSystems(liveSystems) ? 'none' : '';
                }
            });
        }

        // Sync AA submenu button handler
        const syncAaBtn = this.element?.querySelector('button[name="syncAa"]');
        syncAaBtn?.addEventListener('click', async (event: any) => {
            event.preventDefault();
            const selectedSystems = readSystemsFromForm(this.element);
            if (game.settings?.settings?.has?.(`${MODULE_ID}.autorecSystems`) || game.settings?.set) {
                try {
                    await game.settings.set(MODULE_ID, 'autorecSystems', selectedSystems);
                } catch (err) {
                    log.debug('Could not persist autorecSystems before AA sync:', err);
                }
            }
            if (!hasSelectedAutorecSystems(selectedSystems)) {
                ui.notifications.warn(localize(
                    'EMP.configureAutorec.noSystemsSelectedWarn',
                    'Select at least one game system before syncing animations.'
                ));
                return;
            }
            const filteredMenu = autorecManager.buildFilteredAutoanimationsMenu({ selectedSystems });
            new autorecUpdateFormApplication(filteredMenu).render(true);
        });

        // Uninstall EMP effects from AA button handler
        const uninstallAaBtn = this.element?.querySelector('button[name="uninstallAa"]');
        uninstallAaBtn?.addEventListener('click', async (event: any) => {
            event.preventDefault();
            const { total } = await countEmpAutoanimationsEntries();
            if (total === 0) {
                ui.notifications.info(localize(
                    'EMP.configureAutorec.uninstallAaNone',
                    'No Eskie Macro Pack presets were found in Automated Animations.'
                ));
                return;
            }

            const choice = await foundryPlatform.buttonDialog({
                title: localize('EMP.configureAutorec.uninstallAaConfirmTitle', 'Uninstall EMP Effects from Automated Animations'),
                content: `<p>${format(
                    'EMP.configureAutorec.uninstallAaConfirmBody',
                    { count: total },
                    `Remove ${total} Eskie Macro Pack preset(s) from Automated Animations? Custom presets and presets from other modules will not be affected.`
                )}</p>`,
                buttons: [
                    { label: localize('EMP.configureAutorec.uninstallConfirmButton', 'Uninstall'), value: 'confirm' },
                    { label: localize('EMP.updateMenu.cancelButton', 'Cancel'), value: 'cancel' },
                ],
            });
            if (choice !== 'confirm') return;

            const { removedCount } = await uninstallEmpFromAutoAnimations();
            ui.notifications.info(format(
                'EMP.configureAutorec.uninstallAaDone',
                { count: removedCount },
                `Removed ${removedCount} Eskie Macro Pack preset(s) from Automated Animations.`
            ));
            this.render(true);
        });

        // Sync BLFX submenu button handler
        const syncBlfxBtn = this.element?.querySelector('button[name="syncBlfx"]');
        syncBlfxBtn?.addEventListener('click', async (event: any) => {
            event.preventDefault();
            const selectedSystems = readSystemsFromForm(this.element);
            if (game.settings?.settings?.has?.(`${MODULE_ID}.autorecSystems`) || game.settings?.set) {
                try {
                    await game.settings.set(MODULE_ID, 'autorecSystems', selectedSystems);
                } catch (err) {
                    log.debug('Could not persist autorecSystems before BLFX sync:', err);
                }
            }
            if (!hasSelectedAutorecSystems(selectedSystems)) {
                ui.notifications.warn(localize(
                    'EMP.configureAutorec.noSystemsSelectedWarn',
                    'Select at least one game system before syncing animations.'
                ));
                return;
            }
            const filteredRegistry = autorecManager.buildFilteredBlfxRegistry({ selectedSystems });
            const { missingEntries, updatedEntries, customEntries } = await generateBlfxAutorecUpdate(filteredRegistry);
            const hasChanges = Boolean(missingEntries.length || updatedEntries.length || customEntries.length);
            if (hasChanges && !isBlfxCustomAutoRecUpdatesEnabled()) {
                await promptEnableBlfxUpdates();
                return;
            }
            new BlfxAutorecUpdateFormApplication(filteredRegistry).render(true);
        });

        // Uninstall EMP effects from BLFX button handler
        const uninstallBlfxBtn = this.element?.querySelector('button[name="uninstallBlfx"]');
        uninstallBlfxBtn?.addEventListener('click', async (event: any) => {
            event.preventDefault();
            const { total } = countEmpBlfxEntries();
            if (total === 0) {
                ui.notifications.info(localize(
                    'EMP.configureAutorec.uninstallBlfxNone',
                    'No Eskie Macro Pack presets were found in Boss Loot FX.'
                ));
                return;
            }

            const choice = await foundryPlatform.buttonDialog({
                title: localize('EMP.configureAutorec.uninstallBlfxConfirmTitle', 'Uninstall EMP Effects from Boss Loot FX'),
                content: `<p>${format(
                    'EMP.configureAutorec.uninstallBlfxConfirmBody',
                    { count: total },
                    `Remove ${total} Eskie Macro Pack preset(s) from Boss Loot FX? Custom presets and presets from other modules will not be affected.`
                )}</p>`,
                buttons: [
                    { label: localize('EMP.configureAutorec.uninstallConfirmButton', 'Uninstall'), value: 'confirm' },
                    { label: localize('EMP.updateMenu.cancelButton', 'Cancel'), value: 'cancel' },
                ],
            });
            if (choice !== 'confirm') return;

            const { removedCount } = await uninstallEmpFromBlfx();
            ui.notifications.info(format(
                'EMP.configureAutorec.uninstallBlfxDone',
                { count: removedCount },
                `Removed ${removedCount} Eskie Macro Pack preset(s) from Boss Loot FX.`
            ));
            this.render(true);
        });

        // Cancel/Close button handler
        const cancelBtn = this.element?.querySelector('button[name="cancel"]');
        cancelBtn?.addEventListener('click', (event: any) => {
            event.preventDefault();
            this.close();
        });
    }

    static async _formHandler(this: any, event: any, form: any, formData: any) {
        const isCancel = event?.submitter && event.submitter.name === 'cancel';
        if (isCancel) return;

        const selectedSystems = readSystemsFromForm(form, formData);
        if (game.settings) {
            await game.settings.set(MODULE_ID, 'autorecSystems', selectedSystems);
            log.info('Autorec game system filters saved.');
        }

        const rawData = formData?.object ?? formData;
        const target = rawData?.autorecTarget
            ?? form?.querySelector?.('select[name="autorecTarget"]')?.value
            ?? form?.querySelector?.('input[name="autorecTarget"]:checked')?.value;

        if (target && game.settings) {
            await game.settings.set(MODULE_ID, 'autorecTarget', target);
            log.info(`Autorec integration destination updated: "${target}"`);
        }

        const msg = localize('EMP.configureAutorec.savedNotify', 'Auto-recognition settings saved.');
        ui.notifications.info(msg);

        const appInstance = this;
        if (appInstance?.onSelectedCallback && target) {
            await appInstance.onSelectedCallback(target);
        }
    }
}

export {
    ConfigureAutorecApp as ConfigureAutorecFormApplication,
    ConfigureAutorecApp as ConfigureAutorecDialog,
    ConfigureAutorecApp as ManageAutorecApp,
    ConfigureAutorecApp as ManageAutorecFormApplication,
    ConfigureAutorecApp as ManageAutorecDialog,
    ConfigureAutorecApp as AutorecDestinationDialog,
    ConfigureAutorecApp as destinationDialog
};
