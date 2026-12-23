import { ContextMenuApi, Menu, React, UserStore } from "@webpack/common";

import { LocalBadge, Rarity } from "../types";
import { setRowWindow } from "./badges";
import { MENU_ICON_BY_LABEL, NATIVE_PILL, POP_ICON, RARITY_ICON, RARITY_LABEL, T } from "./constants";
import { openBadgePanel } from "./panel";
import { moveToEdge, openLink, readBadges, toggleHidden, writeBadges } from "./storage";

const FOOTER_SELECTOR = '[class*="directoryFooter_"]';
const TITLE_GROUP_SELECTOR = '[class*="badgeTitleGroup_"]';
const POPOUT_GRID_SELECTOR = '[class*="badgeGrid_"]:not([data-vc-cb-grid])';

const svgMarkup = (inner: string, size: number) =>
    `<svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" fill="none" viewBox="0 0 24 24">${inner}</svg>`;

const menuIcon = (inner: string) => function MenuIcon(props: { className?: string; }) {
    return (
        <svg className={props?.className} aria-hidden="true" role="img" width="24" height="24" viewBox="0 0 24 24" fill="none"
            dangerouslySetInnerHTML={{ __html: inner }} />
    );
};

const ICON_INFO = menuIcon(POP_ICON.info);
const ICON_FRONT = menuIcon(POP_ICON.front);
const ICON_BACK = menuIcon(POP_ICON.back);
const ICON_HIDE = menuIcon(POP_ICON.eyeOff);
const ICON_UNHIDE = menuIcon(POP_ICON.eye);

const elt = (tag: string, className?: string) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
};

type MergedItem = { kind: "native"; index: number; } | { kind: "custom"; badge: LocalBadge; };

function mergeOrder(nativeCount: number, customs: LocalBadge[]): MergedItem[] {
    const out: MergedItem[] = [];
    const slot = (b: LocalBadge) => Math.min(Math.max(b.after ?? 0, 0), nativeCount);
    for (let k = 0; k <= nativeCount; k++) {
        for (const badge of customs) if (slot(badge) === k) out.push({ kind: "custom", badge });
        if (k < nativeCount) out.push({ kind: "native", index: k });
    }
    return out;
}

const tileSignature = (b: LocalBadge) =>
    `${b.id}:${b.hidden ? 1 : 0}:${b.name}:${b.icon.length}:${b.icon.slice(-16)}`;

function getUniqueBadges(): LocalBadge[] {
    return Array.from(new Map(readBadges().map(b => [b.id, b])).values());
}

function extractContainerUserId(container: Element | null): string | null {
    if (!container) return null;

    const directId =
        container.getAttribute("data-user-id")
        ?? container.querySelector<HTMLElement>("[data-user-id]")?.getAttribute("data-user-id");
    if (directId) return directId;

    const userHref = container.querySelector<HTMLAnchorElement>('a[href*="/users/"]')?.getAttribute("href");
    const userMatch = userHref?.match(/\/users\/(\d+)/);
    if (userMatch?.[1]) return userMatch[1];

    const avatarSrc = container.querySelector<HTMLImageElement>('img[src*="/avatars/"]')?.src;
    const avatarMatch = avatarSrc?.match(/\/avatars\/(\d+)\//);
    if (avatarMatch?.[1]) return avatarMatch[1];

    return null;
}

function isAllowedContainer(container: Element | null): boolean {
    const currentId = UserStore.getCurrentUser()?.id;
    const foundId = extractContainerUserId(container);
    if (!currentId || !foundId) return true;
    return foundId === currentId;
}

function clearCustomTiles(grid: Element) {
    grid.querySelectorAll("[data-vc-cb-id]").forEach(el => el.remove());
}

function onDocumentClick(e: MouseEvent) {
    const target = e.target as Element | null;
    const el = target?.closest?.("[data-vc-cb]") ?? target?.closest?.("a")?.querySelector("[data-vc-cb]") ?? null;
    const id = el?.getAttribute("data-vc-cb");
    const badge = id ? getUniqueBadges().find(b => b.id === id) : undefined;
    if (badge?.link) {
        e.preventDefault();
        e.stopPropagation();
        openLink(badge.link);
    }
}

function injectFooterButton(footer: Element) {
    if (footer.querySelector("[data-vc-cb-slot]")) return;
    const dialog = footer.closest('[role="dialog"][aria-label="Badge Directory"]');
    if (dialog && !isAllowedContainer(dialog)) return;

    const slot = elt("div");
    slot.setAttribute("data-vc-cb-slot", "");
    const native = footer.querySelector("button");
    const button = native ? (native.cloneNode(true) as HTMLButtonElement) : (elt("button", "vc-gcb-btn vc-gcb-btn-primary") as HTMLButtonElement);
    if (native) {
        const label = button.querySelector("span");
        if (label) label.textContent = T.footerButton;
        else button.textContent = T.footerButton;
    } else {
        button.type = "button";
        button.textContent = T.footerButton;
    }
    button.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); openBadgePanel(); });
    slot.appendChild(button);
    footer.appendChild(slot);
}

function buildNativePill(rarity: Rarity): HTMLElement {
    let baseClasses = NATIVE_PILL.base;
    let rarityClass = NATIVE_PILL.rarity(rarity);
    let labelClass = NATIVE_PILL.label;

    const sample = document.querySelector<HTMLElement>('[class*="rarity-"][class*="badge_"]:not([data-vc-cb-pill])');
    if (sample) {
        const current = Array.from(sample.classList).find(c => c.startsWith("rarity-"));
        if (current) {
            baseClasses = Array.from(sample.classList).filter(c => c !== current).join(" ");
            rarityClass = current.replace(/^rarity-[a-z]+/i, `rarity-${rarity}`);
        }
        const sampleLabel = sample.querySelector("span")?.className;
        if (sampleLabel) labelClass = sampleLabel;
    }

    const pill = elt("div", `${baseClasses} ${rarityClass}`);
    pill.setAttribute("data-text-variant", "body-xs/semibold");
    pill.setAttribute("data-vc-cb-pill", rarity);
    pill.innerHTML =
        `<svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 24 24">${RARITY_ICON[rarity]}</svg>` +
        `<span class="${labelClass}">${RARITY_LABEL[rarity]}</span>`;
    return pill;
}

function buildPillSegment(line: Element, rarity: Rarity): HTMLElement | null {
    const template = line.querySelector<HTMLElement>('[class*="badgeAccessorySegment_"]');
    if (!template) return null;
    const segment = elt("span", template.className);
    segment.setAttribute("data-vc-cb-rarity-seg", rarity);
    const dot = line.querySelector('[class*="badgeAccessoryDot_"]');
    if (dot) segment.appendChild(dot.cloneNode(true));
    segment.appendChild(buildNativePill(rarity));
    return segment;
}

function readBadgeTitle(group: Element): string {
    const heading = group.querySelector('[class*="badgeTitle_"]');
    if (!heading) return "";
    const clone = heading.cloneNode(true) as Element;
    clone.querySelector('[class*="badgeEyebrow_"]')?.remove();
    return (clone.textContent ?? "").trim().toLowerCase();
}

function syncRarityPill(group: Element) {
    if (group.closest("[data-vc-cb-dir-preview]")) return;
    const container = group.closest('[role="dialog"]');
    if (container && !isAllowedContainer(container)) {
        group.querySelector("[data-vc-cb-rarity-seg]")?.remove();
        return;
    }

    const line = group.querySelector('[class*="badgeAccessoryLine_"]');
    if (!line) return;
    const existing = line.querySelector<HTMLElement>("[data-vc-cb-rarity-seg]");
    const hasNativePill = !!line.querySelector('[class*="rarity-"]:not([data-vc-cb-pill])');
    const title = readBadgeTitle(group);
    const badge = hasNativePill || !title
        ? undefined
        : getUniqueBadges().find(b => b.rarity && (title === b.name.trim().toLowerCase() || title.endsWith(b.name.trim().toLowerCase())));

    if (!badge?.rarity) return void existing?.remove();
    if (existing?.getAttribute("data-vc-cb-rarity-seg") === badge.rarity) return;
    existing?.remove();
    const segment = buildPillSegment(line, badge.rarity);
    if (segment) line.appendChild(segment);
}

function injectMenuIcons() {
    document.querySelectorAll<HTMLElement>('[role="menuitem"]').forEach(item => {
        if (item.querySelector('[class*="iconContainer"]')) return;
        const label = item.querySelector<HTMLElement>('[class*="label_"]');
        const inner = MENU_ICON_BY_LABEL[label?.textContent?.trim() ?? ""];
        const labelClass = label && Array.from(label.classList).find(cn => cn.startsWith("label_"));
        if (!label || !inner || !labelClass) return;
        const suffix = labelClass.slice("label".length);
        const box = elt("div", `iconContainerLeft${suffix} iconContainer${suffix}`);
        box.innerHTML = `<svg aria-hidden="true" class="icon${suffix}" role="img" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">${inner}</svg>`;
        label.before(box);
    });
}

const visibleTiles = (grid: Element) =>
    Array.from(grid.children).filter(el => /dragTarget_/.test((el as HTMLElement).className)) as HTMLElement[];

function openBadgeMenu(ev: MouseEvent, id: string) {
    const badge = getUniqueBadges().find(b => b.id === id);
    if (!badge) return;
    const grid = (ev.target as Element | null)?.closest?.('[class*="badgeGrid_"]');
    const tiles = grid && !badge.hidden ? visibleTiles(grid) : [];
    const index = tiles.findIndex(t => t.getAttribute("data-vc-cb-id") === id);
    const isFirst = index === 0;
    const isLast = index >= 0 && index === tiles.length - 1;

    try {
        ContextMenuApi.openContextMenu(ev as any, () => (
            <Menu.Menu navId="vc-cb-badge-menu" onClose={ContextMenuApi.closeContextMenu} aria-label={badge.name}>
                <Menu.MenuGroup label={badge.name}>
                    <Menu.MenuItem id="vc-cb-view" label={T.viewDetails} icon={ICON_INFO} action={() => openBadgePanel(id)} />
                    {!badge.hidden && !isFirst && <Menu.MenuItem id="vc-cb-front" label={T.moveFront} icon={ICON_FRONT} action={() => moveToEdge(id, "front")} />}
                    {!badge.hidden && !isLast && <Menu.MenuItem id="vc-cb-back" label={T.moveBack} icon={ICON_BACK} action={() => moveToEdge(id, "back")} />}
                    <Menu.MenuItem id="vc-cb-hide" label={badge.hidden ? T.unhideBadge : T.hideBadge} icon={badge.hidden ? ICON_UNHIDE : ICON_HIDE} action={() => toggleHidden(id)} />
                </Menu.MenuGroup>
            </Menu.Menu>
        ));
    } catch {
        openBadgePanel(id);
    }
}

let dragId: string | null = null;
let lastOver: HTMLElement | null = null;

function buildCustomTile(b: LocalBadge, c: (name: string) => string): HTMLElement {
    const container = elt("div", c("badgeTileContainer"));
    const tile = elt("div", c("badgeTile"));
    const img = elt("img", c("badgeTileIcon") + (b.hidden ? ` ${c("badgeTileIconHidden")}` : "")) as HTMLImageElement;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    img.src = b.icon;
    tile.appendChild(img);
    container.appendChild(tile);

    if (b.hidden) {
        const indicator = elt("div", c("hiddenIndicator"));
        indicator.setAttribute("aria-hidden", "true");
        indicator.innerHTML = svgMarkup(POP_ICON.eyeOff, 20);
        container.appendChild(indicator);
    }

    const more = elt("button", c("overflowButton")) as HTMLButtonElement;
    more.type = "button";
    more.setAttribute("aria-haspopup", "menu");
    more.setAttribute("aria-expanded", "false");
    more.setAttribute("aria-label", `More options, ${b.name}${b.hidden ? ", hidden" : ""}`);
    more.innerHTML = svgMarkup(POP_ICON.dots, 16);
    more.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); openBadgeMenu(ev, b.id); });
    container.appendChild(more);

    const sig = tileSignature(b);
    if (b.hidden) {
        container.setAttribute("data-vc-cb-id", b.id);
        container.setAttribute("data-vc-cb-sig", sig);
        return container;
    }

    const target = elt("div", c("dragTarget"));
    target.draggable = true;
    target.setAttribute("data-vc-cb-id", b.id);
    target.setAttribute("data-vc-cb-sig", sig);
    target.setAttribute("aria-label", `${b.name}. Drag to reorder.`);

    const handle = elt("div", c("dragHandle"));
    handle.setAttribute("role", "button");
    handle.setAttribute("tabindex", "0");
    handle.setAttribute("aria-label", `Drag to reorder ${b.name}`);
    handle.innerHTML = svgMarkup(POP_ICON.grip, 18);

    target.append(container, handle);
    return target;
}

function selectDirectoryTab(dialog: Element, activeTab: Element | null, c: (name: string) => string) {
    const selectedClass = Array.from(dialog.querySelectorAll('[role="tab"]')).map(t =>
        Array.from(t.classList).find(cn => cn.startsWith("badgeSlotSelected_"))
    ).find(Boolean) ?? c("badgeSlotSelected");

    dialog.querySelectorAll('[role="tab"]').forEach(tab => {
        tab.setAttribute("aria-selected", String(tab === activeTab));
        tab.classList.toggle(selectedClass, tab === activeTab);
    });
}

function hideDirectoryPreview(dialog: Element) {
    dialog.querySelector("[data-vc-cb-dir-preview]")?.remove();
    const scroller = dialog.querySelector<HTMLElement>('[class*="detailScroller_"]');
    if (scroller) scroller.style.display = "";
}

function buildDescriptionCard(text: string, onClickUrl?: string): HTMLElement {
    const card = elt("div", "descriptionCard_RXxYOV");
    const header = elt("div", "descriptionCardHeader_RXxYOV");
    const group = elt("div", "descriptionTextGroup_RXxYOV");
    const body = elt("div", "body-sm/medium_RAOoio descriptionText_RXxYOV");
    body.style.color = "var(--text-default)";
    if (onClickUrl) {
        const link = elt("a") as HTMLAnchorElement;
        link.href = onClickUrl;
        link.textContent = text;
        link.style.cssText = "color:var(--text-link,#00a8fc);text-decoration:underline";
        link.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); openLink(onClickUrl); });
        body.appendChild(link);
    } else {
        body.textContent = text;
    }
    group.appendChild(body);
    header.appendChild(group);
    card.appendChild(header);
    return card;
}

function applyDirectoryDetails(dialog: Element, badge: LocalBadge) {
    const scroller = dialog.querySelector<HTMLElement>('[class*="detailScroller_"]');
    const parent = scroller?.parentElement;
    if (!scroller || !parent) return;

    scroller.style.display = "none";
    let preview = parent.querySelector<HTMLElement>("[data-vc-cb-dir-preview]");
    if (!preview) {
        preview = elt("div", scroller.className);
        preview.setAttribute("data-vc-cb-dir-preview", "");
        parent.appendChild(preview);
    }

    const graphic = elt("img", "badgeGraphic_RXxYOV") as HTMLImageElement;
    graphic.alt = "";
    graphic.setAttribute("aria-hidden", "true");
    graphic.draggable = false;
    graphic.src = badge.icon;

    const heading = elt("h2", "display-sm_RAOoio defaultColor_HtJY5C badgeTitle_RXxYOV");
    heading.style.color = "var(--text-strong)";
    const titleName = elt("span", "badgeTitleName_RXxYOV");
    titleName.textContent = badge.name;
    heading.appendChild(titleName);

    const line = elt("div", "badgeAccessoryLine_RXxYOV");
    if (badge.rarity) {
        const seg = elt("span", "badgeAccessorySegment_RXxYOV");
        seg.setAttribute("data-vc-cb-rarity-seg", badge.rarity);
        seg.appendChild(buildNativePill(badge.rarity));
        line.appendChild(seg);
    }

    const titleGroup = elt("div", "badgeTitleGroup_RXxYOV");
    titleGroup.append(heading, line);
    const identity = elt("div", "badgeIdentity_RXxYOV");
    identity.appendChild(titleGroup);

    const details = elt("div", "badgeDetails_RXxYOV");
    details.appendChild(buildDescriptionCard(badge.description ?? T.customBadge));
    if (badge.link) details.appendChild(buildDescriptionCard(badge.link, badge.link));

    const info = elt("div", "badgeInfo_RXxYOV");
    info.append(identity, details);

    preview.replaceChildren(elt("div", "detailHeader_RXxYOV"), graphic, info);
}

function buildDirectoryTile(b: LocalBadge, c: (name: string) => string, dialog: Element): HTMLElement {
    const slot = elt("div", c("badgeSlot"));
    slot.setAttribute("role", "tab");
    slot.setAttribute("tabindex", "-1");
    slot.setAttribute("aria-selected", "false");
    slot.setAttribute("aria-label", b.name);
    slot.setAttribute("data-vc-cb-id", b.id);
    slot.setAttribute("data-vc-cb-sig", tileSignature(b));

    const img = elt("img", c("badgeSlotIcon")) as HTMLImageElement;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    if (b.hidden) img.style.opacity = "0.35";
    img.src = b.icon;
    slot.appendChild(img);

    slot.addEventListener("click", ev => {
        ev.preventDefault();
        ev.stopPropagation();
        selectDirectoryTab(dialog, slot, c);
        (document.activeElement as HTMLElement | null)?.blur?.();
        applyDirectoryDetails(dialog, b);
    });
    slot.addEventListener("contextmenu", ev => { ev.preventDefault(); ev.stopPropagation(); openBadgeMenu(ev, b.id); });
    return slot;
}

function tileFromTarget(grid: Element, target: EventTarget | null): HTMLElement | null {
    const el = (target as Element | null)?.closest?.('[class*="dragTarget_"]') as HTMLElement | null;
    return el && el.parentElement === grid ? el : null;
}

function commitPopoutOrder(grid: HTMLElement, target: HTMLElement | null) {
    const dragged = grid.querySelector<HTMLElement>(`[class*="dragTarget_"][data-vc-cb-id="${dragId}"]`);
    if (!dragged) return;
    if (target && target !== dragged) {
        const tiles = visibleTiles(grid);
        if (tiles.indexOf(dragged) < tiles.indexOf(target)) target.after(dragged);
        else target.before(dragged);
    }

    let natives = 0;
    const placed: { id: string; after: number; }[] = [];
    for (const tile of visibleTiles(grid)) {
        const id = tile.getAttribute("data-vc-cb-id");
        if (id) placed.push({ id, after: natives });
        else natives++;
    }

    const list = getUniqueBadges();
    const byId = new Map(list.map(b => [b.id, b]));
    const slots = list.map((b, i) => (b.hidden ? -1 : i)).filter(i => i >= 0);
    placed.forEach((p, k) => {
        const badge = byId.get(p.id);
        if (badge && slots[k] !== undefined) list[slots[k]] = { ...badge, after: p.after };
    });
    writeBadges(list);
}

function bindGridDnd(grid: HTMLElement) {
    if (grid.hasAttribute("data-vc-cb-dnd")) return;
    grid.setAttribute("data-vc-cb-dnd", "");
    const clearOver = () => grid.querySelectorAll("[data-over]").forEach(n => n.removeAttribute("data-over"));

    grid.addEventListener("dragstart", ev => {
        const tile = tileFromTarget(grid, ev.target);
        const id = tile?.getAttribute("data-vc-cb-id");
        if (!tile || !id) return;
        dragId = id;
        lastOver = null;
        ev.stopPropagation();
        ev.dataTransfer?.setData("text/plain", id);
        if (ev.dataTransfer) ev.dataTransfer.effectAllowed = "move";
    }, true);

    const hover = (ev: DragEvent) => {
        if (!dragId) return;
        ev.preventDefault();
        ev.stopPropagation();
        const tile = tileFromTarget(grid, ev.target);
        if (tile && tile.getAttribute("data-vc-cb-id") !== dragId && tile !== lastOver) {
            clearOver();
            tile.setAttribute("data-over", "true");
            lastOver = tile;
        }
    };
    grid.addEventListener("dragenter", hover, true);
    grid.addEventListener("dragover", hover, true);
    grid.addEventListener("drop", ev => {
        if (!dragId) return;
        ev.preventDefault();
        ev.stopPropagation();
        const target = tileFromTarget(grid, ev.target) ?? lastOver;
        clearOver();
        commitPopoutOrder(grid, target);
        dragId = lastOver = null;
    }, true);
    grid.addEventListener("dragend", ev => {
        if (!dragId) return;
        ev.stopPropagation();
        clearOver();
        dragId = lastOver = null;
    }, true);
}

function syncGridItems(grid: HTMLElement, badges: LocalBadge[], build: (b: LocalBadge) => HTMLElement, isVisible: (el: HTMLElement) => boolean) {
    const isOurs = (el: Element) => el.hasAttribute("data-vc-cb-id");
    const byId = new Map<string, HTMLElement>();
    const seenIds = new Set<string>();

    for (const el of Array.from(grid.children) as HTMLElement[]) {
        const id = el.getAttribute("data-vc-cb-id");
        if (!id) continue;
        const badge = badges.find(b => b.id === id);
        if (!badge || el.getAttribute("data-vc-cb-sig") !== tileSignature(badge) || seenIds.has(id)) {
            el.remove();
        } else {
            seenIds.add(id);
            byId.set(id, el);
        }
    }
    for (const badge of badges) if (!byId.has(badge.id)) byId.set(badge.id, build(badge));
    byId.forEach(el => { if (!el.isConnected) grid.appendChild(el); });

    const nativeVisible = Array.from(grid.children).filter(el => isVisible(el as HTMLElement) && !isOurs(el)) as HTMLElement[];
    const desired = mergeOrder(nativeVisible.length, badges.filter(b => !b.hidden)).map(item =>
        item.kind === "native" ? nativeVisible[item.index] : byId.get(item.badge.id)!
    );
    desired.forEach((el, i) => {
        if (!isOurs(el)) return;
        const prev = desired[i - 1];
        const next = desired[i + 1];
        if (prev && prev.nextElementSibling !== el) prev.after(el);
        else if (!prev && next && el.nextElementSibling !== next) next.before(el);
    });

    const hiddenTiles = badges.filter(b => b.hidden).map(b => byId.get(b.id)!);
    if (hiddenTiles.length) {
        const tail = Array.from(grid.children).slice(-hiddenTiles.length);
        if (!hiddenTiles.every((t, i) => t === tail[i])) hiddenTiles.forEach(t => grid.appendChild(t));
    }
}

function syncPopoutGrid(grid: HTMLElement) {
    const gridClass = Array.from(grid.classList).find(cn => cn.startsWith("badgeGrid_"));
    if (!gridClass) return;
    const c = (name: string) => `${name}${gridClass.slice("badgeGrid".length)}`;
    const badges = getUniqueBadges();

    const directoryDialog = grid.closest('[role="dialog"][aria-label="Badge Directory"]');
    if (directoryDialog) {
        if (!isAllowedContainer(directoryDialog)) {
            clearCustomTiles(grid);
            hideDirectoryPreview(directoryDialog);
            return;
        }

        if (!directoryDialog.hasAttribute("data-vc-cb-dir-bound")) {
            directoryDialog.setAttribute("data-vc-cb-dir-bound", "");
            directoryDialog.addEventListener("click", ev => {
                const tab = (ev.target as Element | null)?.closest?.('[role="tab"]');
                if (tab && !tab.hasAttribute("data-vc-cb-id")) {
                    selectDirectoryTab(directoryDialog, tab, c);
                    hideDirectoryPreview(directoryDialog);
                }
            }, true);
        }

        const nativeLabels = new Set(
            Array.from(grid.children)
                .filter(el => !el.hasAttribute("data-vc-cb-id"))
                .map(el => (el.getAttribute("aria-label") ?? "").trim().toLowerCase())
                .filter(Boolean)
        );
        const missingBadges = badges.filter(b => !nativeLabels.has(b.name.trim().toLowerCase()));

        syncGridItems(grid, missingBadges, b => buildDirectoryTile(b, c, directoryDialog), () => true);
        return;
    }

    const popoutDialog = grid.closest('[role="dialog"][class*="popout_"]');
    if (!popoutDialog) return;
    if (!isAllowedContainer(popoutDialog)) {
        clearCustomTiles(grid);
        return;
    }

    bindGridDnd(grid);
    syncGridItems(grid, badges, b => buildCustomTile(b, c), el => /dragTarget_/.test(el.className));
}

function syncProfileRow(row: Element) {
    const kids = Array.from(row.children) as HTMLElement[];
    const pairs: { a: HTMLElement; span: HTMLElement | null; id?: string; }[] = [];
    const seenCustomIds = new Set<string>();

    for (let i = 0; i < kids.length; i++) {
        const el = kids[i];
        if (el.tagName !== "A" || !/anchor_/.test(el.className)) continue;
        const next = kids[i + 1];
        const span = next && next.tagName === "SPAN" && /hiddenVisually/.test(next.className) ? next : null;
        const id = el.querySelector("img[data-vc-cb]")?.getAttribute("data-vc-cb") ?? undefined;

        if (id) {
            if (seenCustomIds.has(id)) {
                el.remove();
                span?.remove();
                continue;
            }
            seenCustomIds.add(id);
        }
        pairs.push({ a: el, span, id });
    }

    setRowWindow(row.querySelector('[class*="overflowSlot_"]') ? Math.max(pairs.length, 1) : Infinity);
    const natives = pairs.filter(p => !p.id);
    const customById = new Map(pairs.filter(p => p.id).map(p => [p.id!, p]));
    const visible = getUniqueBadges().filter(b => !b.hidden && customById.has(b.id));
    const desired = mergeOrder(natives.length, visible).map(item =>
        item.kind === "native" ? natives[item.index] : customById.get(item.badge.id)!
    );

    const current = pairs.filter(p => desired.includes(p));
    if (desired.length === current.length && desired.every((p, i) => p === current[i])) return;

    desired.forEach((item, i) => {
        if (!item.id) return;
        const prev = desired[i - 1];
        const next = desired[i + 1];
        if (prev) {
            const trailing = prev.span ?? prev.a;
            if (trailing.nextElementSibling !== item.a) trailing.after(item.a);
        } else if (next && (item.span ?? item.a).nextElementSibling !== next.a) {
            next.a.before(item.a);
        }
        if (item.span && item.a.nextElementSibling !== item.span) item.a.after(item.span);
    });
}

let observer: MutationObserver | null = null;
let scanTimer: ReturnType<typeof setTimeout> | null = null;
let scanning = false;

function scanDiscordUi() {
    scanTimer = null;
    if (scanning) return;
    scanning = true;
    try {
        document.querySelectorAll(`${FOOTER_SELECTOR}, ${TITLE_GROUP_SELECTOR}, ${POPOUT_GRID_SELECTOR}`).forEach(el => {
            if (el.matches(FOOTER_SELECTOR)) injectFooterButton(el);
            else if (el.matches(TITLE_GROUP_SELECTOR)) syncRarityPill(el);
            else syncPopoutGrid(el as HTMLElement);
        });
        const rows = new Set<Element>();
        document.querySelectorAll("img[data-vc-cb]").forEach(img => {
            const row = img.closest('[role="group"]');
            if (row) rows.add(row);
        });
        rows.forEach(syncProfileRow);
        injectMenuIcons();
    } catch (err) {
        console.error("[CustomBadges] UI scan failed:", err);
    } finally {
        scanning = false;
    }
}

export function queueScan() {
    if (scanTimer !== null || !observer || scanning) return;
    scanTimer = setTimeout(scanDiscordUi, 60);
}

export function startDomIntegration() {
    document.addEventListener("click", onDocumentClick, true);
    observer = new MutationObserver(mutations => {
        if (scanning) return;
        if (!mutations.every(m => (m.target as Element | null)?.closest?.("[data-vc-cb-dir-preview]"))) queueScan();
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    queueScan();
}

export function stopDomIntegration() {
    document.removeEventListener("click", onDocumentClick, true);
    observer?.disconnect();
    observer = null;
    scanning = false;
    if (scanTimer !== null) clearTimeout(scanTimer);
    scanTimer = null;
    document.querySelectorAll("[data-vc-cb-slot], [data-vc-cb-rarity-seg], [data-vc-cb-id], [data-vc-cb-dir-preview]").forEach(el => el.remove());
}
