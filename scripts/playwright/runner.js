const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const { CONFIG } = require('./core/capture');

const args = process.argv.slice(2);
let flowName = 'app-lab';
let outDir = path.resolve(__dirname, '../../content/software/app-lab/assets/playwright');
let stepName = 'all';
let debug = false;
let recordValuesMode = null;

for (let i = 0; i < args.length; i++) {
    if (args[i] === '--flow' && args[i + 1]) {
        flowName = args[i + 1];
        i++;
    } else if (args[i] === '--outDir' && args[i + 1]) {
        outDir = path.resolve(process.cwd(), args[i + 1]);
        i++;
    } else if (args[i] === '--step' && args[i + 1]) {
        stepName = args[i + 1];
        i++;
    } else if (args[i] === '--record-values') {
        if (args[i + 1] && !args[i + 1].startsWith('--')) {
            recordValuesMode = args[i + 1] === 'per-image' ? 'per-image' : 'defaults';
            i++;
        } else {
            recordValuesMode = 'defaults';
        }
    } else if (args[i].startsWith('--record-values=')) {
        const mode = args[i].split('=', 2)[1];
        recordValuesMode = mode === 'per-image' ? 'per-image' : 'defaults';
    } else if (args[i] === '--debug' || args[i] === '--verbose') {
        debug = true;
    }
}

CONFIG.recordValuesMode = recordValuesMode;

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

const debugDir = path.resolve(__dirname, 'debug');
if (!fs.existsSync(debugDir)) {
    fs.mkdirSync(debugDir, { recursive: true });
}

async function run() {
    console.log(`\n🚀 Starting Flow: ${flowName} (Step: ${stepName})`);
    console.log(`📁 Output Directory: ${outDir}`);

    let flowModule;
    try {
        flowModule = require(`./flows/${flowName}.js`);
    } catch (e) {
        console.error(`❌ Flow not found or failed to load: flows/${flowName}.js`);
        console.error(e);
        process.exit(1);
    }

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: CONFIG.viewport, deviceScaleFactor: 1 });
    await context.addInitScript(() => {
        const injectStyles = () => {
            if (document.getElementById('playwright-suppress-overlays')) return;
            const style = document.createElement('style');
            style.id = 'playwright-suppress-overlays';
            style.textContent = `
                [role="tooltip"],
                [data-role="tooltip"],
                [data-radix-popper-content-wrapper],
                [data-radix-tooltip-content],
                div[class*="react-aria-Tooltip"],
                body > div[class*="_tooltip_"],
                body > div[class*="Tooltip_"],
                div[class*="Snackbar_"], 
                li[class*="Toastify"], 
                div[class*="toast"], 
                div[class*="sonner"],
                #message-dialog-container,
                dialog.message-dialog,
                div[role="status"],
                .cm-cursor,
                .cm-dropCursor { 
                    display: none !important; 
                    opacity: 0 !important;
                    visibility: hidden !important;
                    pointer-events: none !important; 
                }
                div[class*="progress-bar"] div[class*="fast"] {
                    left: 30% !important;
                    animation: none !important;
                }
                div[class*="progress-bar"] div[class*="slow"] {
                    display: none !important;
                }
            `;
            if (document.head) {
                document.head.appendChild(style);
            } else {
                document.addEventListener('DOMContentLoaded', () => document.head && document.head.appendChild(style));
            }
        };
        injectStyles();
        window.addEventListener('DOMContentLoaded', injectStyles);
    });
    const page = await context.newPage();
    
    page.on('console', msg => {
        if (msg.text().startsWith('[Highlight]') || msg.text().startsWith('[Box]')) {
            console.log(msg.text());
        }
    });
    
    // Set fast default timeout (3s) for locator queries.
    // Set 30s navigation timeout for page loads.
    page.setDefaultTimeout(3000);
    page.setDefaultNavigationTimeout(30000);
    
    const options = {
        step: stepName,
        debug,
        outDir
    };

    try {
        if (!flowModule.skipBaseUrl) {
            await page.goto(CONFIG.baseUrl, { timeout: 30000 });
        }
        if (typeof flowModule === 'function') {
            await flowModule(page, outDir, options);
        } else if (flowModule && typeof flowModule.run === 'function') {
            await flowModule.run(page, outDir, options);
        }
        console.log(`\n✅ Flow completed successfully.`);
    } catch (err) {
        console.error(`\n❌ Flow Failed: ${err.message}`);
        
        // Dump DOM and failure info for fast debugging
        try {
            const htmlContent = await page.content();
            const currentUrl = page.url();
            const dumpPath = path.join(debugDir, 'failure-dump.html');
            const logPath = path.join(debugDir, 'failure-details.log');
            
            fs.writeFileSync(dumpPath, htmlContent, 'utf8');
            const logData = `Timestamp: ${new Date().toISOString()}\nURL: ${currentUrl}\nStep: ${stepName}\nError:\n${err.stack || err.message}\n`;
            fs.writeFileSync(logPath, logData, 'utf8');
            const shotPath = path.join(debugDir, 'failure-screenshot.png');
            await page.screenshot({ path: shotPath }).catch(() => {});
            console.log(`🔍 Wrote DOM failure dump to: ${dumpPath}`);
            console.log(`🔍 Wrote failure screenshot to: ${shotPath}`);
            console.log(`🔍 Wrote failure details to: ${logPath}`);
        } catch (dumpErr) {
            console.error(`Could not write failure dump: ${dumpErr.message}`);
        }
    } finally {
        await browser.close();
    }
}

run();
