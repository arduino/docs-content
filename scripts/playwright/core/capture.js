const fs = require('fs');
const path = require('path');

const CONFIG = {
    baseUrl: 'http://localhost:34115',
    viewport: { width: 1282, height: 720 },
    repoRoot: path.resolve(__dirname, '../../..'),
    ledgerPath: path.resolve(__dirname, '../capture-ledger.json'),
    // Default DOM values applied during capture so volatile board telemetry, network details,
    // and console timestamps stay pixel-consistent across runs. Overridable globally via
    // `_defaults` in capture-ledger.json, per-image via `{ "date": ..., "values": { ... } }`
    // in capture-ledger.json, or per-call via `options.values`.
    defaultValues: {
        disk: '7/13 GB',
        ram: '0.35/1.70 GB',
        cpu: '3%',
        wifiSsid: 'whisper',
        ipAddress: '10.0.0.248',
        settingsDiskUsage: 'Used: 7.26 GB of 13.31 GB',
        consoleTimestamp: '2026-11-05 15:42:27.010',
        releaseTimestamp: '2026-11-05 16:42'
    },
    // Set by runner.js (`--record-values` -> 'defaults', `--record-values=per-image` -> 'per-image').
    recordValuesMode: null
};

function readLedger() {
    if (!fs.existsSync(CONFIG.ledgerPath)) return {};
    try {
        return JSON.parse(fs.readFileSync(CONFIG.ledgerPath, 'utf8'));
    } catch (e) {
        return {};
    }
}

function writeLedger(ledger) {
    const sorted = {};
    const keys = Object.keys(ledger);
    for (const k of keys.filter(x => x.startsWith('_')).sort()) sorted[k] = ledger[k];
    for (const k of keys.filter(x => !x.startsWith('_')).sort()) sorted[k] = ledger[k];
    fs.writeFileSync(CONFIG.ledgerPath, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
}

function toRelRepoPath(fullPath) {
    return path.relative(CONFIG.repoRoot, path.resolve(fullPath)).split(path.sep).join('/');
}

function resolveCaptureValues(fullPath, callOverrides = {}) {
    const ledger = readLedger();
    const relPath = toRelRepoPath(fullPath);
    const entry = ledger[relPath];
    const entryValues = entry && typeof entry === 'object' && entry.values ? entry.values : {};
    return {
        ...CONFIG.defaultValues,
        ...(ledger._defaults || {}),
        ...entryValues,
        ...callOverrides
    };
}

function recordCaptureDate(fullPath, dateStr, recordedValues = null, recordMode = null) {
    const ledger = readLedger();
    const relPath = toRelRepoPath(fullPath);
    const day = dateStr || new Date().toISOString().slice(0, 10);
    const prev = ledger[relPath];
    const existingValues = prev && typeof prev === 'object' && prev.values ? prev.values : undefined;

    if (recordMode === 'defaults' && recordedValues && Object.keys(recordedValues).length > 0) {
        ledger._defaults = {
            ...CONFIG.defaultValues,
            ...(ledger._defaults || {}),
            ...recordedValues
        };
    }

    if (recordMode === 'per-image' && recordedValues && Object.keys(recordedValues).length > 0) {
        ledger[relPath] = {
            date: day,
            values: { ...(existingValues || {}), ...recordedValues }
        };
    } else if (existingValues && Object.keys(existingValues).length > 0) {
        ledger[relPath] = { date: day, values: existingValues };
    } else {
        ledger[relPath] = day;
    }

    writeLedger(ledger);
}

async function applyDomNormalization(page, values) {
    return await page.evaluate((vals) => {
        const undo = [];
        const live = {};

        const setText = (node, next) => {
            if (!node || next === undefined || next === null) return;
            const prev = node.nodeValue;
            if (prev !== next) {
                undo.push({ kind: 'text', node, prev });
                node.nodeValue = next;
            }
        };

        // 1. Footer status bar telemetry (disk, RAM, NPU, CPU) and transient warning state
        const footerCenter = document.querySelector('div[class*="_footer-section--center"]');
        if (footerCenter) {
            const badges = Array.from(footerCenter.querySelectorAll('div[class*="board-hardware"]'));
            const percentBadges = [];
            for (const badge of badges) {
                const warnClasses = Array.from(badge.classList).filter(c => c.includes('warning'));
                if (warnClasses.length > 0) {
                    undo.push({ kind: 'classes', el: badge, add: warnClasses });
                    warnClasses.forEach(c => badge.classList.remove(c));
                }
                const titleEl = badge.querySelector('span[class*="board-hardware-title"]');
                const textNode = titleEl && titleEl.firstChild && titleEl.firstChild.nodeType === Node.TEXT_NODE
                    ? titleEl.firstChild
                    : null;
                if (!textNode) continue;
                const raw = (textNode.nodeValue || '').trim();
                if (/^\d+\/\d+\s*GB$/i.test(raw)) {
                    live.disk = raw;
                    if (vals.disk) setText(textNode, vals.disk);
                } else if (/^\d+\.\d+\/\d+\.\d+\s*GB$/i.test(raw)) {
                    live.ram = raw;
                    if (vals.ram) setText(textNode, vals.ram);
                } else if (/^\d+%$/.test(raw)) {
                    percentBadges.push({ textNode, raw });
                }
            }
            if (percentBadges.length === 1) {
                live.cpu = percentBadges[0].raw;
                if (vals.cpu) setText(percentBadges[0].textNode, vals.cpu);
            } else if (percentBadges.length >= 2) {
                live.npu = percentBadges[0].raw;
                live.cpu = percentBadges[percentBadges.length - 1].raw;
                if (vals.npu) setText(percentBadges[0].textNode, vals.npu);
                if (vals.cpu) setText(percentBadges[percentBadges.length - 1].textNode, vals.cpu);
            }
        }

        // 2. Settings: Disk storage summary and bar fill
        const storageTitle = document.querySelector('[class*="device-storage-title"]');
        if (storageTitle) {
            const raw = (storageTitle.textContent || '').trim();
            if (raw) {
                live.settingsDiskUsage = raw;
                if (vals.settingsDiskUsage && raw !== vals.settingsDiskUsage) {
                    undo.push({ kind: 'html', el: storageTitle, prev: storageTitle.innerHTML });
                    storageTitle.textContent = vals.settingsDiskUsage;
                }
                if (vals.settingsDiskUsage) {
                    const m = vals.settingsDiskUsage.match(/([\d.]+)\s*GB\s+of\s+([\d.]+)\s*GB/i);
                    const barFill = document.querySelector('[class*="device-storage"] [class*="progress-bar"] > div');
                    if (m && barFill) {
                        const pct = Math.min(100, Math.max(0, Math.floor((parseFloat(m[1]) / parseFloat(m[2])) * 100)));
                        const prevWidth = barFill.style.width;
                        undo.push({ kind: 'styleWidth', el: barFill, prevWidth });
                        barFill.style.setProperty('width', `${pct}%`, 'important');
                    }
                }
            }
        }

        // 3. Settings: Wi-Fi SSID and IP address (#network section)
        const networkSection = document.getElementById('network');
        if (networkSection) {
            const ssidContainer = networkSection.querySelector('[class*="selected-network"]');
            if (ssidContainer) {
                for (const child of Array.from(ssidContainer.childNodes)) {
                    if (child.nodeType === Node.TEXT_NODE && (child.nodeValue || '').trim().length > 0) {
                        live.wifiSsid = child.nodeValue.trim();
                        if (vals.wifiSsid) setText(child, vals.wifiSsid);
                        break;
                    }
                }
            }
            const rows = Array.from(networkSection.querySelectorAll('div[class*="_settings-section-row"]'));
            for (const row of rows) {
                const labelEl = row.firstElementChild;
                const valEl = row.lastElementChild;
                if (labelEl && valEl && valEl !== labelEl && (labelEl.textContent || '').trim() === 'IP') {
                    const tn = Array.from(valEl.childNodes).find(
                        n => n.nodeType === Node.TEXT_NODE && (n.nodeValue || '').trim().length > 0
                    ) || (valEl.firstElementChild && valEl.firstElementChild.firstChild);
                    if (tn && tn.nodeType === Node.TEXT_NODE) {
                        live.ipAddress = (tn.nodeValue || '').trim();
                        if (vals.ipAddress) setText(tn, vals.ipAddress);
                    }
                }
            }
        }

        // 4. Console timestamps: CodeMirror 6 reverts direct mutations to .cm-content, so swap in a
        //    static clone during page.screenshot() and restore the live .cm-editor right after.
        const tsRegex = /\b\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3}\b/g;
        const consoleEl = document.getElementById('console');
        if (consoleEl) {
            const editors = Array.from(consoleEl.querySelectorAll('.cm-editor'));
            for (const ed of editors) {
                if (ed.offsetParent === null) continue;
                const fullText = ed.textContent || '';
                const match = fullText.match(tsRegex);
                if (!match) continue;
                if (!live.consoleTimestamp) live.consoleTimestamp = match[0];
                if (!vals.consoleTimestamp) continue;

                const clone = ed.cloneNode(true);
                clone.setAttribute('data-playwright-cm-clone', 'true');
                const origScroller = ed.querySelector('.cm-scroller');
                const cloneScroller = clone.querySelector('.cm-scroller');
                const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
                let n;
                while ((n = walker.nextNode())) {
                    if (n.nodeValue && /\b\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3}\b/.test(n.nodeValue)) {
                        n.nodeValue = n.nodeValue.replace(
                            /\b\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3}\b/g,
                            vals.consoleTimestamp
                        );
                    }
                }
                const prevDisplay = ed.style.getPropertyValue('display');
                const prevPriority = ed.style.getPropertyPriority('display');
                ed.parentNode.insertBefore(clone, ed.nextSibling);
                if (origScroller && cloneScroller) {
                    cloneScroller.scrollTop = origScroller.scrollTop;
                    cloneScroller.scrollLeft = origScroller.scrollLeft;
                }
                ed.style.setProperty('display', 'none', 'important');
                undo.push({ kind: 'cmClone', ed, clone, prevDisplay, prevPriority });
            }
        }

        // 5. Release dialog timestamp (e.g. "2026-11-05 16:42" next to AwesomeApp)
        const dialogTsRegex = /^\s*\d{4}-\d{2}-\d{2} \d{2}:\d{2}\s*$/;
        for (const dlg of Array.from(document.querySelectorAll('[role="dialog"]'))) {
            const walker = document.createTreeWalker(dlg, NodeFilter.SHOW_TEXT);
            let n;
            while ((n = walker.nextNode())) {
                if (n.nodeValue && dialogTsRegex.test(n.nodeValue)) {
                    live.releaseTimestamp = n.nodeValue.trim();
                    if (vals.releaseTimestamp) setText(n, vals.releaseTimestamp);
                }
            }
        }

        // 6. Hide personal account-linked Edge Impulse projects in AI Models tab
        for (const titleEl of Array.from(document.querySelectorAll('[class*="ai-models"] [class*="title"], [class*="section"] [class*="title"]'))) {
            if ((titleEl.textContent || '').trim() === 'Train new AI Model on Edge Impulse') {
                const headerEl = titleEl.closest('[class*="header"]');
                const sectionEl = headerEl && headerEl.parentElement;
                if (!sectionEl) continue;
                const hasTrainBtn = Array.from(headerEl.querySelectorAll('button')).some(
                    b => /Train new AI Model/i.test(b.textContent || '')
                );
                const toHide = hasTrainBtn
                    ? Array.from(sectionEl.children).filter(ch => ch !== headerEl)
                    : [sectionEl];
                for (const el of toHide) {
                    const prevDisplay = el.style.getPropertyValue('display');
                    const prevPriority = el.style.getPropertyPriority('display');
                    undo.push({ kind: 'styleDisplay', el, prevDisplay, prevPriority });
                    el.style.setProperty('display', 'none', 'important');
                }
            }
        }

        window.__playwrightRestoreDom = undo;
        return live;
    }, values);
}

async function restoreDomNormalization(page) {
    await page.evaluate(() => {
        const undo = window.__playwrightRestoreDom || [];
        for (let i = undo.length - 1; i >= 0; i--) {
            const item = undo[i];
            if (item.kind === 'text') {
                item.node.nodeValue = item.prev;
            } else if (item.kind === 'html') {
                item.el.innerHTML = item.prev;
            } else if (item.kind === 'classes') {
                item.add.forEach(c => item.el.classList.add(c));
            } else if (item.kind === 'styleWidth') {
                if (item.prevWidth) item.el.style.width = item.prevWidth;
                else item.el.style.removeProperty('width');
            } else if (item.kind === 'styleDisplay') {
                if (item.prevDisplay) item.el.style.setProperty('display', item.prevDisplay, item.prevPriority || '');
                else item.el.style.removeProperty('display');
            } else if (item.kind === 'cmClone') {
                if (item.prevDisplay) item.ed.style.setProperty('display', item.prevDisplay, item.prevPriority || '');
                else item.ed.style.removeProperty('display');
                item.clone.remove();
            }
        }
        window.__playwrightRestoreDom = [];
    }).catch(() => {});
}

async function highlightElement(page, highlightDefs, isInsetGlobal = false) {
    const defsWithHandles = [];
    for (const def of highlightDefs) {
        const locs = Array.isArray(def.locators) ? def.locators : [def.locators];
        const handles = [];
        for (const loc of locs) {
            const handle = await loc.elementHandle();
            if (handle) handles.push(handle);
        }
        if (handles.length > 0) {
            defsWithHandles.push({ 
                nodes: handles, 
                label: def.label, 
                side: def.labelSide || 'top',
                connectorSide: def.connectorSide || null,
                inset: def.inset !== undefined ? def.inset : isInsetGlobal,
                alignVertical: def.alignVertical || false,
                fixedY: def.fixedY !== undefined ? def.fixedY : null,
                fixedX: def.fixedX !== undefined ? def.fixedX : null,
                connectorMidX: def.connectorMidX !== undefined ? def.connectorMidX : null,
                gap: def.gap !== undefined ? def.gap : null,
                shape: def.shape || 'box',
                fill: def.fill || null,
                outlineWidth: def.outlineWidth || 4,
                strokeWidth: def.strokeWidth || 2,
                fontSize: def.fontSize || 14,
                badgePadding: def.badgePadding || '4px 12px',
                badgeRadius: def.badgeRadius || 4
            });
        }
    }

    if (defsWithHandles.length === 0) return [];

    return await page.evaluate((defs) => {
        // Fail instead of outlining empty space when a target is hidden or covered (e.g. by a panel or dialog).
        const problems = [];
        defs.forEach(def => def.nodes.forEach(n => {
            const r = n.getBoundingClientRect();
            const name = def.label || `<${n.tagName.toLowerCase()}> "${(n.textContent || '').trim().slice(0, 40)}"`;
            if (r.width === 0 || r.height === 0) {
                problems.push(`${name} has no size`);
                return;
            }
            const x = Math.min(Math.max(r.left + r.width / 2, 0), window.innerWidth - 1);
            const y = Math.min(Math.max(r.top + r.height / 2, 0), window.innerHeight - 1);
            const hit = document.elementFromPoint(x, y);
            if (!hit || !(hit === n || n.contains(hit) || hit.contains(n))) {
                problems.push(`${name} is covered by <${hit ? hit.tagName.toLowerCase() : 'nothing'} class="${hit ? String(hit.className).slice(0, 60) : ''}">`);
            }
        }));
        if (problems.length > 0) {
            throw new Error(`Highlight target not visible: ${problems.join('; ')}`);
        }

        const labelRectsResult = [];
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'playwright-highlight-overlay');
        svg.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index:999997;';
        document.body.appendChild(svg);

        const highlightBoxes = defs.map(def => {
            const rects = def.nodes.map(n => n.getBoundingClientRect());
            return {
                top: Math.min(...rects.map(r => r.top)),
                left: Math.min(...rects.map(r => r.left)),
                bottom: Math.max(...rects.map(r => r.bottom)),
                right: Math.max(...rects.map(r => r.right))
            };
        });

        const items = [];
        const gap = 30; 
        const margin = 15; 
        const labelMargin = 20; 

        defs.forEach((def, i) => {
            const box = highlightBoxes[i];
            const bw = box.right - box.left;
            const bh = box.bottom - box.top;
            const boxCx = box.left + bw / 2;
            const boxCy = box.top + bh / 2;

            console.log(`[Box] Def ${i} (${def.label || 'no-label'}): left=${box.left}, right=${box.right}, top=${box.top}, bottom=${box.bottom}, cx=${boxCx}, cy=${boxCy}`);

            const isCircle = def.shape === 'circle' || def.shape === 'point';
            const ow = def.outlineWidth || 4;
            const overlay = document.createElement('div');
            overlay.className = 'playwright-highlight-overlay';
            overlay.style.cssText = `
                position: fixed; pointer-events: none; z-index: 999998;
                top: ${box.top}px; left: ${box.left}px; width: ${bw}px; height: ${bh}px;
                outline: ${ow}px solid #FF8C00; outline-offset: ${isCircle ? '0px' : (def.inset ? `-${ow}px` : '2px')};
                border-radius: ${isCircle ? '50%' : '4px'};
                ${def.fill ? `background-color: ${def.fill};` : ''}
            `;
            document.body.appendChild(overlay);

            if (def.label) {
                const badge = document.createElement('div');
                badge.innerText = def.label;
                badge.className = 'playwright-highlight-overlay';
                badge.style.cssText = `
                    position: fixed; z-index: 999999; background-color: #FF8C00; color: white;
                    padding: ${def.badgePadding || '4px 12px'}; font-size: ${def.fontSize || 14}px; font-weight: bold; font-family: sans-serif;
                    border-radius: ${def.badgeRadius || 4}px; white-space: nowrap; visibility: hidden; top: 0; left: 0;
                `;
                document.body.appendChild(badge);
                const br = badge.getBoundingClientRect();
                
                items.push({
                    def, box, badge, boxCx, boxCy,
                    w: br.width, h: br.height, 
                    side: def.side,
                    cx: boxCx, 
                    cy: boxCy,
                    alignVertical: def.alignVertical || false,
                    fixedY: def.fixedY !== undefined ? def.fixedY : null,
                    fixedX: def.fixedX !== undefined ? def.fixedX : null,
                    connectorMidX: def.connectorMidX !== undefined ? def.connectorMidX : null
                });
            }
        });

        const sides = { 'top': [], 'bottom': [], 'left': [], 'right': [] };
        items.forEach(item => sides[item.side].push(item));

        ['top', 'bottom'].forEach(side => {
            const group = sides[side];
            if (group.length === 0) return;
            group.sort((a, b) => a.boxCx - b.boxCx); 
            for (let iter = 0; iter < 100; iter++) {
                group.forEach(item => { item.cx += (item.boxCx - item.cx) * 0.1; });
                for (let i = 0; i < group.length - 1; i++) {
                    let a = group[i], b = group[i+1];
                    let minDist = (a.w + b.w) / 2 + labelMargin;
                    if (b.cx - a.cx < minDist) { b.cx = a.cx + minDist; }
                }
                let last = group[group.length - 1];
                let rLimit = window.innerWidth - margin - last.w/2;
                if (last.cx > rLimit) last.cx = rLimit;
                for (let i = group.length - 1; i > 0; i--) {
                    let b = group[i], a = group[i-1];
                    let minDist = (a.w + b.w) / 2 + labelMargin;
                    if (b.cx - a.cx < minDist) { a.cx = b.cx - minDist; }
                }
                let first = group[0];
                let lLimit = margin + first.w/2;
                if (first.cx < lLimit) first.cx = lLimit;
            }
            group.forEach(item => {
                const itemGap = item.def.gap !== null ? item.def.gap : gap;
                item.finalY = side === 'top' ? item.box.top - item.h - itemGap : item.box.bottom + itemGap;
                item.finalX = item.cx - item.w / 2;
            });
        });

        ['left', 'right'].forEach(side => {
            const group = sides[side];
            if (group.length === 0) return;
            group.sort((a, b) => {
                if (Math.abs(a.boxCy - b.boxCy) > 8) {
                    return a.boxCy - b.boxCy;
                }
                return a.boxCx - b.boxCx;
            });
            const colX = side === 'left' 
                ? Math.min(...group.map(g => g.box.left)) - gap
                : Math.max(...group.map(g => g.box.right)) + gap;

            for (let iter = 0; iter < 100; iter++) {
                group.forEach(item => {
                    if (item.alignVertical) {
                        item.cy = item.boxCy;
                    } else if (item.fixedY !== null) {
                        item.cy = item.fixedY + item.h / 2;
                    } else {
                        item.cy += (item.boxCy - item.cy) * 0.1;
                    }
                });
                for (let i = 0; i < group.length - 1; i++) {
                    let a = group[i], b = group[i+1];
                    if (b.alignVertical || b.fixedY !== null) continue;
                    let minDist = (a.h + b.h) / 2 + labelMargin;
                    if (b.cy - a.cy < minDist) { b.cy = a.cy + minDist; }
                }
                let last = group[group.length - 1];
                let bLimit = window.innerHeight - margin - last.h/2;
                if (last.cy > bLimit && !last.alignVertical && last.fixedY === null) last.cy = bLimit;
                for (let i = group.length - 1; i > 0; i--) {
                    let b = group[i], a = group[i-1];
                    if (a.alignVertical || a.fixedY !== null) continue;
                    let minDist = (a.h + b.h) / 2 + labelMargin;
                    if (b.cy - a.cy < minDist) { a.cy = b.cy - minDist; }
                }
                let first = group[0];
                let tLimit = margin + first.h/2;
                if (first.cy < tLimit && !first.alignVertical && first.fixedY === null) first.cy = tLimit;
            }
            group.forEach(item => {
                if (item.fixedX !== null) {
                    item.finalX = item.fixedX;
                } else {
                    item.finalX = side === 'left' ? colX - item.w : colX;
                }
                if (item.fixedY !== null) {
                    item.finalY = item.fixedY;
                    item.cy = item.fixedY + item.h / 2;
                } else if (item.alignVertical) {
                    item.finalY = item.boxCy - item.h / 2;
                    item.cy = item.boxCy;
                } else {
                    item.finalY = item.cy - item.h / 2;
                }
            });
        });

        items.forEach(item => {
            item.badge.style.left = `${item.finalX}px`;
            item.badge.style.top = `${item.finalY}px`;
            item.badge.style.visibility = 'visible';
            labelRectsResult.push({ x: item.finalX, y: item.finalY, width: item.w, height: item.h });

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            let startX, startY, endX, endY, d;
            const threshold = 5;
            const cornerMargin = 4;
            const cSide = item.def.connectorSide || item.side;
            const isCircle = item.def.shape === 'circle' || item.def.shape === 'point';
            const edgeOffset = isCircle ? (item.def.outlineWidth || 4) / 2 : 2;

            if (item.side === 'top' || item.side === 'bottom') {
                startX = item.cx;
                startY = item.side === 'top' ? item.finalY + item.h : item.finalY;
                
                if (cSide === 'top') {
                    endX = Math.max(item.box.left + cornerMargin, Math.min(item.box.right - cornerMargin, item.boxCx));
                    endY = item.box.top - edgeOffset;
                } else if (cSide === 'bottom') {
                    endX = Math.max(item.box.left + cornerMargin, Math.min(item.box.right - cornerMargin, item.boxCx));
                    endY = item.box.bottom + edgeOffset;
                } else if (cSide === 'left') {
                    endX = item.box.left - edgeOffset;
                    endY = Math.max(item.box.top + cornerMargin, Math.min(item.box.bottom - cornerMargin, item.boxCy));
                } else {
                    endX = item.box.right + edgeOffset;
                    endY = Math.max(item.box.top + cornerMargin, Math.min(item.box.bottom - cornerMargin, item.boxCy));
                }
                
                if (cSide === item.side) {
                    if (Math.abs(startX - endX) < threshold) {
                        d = `M ${endX} ${startY} L ${endX} ${endY}`;
                    } else {
                        const midY = startY + (endY - startY) / 2;
                        d = `M ${startX} ${startY} L ${startX} ${midY} L ${endX} ${midY} L ${endX} ${endY}`;
                    }
                } else {
                    d = `M ${startX} ${startY} L ${startX} ${endY} L ${endX} ${endY}`;
                }
            } else {
                startX = item.side === 'left' ? item.finalX + item.w : item.finalX;
                startY = item.cy;

                if (cSide === 'top') {
                    endX = Math.max(item.box.left + cornerMargin, Math.min(item.box.right - cornerMargin, item.boxCx));
                    endY = item.box.top - edgeOffset;
                } else if (cSide === 'bottom') {
                    endX = Math.max(item.box.left + cornerMargin, Math.min(item.box.right - cornerMargin, item.boxCx));
                    endY = item.box.bottom + edgeOffset;
                } else if (cSide === 'left') {
                    endX = item.box.left - edgeOffset;
                    endY = Math.max(item.box.top + cornerMargin, Math.min(item.box.bottom - cornerMargin, item.boxCy));
                } else {
                    endX = item.box.right + edgeOffset;
                    endY = Math.max(item.box.top + cornerMargin, Math.min(item.box.bottom - cornerMargin, item.boxCy));
                }
                
                if (cSide === item.side) {
                    if (Math.abs(startY - endY) < threshold) {
                        d = `M ${startX} ${endY} L ${endX} ${endY}`;
                    } else {
                        const midX = item.connectorMidX !== null ? item.connectorMidX : startX + (endX - startX) / 2;
                        d = `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
                    }
                } else {
                    d = `M ${startX} ${startY} L ${endX} ${startY} L ${endX} ${endY}`;
                }
            }

            path.setAttribute('d', d);
            path.setAttribute('stroke', '#FF8C00');
            path.setAttribute('stroke-width', String(item.def.strokeWidth || 2));
            path.setAttribute('fill', 'none');
            svg.appendChild(path);

            console.log(`[Highlight] Label: "${item.def.label}", finalX: ${item.finalX}, finalY: ${item.finalY}, startX: ${startX}, startY: ${startY}, endX: ${endX}, endY: ${endY}, path: ${d}`);
        });
        return labelRectsResult;
    }, defsWithHandles);
}

async function clearHighlights(page) {
    await page.evaluate(() => {
        const overlays = document.querySelectorAll('.playwright-highlight-overlay');
        overlays.forEach(el => el.remove());
    });
}

async function capture(page, pathname, outDir, options = {}) {
    const {
        highlight,
        label,
        clearHighlights: shouldClear = true,
        crop,
        padding = 0,
        percentage,
        insetHighlight = false,
        omitBackground = false
    } = options;

    // Move mouse away to prevent hover tooltips or active states
    await page.mouse.move(0, 0).catch(() => {});
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
    await suppressToasts(page);
    await dismissToasts(page);

    let labelRects = [];

    if (highlight) {
        const highlightDefs = Array.isArray(highlight) && highlight[0] && !highlight[0].click && !highlight[0].elementHandle 
            ? highlight 
            : [{ locators: highlight, label: label, labelSide: options.labelSide, connectorSide: options.connectorSide, inset: insetHighlight, shape: options.shape, fill: options.fill }];

        labelRects = await highlightElement(page, highlightDefs, insetHighlight);
        await page.waitForTimeout(100); 
    }

    let rect;
    const boxesToInclude = [];
    if (crop) {
        const locatorArray = Array.isArray(crop) ? crop : [crop];
        for (const loc of locatorArray) {
            const b = await loc.boundingBox();
            if (b) boxesToInclude.push(b);
        }
    }

    if (boxesToInclude.length > 0) {
        const minX = Math.min(...boxesToInclude.map(b => b.x));
        const minY = Math.min(...boxesToInclude.map(b => b.y));
        const maxX = Math.max(...boxesToInclude.map(b => b.x + b.width));
        const maxY = Math.max(...boxesToInclude.map(b => b.y + b.height));
        rect = { x: minX, y: minY, width: maxX - minX, height: maxY - minY };

        if (labelRects.length > 0) {
            const minX2 = Math.min(rect.x, ...labelRects.map(r => r.x));
            const minY2 = Math.min(rect.y, ...labelRects.map(r => r.y));
            const maxX2 = Math.max(rect.x + rect.width, ...labelRects.map(r => r.x + r.width));
            const maxY2 = Math.max(rect.y + rect.height, ...labelRects.map(r => r.y + r.height));
            rect = { x: minX2, y: minY2, width: maxX2 - minX2, height: maxY2 - minY2 };
        }
    } else {
        const size = page.viewportSize() || { width: 1282, height: 720 };
        rect = { x: 0, y: 0, width: size.width, height: size.height };
    }

    const p = typeof padding === 'number' 
        ? { top: padding, right: padding, bottom: padding, left: padding }
        : { top: 0, right: 0, bottom: 0, left: 0, ...padding };

    rect.x -= p.left; rect.y -= p.top; rect.width += p.left + p.right; rect.height += p.top + p.bottom;

    if (percentage) {
        const ops = Array.isArray(percentage) ? percentage : [percentage];
        for (const op of ops) {
            const match = op.match(/(left|right|top|bottom)\s+(\d+)(%|px)/i);
            if (match) {
                const side = match[1].toLowerCase();
                const value = parseInt(match[2], 10);
                const unit = match[3].toLowerCase();

                if (unit === '%') {
                    const factor = value / 100;
                    if (side === 'left') { rect.width *= factor; }
                    else if (side === 'right') { rect.x += rect.width * (1 - factor); rect.width *= factor; }
                    else if (side === 'top') { rect.height *= factor; }
                    else if (side === 'bottom') { rect.y += rect.height * (1 - factor); rect.height *= factor; }
                } else if (unit === 'px') {
                    if (side === 'left') { rect.width = value; }
                    else if (side === 'right') { rect.x += rect.width - value; rect.width = value; }
                    else if (side === 'top') { rect.height = value; }
                    else if (side === 'bottom') { rect.y += rect.height - value; rect.height = value; }
                }
            }
        }
    }

    const fullPath = path.join(outDir, pathname);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const recordMode = options.recordValuesMode !== undefined ? options.recordValuesMode : CONFIG.recordValuesMode;
    // When recording values from the current run, keep live values on screen rather than overwriting them with old defaults.
    const targetValues = recordMode ? {} : resolveCaptureValues(fullPath, options.values || {});
    let liveValues = {};
    if (options.normalizeDom !== false) {
        liveValues = await applyDomNormalization(page, targetValues).catch(() => ({}));
    }

    try {
        await page.screenshot({
            path: fullPath,
            omitBackground,
            animations: 'disabled',
            caret: 'hide',
            clip: {
                x: Math.max(0, rect.x),
                y: Math.max(0, rect.y),
                width: Math.max(1, rect.width),
                height: Math.max(1, rect.height)
            }
        });
    } finally {
        if (options.normalizeDom !== false) {
            await restoreDomNormalization(page);
        }
    }

    recordCaptureDate(fullPath, options.captureDate, liveValues, recordMode);

    console.log(`📸 Captured: ${pathname}`);
    if (shouldClear) await clearHighlights(page);
}

async function suppressToasts(page) {
    await page.addStyleTag({ 
        content: `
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
        `
    }).catch(() => {});
}

async function dismissToasts(page) {
    // CSS suppression in suppressToasts hides toasts and tooltips safely without breaking React DOM trees.
    await suppressToasts(page);
}

module.exports = {
    CONFIG,
    capture,
    recordCaptureDate,
    highlightElement,
    clearHighlights,
    suppressToasts,
    dismissToasts
};