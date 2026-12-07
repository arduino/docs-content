const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');
const { CONFIG, capture, suppressToasts, dismissToasts } = require('../core/capture');
const {
    ensureBoardSelected, goToApps, dismissAnyOpenModals, stopRunningAppIfAny,
    closeConsole, openAppActionsMenu, closeDialog,
} = require('../core/app-lab');

async function cleanupExistingAwesomeApp(page) {
    await dismissAnyOpenModals(page);
    const myAppsButton = page.locator('#my-apps a');
    await goToApps(page);
    if (await myAppsButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await page.locator('div[class*="app-link"]').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(1000);

        const existingApp = page.locator('div[class*="app-link"]').filter({ hasText: /AwesomeApp/i }).first();
        if (await existingApp.isVisible().catch(() => false)) {
            console.log('Removing previous AwesomeApp instance...');
            await existingApp.click().catch(() => {});
            const settingsTrigger = page.locator('div[class*="app-actions"] button').first();
            await settingsTrigger.waitFor({ state: 'visible', timeout: 15000 });
            await settingsTrigger.click({ force: true });
            await page.waitForTimeout(500);
            const deleteMenuItem = page.locator('[role="menuitem"]').filter({ hasText: /Delete/i }).first();
            await deleteMenuItem.waitFor({ state: 'visible', timeout: 5000 });
            await deleteMenuItem.click({ force: true });
            await page.waitForTimeout(500);
            const confirmDelete = page.locator('[role="dialog"] button[type="submit"]').filter({ hasText: /Delete/i }).first();
            await confirmDelete.waitFor({ state: 'visible', timeout: 5000 });
            await confirmDelete.click({ force: true });
            await dismissToasts(page);
            await page.waitForTimeout(2000);
            await myAppsButton.click({ force: true }).catch(() => {});
            await page.waitForTimeout(1000);
        }
    }
}

async function createAwesomeApp(page) {
    await goToApps(page);

    // Open create app dialog
    const createAppDropdown = page.locator('button').filter({ hasText: /Create new app|Create App/i }).first();
    await createAppDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await createAppDropdown.click({ force: true });
    await page.waitForTimeout(300);
    const createAppMenuItem = page.locator('[role="menuitem"]').filter({ hasText: /Create/i }).first();
    if (await createAppMenuItem.isVisible({ timeout: 2000 }).catch(() => false)) {
        await createAppMenuItem.click({ force: true });
        await page.waitForTimeout(500);
    }

    // Fill dialog
    const nameInput = page.locator('[role="dialog"] input[type="text"]').or(page.getByRole('textbox')).first();
    await nameInput.waitFor({ state: 'visible', timeout: 10000 });
    await nameInput.fill('AwesomeApp');

    // Emoji picker - select rocket emoji (react-aria Button requires real click without force:true)
    const emojiButton = page.locator('[role="dialog"] button[class*="emoji-picker-button"]').or(page.locator('button[class*="emoji-picker-button"]')).first();
    if (await emojiButton.isVisible({ timeout: 1000 }).catch(() => false)) {
        console.log('Selecting rocket emoji for AwesomeApp...');
        await emojiButton.click().catch(() => {});
        await page.waitForTimeout(500);

        // Attempt to use search input
        const searchInput = page.locator('input.epr-search, input[placeholder*="Search"]').first();
        if (await searchInput.isVisible({ timeout: 500 }).catch(() => false)) {
            await searchInput.fill('rocket');
            await page.waitForTimeout(1000);
            const rocketEmoji = page.locator('button[aria-label*="rocket"]').or(page.getByRole('button', { name: /rocket/i })).or(page.locator('button[data-unified*="1f680"]')).first();
            if (await rocketEmoji.isVisible({ timeout: 1000 }).catch(() => false)) {
                await rocketEmoji.click().catch(() => {});
                await page.waitForTimeout(500);
            }
        } else {
            const eprBody = page.locator('.epr-body, [class*="emoji-scroll"]').first();
            await eprBody.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
            const rocketEmoji = page.locator('.epr-main button[data-unified*="1f680"], .epr-main button[aria-label*="rocket" i]').first();
            if (!(await rocketEmoji.isVisible({ timeout: 300 }).catch(() => false))) {
                const travelPlacesTab = page.locator('.epr-category-nav button[data-name="travel_places"], button[aria-label*="Travel" i]').first();
                if (await travelPlacesTab.isVisible({ timeout: 1000 }).catch(() => false)) {
                    await travelPlacesTab.click().catch(() => {});
                    await page.waitForTimeout(600);
                }
            }
            if (await rocketEmoji.isVisible({ timeout: 500 }).catch(() => false)) {
                await rocketEmoji.click().catch(() => {});
                await page.waitForTimeout(400);
            } else if (await eprBody.isVisible().catch(() => false)) {
                for (let i = 0; i < 35; i++) {
                    if (await rocketEmoji.count() > 0 && await rocketEmoji.isVisible().catch(() => false)) {
                        await rocketEmoji.click().catch(() => {});
                        await page.waitForTimeout(400);
                        break;
                    }
                    await eprBody.evaluate(el => el.scrollBy(0, 140)).catch(() => {});
                    await page.waitForTimeout(150);
                }
            }
        }
        await page.evaluate(() => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        }).catch(() => {});
    }

    if (await page.locator('.epr-main').isVisible({ timeout: 200 }).catch(() => false)) {
        await page.locator('[role="dialog"] input[type="text"]').first().click({ force: true }).catch(() => {});
        await page.waitForTimeout(200);
    }
    const createDialog = page.locator('[role="dialog"]').filter({ has: page.getByRole('button', { name: /^Create new( app)?$/i }) }).first();
    const confirmCreateBtn = createDialog.getByRole('button', { name: /^Create new( app)?$/i }).last();
    await confirmCreateBtn.click();
    await dismissToasts(page);
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    await page.locator('div[class*="app-actions"]').first().waitFor({ state: 'visible', timeout: 15000 });
}

// Ensures python/main.py and sketch/sketch.ino are opened in the exact tab order: README.md, main.py, sketch.ino, with main.py active.
async function ensureEditorTabs(page, populateSketch = false) {
    const pythonFolder = page.locator('div[role="treeitem"]').filter({ hasText: /^python$/i }).first();
    const sketchFolder = page.locator('div[role="treeitem"]').filter({ hasText: /^sketch$/i }).first();
    const mainPyFile = page.locator('div[role="treeitem"]').filter({ hasText: /main\.py/i }).first();
    const sketchFile = page.locator('div[role="treeitem"]').filter({ hasText: /sketch\.ino/i }).first();
    const tabsList = page.locator('ul[class*="tabs-list"]');
    const mainPyTab = tabsList.locator('[data-file-id*="main.py"]').first();
    const sketchTab = tabsList.locator('[data-file-id*="sketch.ino"]').first();
    const editorInput = page.getByRole('textbox').first();

    if (!(await mainPyFile.isVisible({ timeout: 500 }).catch(() => false)) && await pythonFolder.isVisible({ timeout: 1000 }).catch(() => false)) {
        await pythonFolder.click({ force: true }).catch(() => {});
        await mainPyFile.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    }
    if (!(await sketchFile.isVisible({ timeout: 500 }).catch(() => false)) && await sketchFolder.isVisible({ timeout: 1000 }).catch(() => false)) {
        await sketchFolder.click({ force: true }).catch(() => {});
        await sketchFile.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    }

    // 1. Open and pin main.py first (so it sits immediately after README.md, not in preview mode)
    const mainIsPreview = await mainPyTab.evaluate(el => Array.from(el.classList).some(c => c.includes('preview'))).catch(() => false);
    if (!(await mainPyTab.isVisible({ timeout: 500 }).catch(() => false)) || mainIsPreview) {
        if (await mainPyFile.isVisible({ timeout: 1000 }).catch(() => false)) {
            await mainPyFile.dblclick({ force: true }).catch(() => {});
            await mainPyTab.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(400);
        }
    }

    // 2. Open and pin sketch.ino second (so it sits after main.py)
    const sketchIsPreview = await sketchTab.evaluate(el => Array.from(el.classList).some(c => c.includes('preview'))).catch(() => false);
    if (populateSketch || !(await sketchTab.isVisible({ timeout: 500 }).catch(() => false)) || sketchIsPreview) {
        if (await sketchFile.isVisible({ timeout: 1000 }).catch(() => false)) {
            await sketchFile.dblclick({ force: true }).catch(() => {});
            await sketchTab.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(400);
            if (populateSketch) {
                const sketchPath = path.join(__dirname, '../sketch.ino');
                if (fs.existsSync(sketchPath)) {
                    const sketchCode = fs.readFileSync(sketchPath, 'utf8');
                    await editorInput.focus().catch(() => {});
                    await page.keyboard.press('ControlOrMeta+A').catch(() => {});
                    await page.keyboard.insertText(sketchCode).catch(() => {});
                    await expect(sketchTab.locator('[class*="tab-unsaved"]')).toBeHidden({ timeout: 5000 }).catch(() => {});
                    await page.waitForTimeout(300);
                }
            }
        }
    }

    // 3. Verify tab order is main.py before sketch.ino; if reversed, close sketch.ino and re-open it after main.py
    const orderOk = await tabsList.evaluate(ul => {
        const ids = Array.from(ul.querySelectorAll('[data-file-id]')).map(el => el.getAttribute('data-file-id') || '');
        const m = ids.findIndex(id => id.includes('main.py'));
        const s = ids.findIndex(id => id.includes('sketch.ino'));
        return m !== -1 && s !== -1 && m < s;
    }).catch(() => true);
    if (!orderOk && await sketchFile.isVisible({ timeout: 1000 }).catch(() => false)) {
        const closeSketchBtn = sketchTab.locator('button[aria-label="Close"], button[title="Close"]').first();
        if (await closeSketchBtn.isVisible({ timeout: 500 }).catch(() => false)) {
            await closeSketchBtn.click({ force: true }).catch(() => {});
            await sketchTab.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(300);
        }
        if (!(await mainPyTab.isVisible({ timeout: 500 }).catch(() => false)) && await mainPyFile.isVisible({ timeout: 1000 }).catch(() => false)) {
            await mainPyFile.dblclick({ force: true }).catch(() => {});
            await mainPyTab.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(400);
        }
        await sketchFile.dblclick({ force: true }).catch(() => {});
        await sketchTab.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(400);
    }

    // 4. Focus main.py in both the file tree and the tab bar
    if (await mainPyFile.isVisible({ timeout: 1000 }).catch(() => false)) {
        await mainPyFile.click({ force: true }).catch(() => {});
        await page.waitForTimeout(200);
    }
    if (await mainPyTab.isVisible({ timeout: 1000 }).catch(() => false)) {
        await mainPyTab.click({ force: true }).catch(() => {});
        await page.waitForTimeout(300);
    }
}

// Recreates AwesomeApp with main.py and sketch.ino so every step gets a clean App.
async function resetAwesomeApp(page) {
    await cleanupExistingAwesomeApp(page);
    await createAwesomeApp(page);
    await ensureEditorTabs(page, true);
}

// Adds a Brick from the inline Editor sidebar Bricks panel (0.13+) and returns to the Files view with the Brick open in the editor.
async function addBrickToAwesomeApp(page, brickNamePattern, addButtonNamePattern) {
    const brickRowInFiles = page.locator('#side').getByText(brickNamePattern).first();
    if (await brickRowInFiles.isVisible({ timeout: 1000 }).catch(() => false)) {
        await brickRowInFiles.click({ force: true });
        await page.waitForTimeout(500);
        return;
    }

    await page.locator('button[aria-label="Add Brick" i]').first().click({ force: true });
    await page.waitForTimeout(600);

    // 0.13+ inline Bricks panel in #side: search and click the Brick's Add button
    const addBtn = page.locator('#side').getByRole('button', { name: addButtonNamePattern }).first();
    if (!(await addBtn.isVisible({ timeout: 2000 }).catch(() => false))) {
        const searchInput = page.locator('#side input[type="search"], #side input[placeholder*="Search" i]').first();
        if (await searchInput.isVisible({ timeout: 2000 }).catch(() => false)) {
            const query = brickNamePattern.source.replace(/[\^$\\().*+?[\]|]/g, ' ').trim().split(/\s+/).slice(0, 3).join(' ');
            await searchInput.fill(query);
            await page.waitForTimeout(500);
        }
    }
    await addBtn.waitFor({ state: 'visible', timeout: 10000 });
    await addBtn.click({ force: true });
    await page.waitForTimeout(1500);

    // Switch Editor sidebar back to Files view so the added Brick appears in the Bricks list
    const filesNavButton = page.locator('nav[aria-label="Editor sidebar" i] button[aria-label="Files" i]').first();
    if (await filesNavButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await filesNavButton.click({ force: true });
        await page.waitForTimeout(500);
    }

    const addedBrickRow = page.locator('#side').getByText(brickNamePattern).first();
    await addedBrickRow.waitFor({ state: 'visible', timeout: 10000 });
    await addedBrickRow.click({ force: true });
    await page.waitForTimeout(800);
}

// Opens AwesomeApp in the editor, recreating it if missing or if a previous step added a Brick, and ensures main.py and sketch.ino tabs are open.
async function openAwesomeApp(page) {
    await dismissAnyOpenModals(page);
    await goToApps(page);
    const existingApp = page.locator('div[class*="app-link"]').filter({ hasText: /AwesomeApp/i }).first();
    if (await existingApp.isVisible({ timeout: 3000 }).catch(() => false)) {
        await existingApp.click({ force: true });
        await page.locator('div[class*="app-actions"]').first().waitFor({ state: 'visible', timeout: 15000 });
    } else {
        await resetAwesomeApp(page);
        return;
    }
    await page.waitForTimeout(1500);
    await closeConsole(page);

    const noBricksEmpty = page.locator('#side').getByText('No Bricks added yet', { exact: true }).first();
    if (!(await noBricksEmpty.isVisible({ timeout: 1000 }).catch(() => false))) {
        await resetAwesomeApp(page);
        return;
    }

    await ensureEditorTabs(page, false);
}

module.exports = async function runAppLabFlow(page, outDir, options = {}) {
    const { step = 'all' } = options;

    // 1. Initial State Preparation
    await ensureBoardSelected(page);
    await dismissAnyOpenModals(page);
    await stopRunningAppIfAny(page);
    await suppressToasts(page);

    // ==========================================
    // LOCATORS
    // ==========================================
    const statusbar = page.locator('footer[class*="footer-bar"]').last();
    const boardSwitchControl = page.locator('[class*="_selected-board"]').last().locator('..');
    const openTerminalButton = page.locator('button[aria-label*="Connect to the board"]').first();
    const systemStatus = page.locator('div[class*="_footer-section--center"]').first();
    const notificationsButton = page.locator('div[class*="notification-icon-container"]').last();
    // The network button is labeled with the connected SSID, so match its icon-button shape instead.
    const networkButton = statusbar.locator('div[class*="footer-section--right"] button[class*="_icon-button_"]').first();
    const agentModeButton = statusbar.locator('div[class*="ai-assistant-entry"] button, button[aria-label="Agent mode" i], button[aria-label="Editor mode" i]').first();

    // Navigation rows
    const myAppsButton = page.locator('#my-apps a');
    const inspirationsButton = page.locator('#inspirations a');
    const examplesButton = page.locator('#examples a');
    const learnButton = page.locator('#resources a');
    const bricksButton = page.locator('#bricks a');
    const settingsButton = page.locator('button[aria-label="Settings"]').first();
    const accountButton = page.locator('button[aria-label="Account"]').first();
    const settingsBackButton = page.getByRole('button', { name: 'Settings' }).first();

    const sidebar = page.locator('nav, aside, div[class*="side-panel"], div[class*="sidebar"]').first();

    // ==========================================
    // STEP: BOARD SHELL (TERMINAL)
    // ==========================================
    if (step === 'terminal') {
        console.log('\n--- Step: Board Shell (Terminal) ---');
        await capture(page, 'statusbar-terminal-hl.png', outDir, {
            highlight: [
                { locators: openTerminalButton, label: 'SHELL', labelSide: 'top', connectorSide: 'top' }
            ],
            percentage: 'bottom 25%'
        });
    }

    // ==========================================
    // STEP: NAVIGATION & STATUS BAR
    // ==========================================
    if (step === 'all' || step === 'navigation') {
        console.log('\n--- Step: Navigation & Status Bar ---');
        
        try {
            await capture(page, 'config/board-selection.png', outDir, { percentage: 'top 75%' });
        } catch (e) {
            console.log('Board selection screenshot skipped.');
        }

        try {
            await capture(page, 'sidebar-hl.png', outDir, { highlight: sidebar, insetHighlight: true });
        } catch (e) {
            console.log('Full sidebar highlight skipped.');
        }

        // 1. Full sidebar with top group outlined (no labels) and bottom items labeled
        await capture(page, 'navigation/sidebar-icons-hl.png', outDir, {
            highlight: [
                { locators: [myAppsButton, inspirationsButton, examplesButton, learnButton, bricksButton] },
                { 
                    locators: accountButton, 
                    label: 'ACCOUNT', 
                    labelSide: 'right', 
                    connectorSide: 'right',
                    fixedY: 575,
                    connectorMidX: 100
                },
                { 
                    locators: settingsButton, 
                    label: 'SETTINGS', 
                    labelSide: 'right', 
                    connectorSide: 'right',
                    alignVertical: true
                }
            ]
        });

        // 2. Subset: Top navigation options only (single border, no labels)
        await capture(page, 'navigation/sidebar-nav-hl.png', outDir, {
            highlight: [
                { locators: [myAppsButton, inspirationsButton, examplesButton, learnButton, bricksButton] }
            ]
        });

        // 3. Subset: Bottom options only (Account and Settings, single border, no labels)
        await capture(page, 'navigation/sidebar-settings-account-hl.png', outDir, {
            highlight: [
                { locators: [accountButton, settingsButton] }
            ]
        });

        await capture(page, 'navigation/sidebar-icons-hl-crop.png', outDir, {
            highlight: [
                { locators: [myAppsButton, inspirationsButton, examplesButton, learnButton, bricksButton] },
                { 
                    locators: accountButton, 
                    label: 'ACCOUNT', 
                    labelSide: 'right', 
                    connectorSide: 'right',
                    fixedY: 575,
                    connectorMidX: 100
                },
                { 
                    locators: settingsButton, 
                    label: 'SETTINGS', 
                    labelSide: 'right', 
                    connectorSide: 'right',
                    alignVertical: true
                }
            ],
            percentage: 'left 40%'
        });

        await capture(page, 'statusbar-hl.png', outDir, { highlight: statusbar, insetHighlight: true });
        await capture(page, 'statusbar-board-hl.png', outDir, { highlight: boardSwitchControl, insetHighlight: false, percentage: 'bottom 115px' });
        await capture(page, 'statusbar-terminal-hl.png', outDir, { highlight: openTerminalButton, insetHighlight: false, percentage: 'bottom 115px' });
        await capture(page, 'statusbar-status-hl.png', outDir, { highlight: systemStatus, insetHighlight: false, percentage: 'bottom 115px' });
        await capture(page, 'statusbar-notifications-hl.png', outDir, { highlight: notificationsButton, insetHighlight: false, percentage: 'bottom 115px' });
        await capture(page, 'statusbar-network-hl.png', outDir, { highlight: networkButton, insetHighlight: false, percentage: 'bottom 115px' });
        await capture(page, 'statusbar-agent-mode-hl.png', outDir, { highlight: agentModeButton, insetHighlight: false, percentage: 'bottom 115px' });

        await capture(page, 'statusbar-controls-hl.png', outDir, {
            highlight: [
                { locators: boardSwitchControl, label: 'BOARD', labelSide: 'top', connectorSide: 'top' },
                { locators: openTerminalButton, label: 'TERMINAL', labelSide: 'top', connectorSide: 'top' },
                { locators: systemStatus, label: 'STATUS', labelSide: 'top', connectorSide: 'top' },
                { locators: notificationsButton, label: 'NOTIFICATIONS', labelSide: 'top', connectorSide: 'top' },
                { locators: networkButton, label: 'NETWORK', labelSide: 'top', connectorSide: 'top' },
                { locators: agentModeButton, label: 'AGENT MODE', labelSide: 'top', connectorSide: 'top' }
            ],
            percentage: 'bottom 25%'
        });

        await capture(page, 'statusbar-crop.png', outDir, { crop: statusbar });

        // Board shell button (opens a terminal on the board over ADB or SSH)
        await capture(page, 'statusbar-terminal-hl.png', outDir, {
            highlight: [
                { locators: openTerminalButton, label: 'SHELL', labelSide: 'top', connectorSide: 'top' }
            ],
            percentage: 'bottom 25%'
        });

        // Tab transitions
        await myAppsButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-my-apps.png', outDir, { highlight: myAppsButton });

        await inspirationsButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-inspirations.png', outDir, { highlight: inspirationsButton });

        await examplesButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-examples.png', outDir, { highlight: examplesButton });

        await learnButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-learn.png', outDir, { highlight: learnButton });

        await settingsButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-settings.png', outDir, {});
        if (await settingsBackButton.isVisible({ timeout: 1000 }).catch(() => false)) {
            await settingsBackButton.click({ force: true }).catch(() => {});
        }

        await accountButton.click({ force: true });
        await page.waitForTimeout(500);
        await capture(page, 'navigation/sidebar-hl-account.png', outDir, { highlight: accountButton });
    }

    // ==========================================
    // STEP: INSPIRATIONS
    // ==========================================
    if (step === 'all' || step === 'inspirations') {
        console.log('\n--- Step: Inspirations ---');
        await inspirationsButton.click({ force: true });
        await page.waitForTimeout(1000);
        if (!page.url().includes('/inspirations')) {
            await inspirationsButton.click({ force: true });
            await page.waitForTimeout(1000);
        }

        // Find the Blink card in Inspirations
        const blinkCard = page.locator('div[class*="app-link"]').filter({ hasText: /Blink/i }).first();
        await blinkCard.waitFor({ state: 'visible', timeout: 10000 });
        await blinkCard.click({ force: true });
        await page.waitForTimeout(1000);

        const runButton = page.locator('button').filter({ hasText: 'Run' }).first();
        const copyExampleButton = page.locator('button').filter({ hasText: 'Copy and edit app' }).first();
        const rootBreadcrumb = page.locator('nav[aria-label="breadcrumbs"] a, nav[aria-label="breadcrumbs"] button').first();

        // Wait for editor and buttons to be fully loaded and enabled
        await expect(runButton).toBeVisible({ timeout: 10000 });
        await expect(runButton).toBeEnabled({ timeout: 20000 });
        await expect(copyExampleButton).toBeVisible({ timeout: 10000 });
        await expect(copyExampleButton).toBeEnabled({ timeout: 20000 });
        await page.waitForTimeout(1000);

        await capture(page, 'inspirations/blink-led-run.png', outDir, { highlight: runButton, percentage: 'top 25%' });
        await capture(page, 'inspirations/blink-led-copy.png', outDir, { highlight: copyExampleButton, percentage: 'top 25%' });
        
        await rootBreadcrumb.click({ force: true });
        await page.waitForTimeout(500);
    }

    // ==========================================
    // STEP: EDITOR & APP CREATION
    // ==========================================
    if (step === 'all' || step === 'editor' || step === 'run') {
        console.log('\n--- Step: Editor & App Creation ---');
        await cleanupExistingAwesomeApp(page);
        await createAwesomeApp(page);

        // Editor Elements
        const appActionsButton = page.locator('div[class*="app-actions"]').first();
        const emojiPickerButton = page.locator('button[class*="emoji-picker-button"]').first();
        const editorSidePanel = page.locator('#side').first();
        const breadcrumbs = page.locator('nav[aria-label="breadcrumbs"]').first();
        const runButton = page.locator('button').filter({ hasText: 'Run' }).first();

        const addBrickButton = page.locator('button[aria-label="Add Brick" i]').first();
        const addLibraryButton = page.locator('button[aria-label="Add sketch library" i]').first();
        const addFileButton = page.locator('button[aria-label="Add file" i]').first();

        const sketchFolder = page.locator('div[role="treeitem"]').filter({ hasText: /^sketch$/i }).first();
        const pythonFolder = page.locator('div[role="treeitem"]').filter({ hasText: /^python$/i }).first();
        const mainPyFile = page.locator('div[role="treeitem"]').filter({ hasText: /main\.py/i }).first();
        const sketchFile = page.locator('div[role="treeitem"]').filter({ hasText: /sketch\.ino/i }).first();
        const appYamlFile = page.locator('div[role="treeitem"]').filter({ hasText: /app\.yaml/i }).first();

        const tabsList = page.locator('ul[class*="tabs-list"]');
        const mainPyTab = tabsList.locator('[data-file-id*="main.py"]').first();

        await capture(page, 'editor/editor.png', outDir, {});
        await capture(page, 'editor/app-actions-button.png', outDir, { highlight: appActionsButton, percentage: 'top 25%' });
        await capture(page, 'editor/emoji-picker-button.png', outDir, { highlight: emojiPickerButton, percentage: 'top 25%' });

        if (await pythonFolder.isVisible({ timeout: 1000 }).catch(() => false)) {
            await pythonFolder.click({ force: true }).catch(() => {});
            await mainPyFile.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        }
        if (await sketchFolder.isVisible({ timeout: 1000 }).catch(() => false)) {
            await sketchFolder.click({ force: true }).catch(() => {});
            await sketchFile.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
        }

        await capture(page, 'editor/editor-folders-expanded.png', outDir, {});
        await capture(page, 'editor/editor-folders-expanded-sidepanel-hl.png', outDir, { highlight: editorSidePanel, insetHighlight: true });
        await capture(page, 'editor/editor-folders-expanded-files-hl.png', outDir, { highlight: [pythonFolder, appYamlFile], insetHighlight: true, percentage: 'top 75%' });

        await ensureEditorTabs(page, true);

        await capture(page, 'editor/add-brick-button.png', outDir, { highlight: addBrickButton, percentage: 'top 25%' });
        await capture(page, 'editor/add-library-button.png', outDir, { highlight: addLibraryButton, percentage: 'top 30%' });
        await capture(page, 'editor/add-file-button.png', outDir, { highlight: addFileButton, percentage: 'top 40%' });

        await capture(page, 'editor/topbar-hl.png', outDir, { highlight: [breadcrumbs, runButton] });
        await capture(page, 'editor/top-half.png', outDir, { percentage: 'top 50%' });

        // ==========================================
        // STEP: RUN & CONSOLE
        // ==========================================
        if (step === 'all' || step === 'run') {
            console.log('\n--- Step: App Execution & Console ---');
            await capture(page, 'editor/run-button.png', outDir, { highlight: runButton, percentage: 'top 25%' });
            
            console.log('Starting app execution on live board...');
            await runButton.click({ force: true });

            // Wait for app to start running on the live board
            const startingAppText = page.getByText(/Running\.\.\./i);
            const stopButtonTop = page.locator('div[class*="top-bar"] button').filter({ hasText: 'Stop' }).first();
            const stopButtonBottom = statusbar.locator('button').filter({ hasText: 'Stop' }).first();
            const runningAppBottom = statusbar.locator('button').filter({ has: page.locator('span[class*="app-content"]') }).first();

            const consolePanel = page.locator('#console').first();

            // Wait for 'Running...' state to appear so we can screenshot it
            await expect(startingAppText).toBeVisible({ timeout: 120000 }).catch(() => {});
            await page.waitForTimeout(500);

            await capture(page, 'editor/stop-button.png', outDir, { highlight: stopButtonTop, percentage: 'top 25%' });
            // While starting: 'Running...' next to Stop, and only the App launch tab in the Console
            await capture(page, 'editor/console/app-launch-starting.png', outDir, { highlight: consolePanel, insetHighlight: true });
            
            // Wait for compile/upload to complete (up to 3 minutes)
            await expect(startingAppText).toBeHidden({ timeout: 180000 }).catch(() => {});
            await stopButtonBottom.waitFor({ state: 'visible', timeout: 120000 }).catch(() => {});
            await page.waitForTimeout(3000);

            await capture(page, 'editor/stop-button-bottom.png', outDir, { highlight: stopButtonBottom, percentage: 'bottom 25%' });
            await capture(page, 'editor/running-app-bottom.png', outDir, { highlight: runningAppBottom, percentage: 'bottom 50%' });

            // Console Panel
            const consoleHeader = consolePanel.locator('div[class*="console-panel-header_"]').or(consolePanel.locator('header')).first();
            const consoleTabSerialMonitor = consolePanel.getByRole('button', { name: /Serial Monitor/i }).first();

            await capture(page, 'editor/console-panel.png', outDir, { percentage: 'bottom 50%' });
            await capture(page, 'editor/console-panel-hl.png', outDir, { highlight: consolePanel, insetHighlight: true });
            await capture(page, 'editor/console/console-panel-hl-50%.png', outDir, { highlight: consolePanel, insetHighlight: true, percentage: 'bottom 50%' });
            await capture(page, 'editor/console/console-header-hl.png', outDir, { highlight: consoleHeader, insetHighlight: true, percentage: 'bottom 50%' });

            if (await consoleTabSerialMonitor.isVisible({ timeout: 2000 }).catch(() => false)) {
                await consoleTabSerialMonitor.click({ force: true }).catch(() => {});
                await page.waitForTimeout(3000);
                await capture(page, 'editor/console/console-panel-serial-hl.png', outDir, { highlight: consolePanel, insetHighlight: true, percentage: 'bottom 50%' });
            }

            // Clean up: stop the app
            await stopRunningAppIfAny(page);
        }
    }

    // ==========================================
    // STEP: APP MANAGEMENT (import, Project Hub, releases)
    // ==========================================
    if (step === 'all' || step === 'manage') {
        console.log('\n--- Step: App Management ---');
        await openAwesomeApp(page);

        // Import lives in the "Create new App" dropdown on the Apps page
        await goToApps(page);
        const createAppDropdown = page.locator('button').filter({ hasText: /Create new app/i }).last();
        await createAppDropdown.click({ force: true });
        const importMenuItem = page.locator('[role="menuitem"]').filter({ hasText: /Import or install/i }).first();
        await importMenuItem.waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(300);
        await capture(page, 'apps/create-app-menu-import-hl.png', outDir, { highlight: importMenuItem, percentage: 'top 40%' });
        await importMenuItem.click({ force: true });
        await page.locator('[role="dialog"]').last().waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(800);
        await capture(page, 'apps/import-app-dialog.png', outDir, {});
        await closeDialog(page);

        await openAwesomeApp(page);

        await openAppActionsMenu(page);
        const publishMenuItem = page.locator('[role="menuitem"]').filter({ hasText: /Publish on Project Hub/i }).first();
        const releaseMenuItem = page.locator('[role="menuitem"]').filter({ hasText: /Create release/i }).first();
        await capture(page, 'editor/app-actions-menu-publish-hl.png', outDir, { highlight: publishMenuItem, percentage: 'top 50%' });
        await capture(page, 'editor/app-actions-menu-release-hl.png', outDir, { highlight: releaseMenuItem, percentage: 'top 50%' });

        // Project Hub: capture the dialog, never upload
        await publishMenuItem.click({ force: true });
        await page.getByRole('button', { name: /Upload as draft/i }).waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(800);
        await capture(page, 'editor/publish-project-hub-dialog.png', outDir, {});
        await closeDialog(page);

        // App release: skip the one-time intro, capture the form, never build
        await openAppActionsMenu(page);
        await releaseMenuItem.click({ force: true });
        const continueButton = page.getByRole('button', { name: 'Continue', exact: true });
        await continueButton.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
        if (await continueButton.isVisible().catch(() => false)) {
            await page.waitForTimeout(800);
            await capture(page, 'editor/create-release-intro-dialog.png', outDir, {});
            await continueButton.click({ force: true });
        }
        await page.getByRole('button', { name: /Save and download/i }).waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(800);
        await capture(page, 'editor/create-release-dialog.png', outDir, {});
        await closeDialog(page);
    }

    // ==========================================
    // STEP: AGENT PANEL
    // ==========================================
    if (step === 'all' || step === 'agent') {
        console.log('\n--- Step: Agent Panel ---');
        await openAwesomeApp(page);

        const agentPanelButton = page.getByRole('button', { name: /Agent panel/i }).first();
        await agentPanelButton.waitFor({ state: 'visible', timeout: 5000 });
        await capture(page, 'editor/agent-panel-button.png', outDir, {
            highlight: [
                { locators: agentPanelButton, label: 'AGENT PANEL', labelSide: 'bottom' }
            ],
            percentage: 'top 25%'
        });

        await agentPanelButton.click({ force: true });
        await page.waitForTimeout(2000);
        const agentPanelSidebar = page.locator('div[class*="_agent-panel-slot"]').first();
        await capture(page, 'editor/agent-panel-open.png', outDir, { highlight: agentPanelSidebar, insetHighlight: true });
        await agentPanelButton.click({ force: true });
        await page.waitForTimeout(500);

        await agentModeButton.click({ force: true });
        await page.getByText('Connect an AI to start building', { exact: true }).waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
        await dismissToasts(page);
        await page.waitForTimeout(800);
        await capture(page, 'agent/agent-mode-connect.png', outDir, {});
        const editorModeButton = statusbar.locator('button[aria-label="Editor mode" i]').or(page.getByRole('button', { name: /Editor mode/i })).first();
        if (await editorModeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
            await editorModeButton.click({ force: true });
            await page.waitForTimeout(800);
        }
    }

    // ==========================================
    // STEP: AI MODELS (Hugging Face)
    // ==========================================
    if (step === 'all' || step === 'models') {
        console.log('\n--- Step: AI Models ---');
        await openAwesomeApp(page);

        // Focus sketch.ino before adding the Brick so the Brick tab opens at the end (README.md, main.py, sketch.ino, Large Language Model - Text)
        const sketchTab = page.locator('ul[class*="tabs-list"] [data-file-id*="sketch.ino"]').first();
        if (await sketchTab.isVisible({ timeout: 1000 }).catch(() => false)) {
            await sketchTab.click({ force: true }).catch(() => {});
            await page.waitForTimeout(300);
        }

        await addBrickToAwesomeApp(page, /Large Language Model/i, /^Add Large Language Model/i);

        const aiModelsTab = page.getByRole('tab', { name: /^AI models$/i }).or(page.getByText(/^AI models$/i)).first();
        await aiModelsTab.waitFor({ state: 'visible', timeout: 10000 });
        await aiModelsTab.click({ force: true });
        await page.waitForTimeout(800);

        // 0.13+ AI models table: "Add model" dropdown menu holds "Add model from Hugging Face"
        const addModelButton = page.getByRole('button', { name: /^Add model$/i }).first();
        await addModelButton.waitFor({ state: 'visible', timeout: 15000 });
        await addModelButton.click();
        const addHuggingFaceItem = page.locator('[role="menuitem"]').filter({ hasText: /Add model from Hugging Face/i }).first();
        await addHuggingFaceItem.waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(500);
        await capture(page, 'bricks/llm-ai-models-hugging-face-hl.png', outDir, { highlight: addHuggingFaceItem });

        await addHuggingFaceItem.click({ force: true });
        await page.getByRole('button', { name: /Download model/i }).waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(800);
        await capture(page, 'bricks/hugging-face-add-model-dialog.png', outDir, {});
        await closeDialog(page);
        await resetAwesomeApp(page);
    }

    // ==========================================
    // STEP: EDGE IMPULSE (Video Object Detection)
    // ==========================================
    if (step === 'all' || step === 'edge-impulse') {
        console.log('\n--- Step: Edge Impulse ---');
        if (!(await page.locator('div[class*="app-actions"]').first().isVisible({ timeout: 500 }).catch(() => false))) {
            await openAwesomeApp(page);
        }

        // Focus sketch.ino before adding the Video Object Detection Brick so the Brick tab opens at the end
        const sketchTab = page.locator('ul[class*="tabs-list"] [data-file-id*="sketch.ino"]').first();
        if (await sketchTab.isVisible({ timeout: 1000 }).catch(() => false)) {
            await sketchTab.click({ force: true }).catch(() => {});
            await page.waitForTimeout(300);
        }

        await addBrickToAwesomeApp(page, /Video Object Detection/i, /^Add Video Object Detection$/i);

        const vodBrickRow = page.locator('#side').getByText(/Video Object Detection/i).first();
        const vodAiModelsTab = page.getByRole('tab', { name: /^AI models$/i }).or(page.getByText(/^AI models$/i)).last();
        await vodAiModelsTab.waitFor({ state: 'visible', timeout: 10000 });
        await vodAiModelsTab.click({ force: true });
        await page.waitForTimeout(800);

        // Open the "Add model" dropdown so "Train new AI model" is visible and can be highlighted
        const addModelButton = page.getByRole('button', { name: /^Add model$/i }).last();
        await addModelButton.waitFor({ state: 'visible', timeout: 15000 });
        await addModelButton.click();
        const trainNewModelItem = page.locator('[role="menuitem"]').filter({ hasText: /Train new AI model/i }).first();
        await trainNewModelItem.waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(500);

        const vodBrickItem = page.locator('#side [class*="brick-item"], #side button, #side li').filter({ hasText: /^Video Object Detection$/i }).first();
        const brickTarget = (await vodBrickItem.isVisible({ timeout: 1000 }).catch(() => false)) ? vodBrickItem : vodBrickRow;
        const vodBrickTab = page.locator('ul[class*="tabs-list"] > *').filter({ hasText: /Video Object Detection/i }).first();
        await capture(page, 'bricks/video-object-detection-train-model-hl.png', outDir, {
            highlight: [
                { locators: brickTarget, label: '1. SELECT BRICK', labelSide: 'bottom', connectorSide: 'bottom', gap: 15, fontSize: 11, badgePadding: '2px 8px' },
                { locators: vodBrickTab, label: '2. BRICK TAB', labelSide: 'right', connectorSide: 'right', alignVertical: true, fontSize: 11, badgePadding: '2px 8px' },
                { locators: vodAiModelsTab, label: '3. AI MODELS', labelSide: 'right', connectorSide: 'right', alignVertical: true, fontSize: 11, badgePadding: '2px 8px' },
                { locators: trainNewModelItem, label: '4. TRAIN NEW AI MODEL', labelSide: 'left', connectorSide: 'left', alignVertical: true, fontSize: 11, badgePadding: '2px 8px' }
            ]
        });
        await page.keyboard.press('Escape').catch(() => {});
        await resetAwesomeApp(page);
    }

    // ==========================================
    // STEP: SETTINGS (board extensions, flasher)
    // ==========================================
    if (step === 'all' || step === 'settings') {
        console.log('\n--- Step: Settings ---');
        await dismissAnyOpenModals(page);
        await goToApps(page);
        await settingsButton.click({ force: true });
        await page.getByText('Device details', { exact: true }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(1500);

        const boardExtensionsTitle = page.getByText('Board extensions', { exact: true }).first();
        if (await boardExtensionsTitle.isVisible({ timeout: 3000 }).catch(() => false)) {
            const boardExtensionsCard = page.locator('div[class*="_settings-section-card"]').filter({ has: page.getByText('How to attach a carrier', { exact: true }) }).first();
            await boardExtensionsTitle.scrollIntoViewIfNeeded();
            await page.waitForTimeout(500);
            await capture(page, 'settings/settings-board-extensions-hl.png', outDir, { highlight: boardExtensionsCard });

            const carrierToggle = boardExtensionsCard.locator('button[class*="toggle-button"], button[aria-pressed]').first();
            if (await carrierToggle.isVisible({ timeout: 2000 }).catch(() => false)) {
                await carrierToggle.click({ force: true });
                await page.waitForTimeout(800);

                const camera0Label = boardExtensionsCard.getByText('camera 0', { exact: true }).first().locator('..');
                const camera1Label = boardExtensionsCard.getByText('camera 1', { exact: true }).first().locator('..');
                const displayLabel = boardExtensionsCard.getByText('display', { exact: true }).first().locator('..');
                const dropdownButtons = boardExtensionsCard.locator('button[class*="dropdown-menu-button"], button[aria-haspopup="listbox"]');

                if (await camera0Label.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await capture(page, 'settings/board-extensions-select-camera.png', outDir, {
                        highlight: [camera0Label, camera1Label, dropdownButtons.nth(0), dropdownButtons.nth(1)]
                    });
                }

                if (await displayLabel.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await capture(page, 'settings/board-extensions-select-display.png', outDir, {
                        highlight: [displayLabel, dropdownButtons.nth(2)]
                    });
                }

                // Turn the toggle back off so no carrier changes remain staged
                await carrierToggle.click({ force: true });
                await page.waitForTimeout(500);
            }
        } else {
            console.log('Board extensions section not shown for this board, skipped.');
        }

        const flashBoardButton = page.getByRole('button', { name: /Flash board/i }).first();
        await flashBoardButton.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await capture(page, 'settings/settings-flash-board-hl.png', outDir, { highlight: flashBoardButton });

        // The flasher opens on its configuration step; wait for image list load so Start flashing is enabled, capture, and exit
        await flashBoardButton.click({ force: true });
        const startFlashingButton = page.getByRole('button', { name: /Start flashing/i });
        await startFlashingButton.waitFor({ state: 'visible', timeout: 20000 });
        await expect(startFlashingButton).toBeEnabled({ timeout: 20000 });
        await page.waitForTimeout(500);
        await capture(page, 'settings/flasher-configure.png', outDir, {});
        await page.getByRole('button', { name: /^Exit/ }).first().click({ force: true });
        await page.waitForTimeout(1000);
    }
};
