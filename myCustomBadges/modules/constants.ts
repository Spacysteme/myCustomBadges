import { Rarity } from "../types";

/* txt */
export const T = {
    panelTitle: "Your Badges",
    panelSub: "Drag and drop to rearrange your badges, or select one to edit it.",
    addSection: "Add",
    addTile: "Add a badge",
    localOnly: "👁 Your badges are only visible to you, on this client.",
    newBadge: "New badge",
    customBadge: "Custom Badge",
    name: "Name",
    namePlaceholder: "My super badge",
    link: "Clickable link (optional)",
    linkPlaceholder: "https://example.com",
    linkInvalid: "This link is invalid. Please use an http or https address.",
    icon: "Icon",
    iconPlaceholder: "https://… or import an image",
    iconImported: "Image imported from your device",
    iconBroken: "Unable to load this image. Discord blocks most image-hosting sites (those that work include: Imgur, Discord CDN, GitHub, Catbox…). Alternatively, upload the file.",
    importImage: "Import an image",
    unreadable: "Unable to read this image.",
    rarity: "Rarity",
    rarityNone: "None",
    popoutLabel: "Custom badges",
    viewDetails: "View Badge Details",
    moveFront: "Move to Front",
    moveBack: "Move to Back",
    hideBadge: "Hide Badge",
    unhideBadge: "Unhide Badge",
    add: "Add badge",
    save: "Save",
    delete: "Delete",
    confirmDelete: "Confirm deletion",
    position: "Position",
    before: "Move forward",
    after: "Move back",
    footerButton: "Manage Your Badges",
    manage: "Manage my badges"
};

/* rarity */
export const RARITIES: Rarity[] = ["rare", "epic", "mythic"];

export const RARITY_LABEL: Record<Rarity, string> = {
    rare: "Rare",
    epic: "Epic",
    mythic: "Mythic"
};

export const RARITY_ICON: Record<Rarity, string> = {
    rare: '<path fill="currentColor" d="M10.16 4.06a2.13 2.13 0 0 1 3.68 0l8 13.77c.81 1.41-.2 3.17-1.84 3.17H4a2.11 2.11 0 0 1-1.84-3.17l8-13.77Z"></path>',
    epic: '<rect width="16" height="16" x="12" y="1" fill="currentColor" rx="2" transform="rotate(45 12 1)"></rect>',
    mythic: '<path fill="currentColor" d="M11.26 2.86c.38-1.15 2-1.15 2.38 0l1.89 5.83h6.12c1.2 0 1.71 1.54.73 2.25l-4.95 3.6 1.9 5.82a1.25 1.25 0 0 1-1.93 1.4l-4.95-3.6-4.95 3.6c-.98.7-2.3-.25-1.92-1.4l1.89-5.82-4.95-3.6a1.25 1.25 0 0 1 .73-2.25h6.12l1.9-5.83Z"></path>'
};

export const RARITY_COLORS: Record<Rarity, string> = {
    rare: "#4da3ff",
    epic: "#b06bff",
    mythic: "#ff9f1c"
};

export const NATIVE_PILL = {
    base: "defaultColor_MMUIw6 body-xs/semibold_RAOoio badge_4guu7-",
    rarity: (r: Rarity) => `rarity-${r}_4guu7-`,
    label: "label_4guu7-"
};

export const isRarity = (v: unknown): v is Rarity =>
    v === "rare" || v === "epic" || v === "mythic";

/* popout/context menu icons */
export const POP_ICON = {
    dots: '<path fill="currentColor" fill-rule="evenodd" d="M4 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm8 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" clip-rule="evenodd"></path>',
    grip: '<path fill="currentColor" fill-rule="evenodd" d="M6 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm0 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm2 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm6-18a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm2 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm-2 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" clip-rule="evenodd"></path>',
    eyeOff: '<path fill="currentColor" d="M1.3 21.3a1 1 0 1 0 1.4 1.4l20-20a1 1 0 0 0-1.4-1.4l-20 20ZM3.16 16.05c.18.24.53.26.74.05l.72-.72c.18-.18.2-.45.05-.66a15.7 15.7 0 0 1-1.43-2.52.48.48 0 0 1 0-.4c.4-.9 1.18-2.37 2.37-3.72C7.13 6.38 9.2 5 12 5c.82 0 1.58.12 2.28.33.18.05.38 0 .52-.13l.8-.8c.25-.25.18-.67-.15-.79A9.79 9.79 0 0 0 12 3C4.89 3 1.73 10.11 1.11 11.7a.83.83 0 0 0 0 .6c.25.64.9 2.15 2.05 3.75Z"></path><path fill="currentColor" d="M8.18 10.81c-.13.43.36.65.67.34l2.3-2.3c.31-.31.09-.8-.34-.67a4 4 0 0 0-2.63 2.63ZM12.85 15.15c-.31.31-.09.8.34.67a4.01 4.01 0 0 0 2.63-2.63c.13-.43-.36-.65-.67-.34l-2.3 2.3Z"></path><path fill="currentColor" d="M9.72 18.67a.52.52 0 0 0-.52.13l-.8.8c-.25.25-.18.67.15.79 1.03.38 2.18.61 3.45.61 7.11 0 10.27-7.11 10.89-8.7a.83.83 0 0 0 0-.6c-.25-.64-.9-2.15-2.05-3.75a.49.49 0 0 0-.74-.05l-.72.72a.51.51 0 0 0-.05.66 15.7 15.7 0 0 1 1.43 2.52c.06.13.06.27 0 .4-.4.9-1.18 2.37-2.37 3.72C16.87 17.62 14.8 19 12 19c-.82 0-1.58-.12-2.28-.33Z"></path>',
    eye: '<path fill="currentColor" d="M15.56 11.77c.2-.1.44.02.44.23a4 4 0 1 1-4-4c.21 0 .33.25.23.44a2.5 2.5 0 0 0 3.32 3.32Z"></path><path fill="currentColor" fill-rule="evenodd" d="M22.89 11.7c.07.2.07.4 0 .6C22.27 13.9 19.1 21 12 21c-7.11 0-10.27-7.11-10.89-8.7a.83.83 0 0 1 0-.6C1.73 10.1 4.9 3 12 3c7.11 0 10.27 7.11 10.89 8.7Zm-4.5-3.62A15.11 15.11 0 0 1 20.85 12c-.38.88-1.18 2.47-2.46 3.92C16.87 17.62 14.8 19 12 19c-2.8 0-4.87-1.38-6.39-3.08A15.11 15.11 0 0 1 3.15 12c.38-.88 1.18-2.47 2.46-3.92C7.13 6.38 9.2 5 12 5c2.8 0 4.87 1.38 6.39 3.08Z" clip-rule="evenodd"></path>',
    info: '<circle cx="12" cy="12" r="10" fill="transparent"></circle><path fill="currentColor" fill-rule="evenodd" d="M23 12a11 11 0 1 1-22 0 11 11 0 0 1 22 0Zm-9.5-4.75a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Zm-.77 3.96a1 1 0 1 0-1.96-.42l-1.04 4.86a2.77 2.77 0 0 0 4.31 2.83l.24-.17a1 1 0 1 0-1.16-1.62l-.24.17a.77.77 0 0 1-1.2-.79l1.05-4.86Z" clip-rule="evenodd"></path>',
    front: '<path fill="currentColor" d="M3.3 11.3a1 1 0 0 0 0 1.4l8 8a1 1 0 1 0 1.4-1.4L6.42 13H20a1 1 0 1 0 0-2H6.41l6.3-6.3a1 1 0 0 0-1.42-1.4l-8 8Z"></path>',
    back: '<path fill="currentColor" d="M20.7 12.7a1 1 0 0 0 0-1.4l-8-8a1 1 0 1 0-1.4 1.4l6.29 6.3H4a1 1 0 1 0 0 2h13.59l-6.3 6.3a1 1 0 0 0 1.42 1.4l8-8Z"></path>'
};

export const MENU_ICON_BY_LABEL: Record<string, string> = {
    [T.viewDetails]: POP_ICON.info,
    [T.moveFront]: POP_ICON.front,
    [T.moveBack]: POP_ICON.back,
    [T.hideBadge]: POP_ICON.eyeOff,
    [T.unhideBadge]: POP_ICON.eye
};

/* styles */
export const STYLE_ID = "vc-custom-badges-style";

export const CSS = `
.vc-gcb-body{display:flex;min-height:460px;max-height:78vh;color:var(--text-default,var(--text-normal,#dbdee1))}
.vc-gcb-side{box-sizing:border-box;flex:none;width:280px;padding:24px 20px;display:flex;flex-direction:column;gap:16px;overflow:auto;border-right:1px solid var(--border-subtle,var(--background-modifier-accent,rgba(255,255,255,.08)))}
.vc-gcb-main{position:relative;box-sizing:border-box;flex:1;min-width:0;padding:32px 28px 28px;overflow:auto}
.vc-gcb-close{position:absolute;top:16px;right:16px}
.vc-gcb-title{margin:0;font-size:20px;line-height:24px;font-weight:700;color:var(--header-primary,#fff)}
.vc-gcb-sub{margin:6px 0 0;font-size:14px;line-height:18px;color:var(--text-muted,#949ba4)}
.vc-gcb-foot{margin-top:auto;font-size:12px;line-height:16px}
.vc-gcb-section{font-size:14px;font-weight:600;color:var(--header-secondary,#b5bac1)}

.vc-gcb-grid{display:grid;grid-template-columns:repeat(auto-fill,48px);gap:8px}
.vc-gcb-tile{box-sizing:border-box;width:48px;height:48px;padding:0;display:flex;align-items:center;justify-content:center;border:2px solid transparent;border-radius:8px;background:var(--background-surface-high,var(--background-secondary,#2b2d31));color:var(--interactive-normal,#b5bac1);font-size:22px;cursor:pointer}
.vc-gcb-tile:hover{background:var(--background-modifier-hover,rgba(255,255,255,.08))}
.vc-gcb-tile img{width:28px;height:28px;object-fit:contain;pointer-events:none}
.vc-gcb-tile[data-selected="true"]{border-color:var(--brand-500,#5865f2)}
.vc-gcb-tile[data-over="true"]{outline:2px dashed var(--brand-500,#5865f2);outline-offset:2px}

.vc-gcb-hero{display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:24px;text-align:center}
.vc-gcb-preview{width:104px;height:104px;display:flex;align-items:center;justify-content:center;margin-bottom:6px}
.vc-gcb-preview img{max-width:100%;max-height:100%;object-fit:contain}
.vc-gcb-preview-empty{width:72px;height:72px;display:flex;align-items:center;justify-content:center;border:2px dashed var(--border-subtle,rgba(255,255,255,.2));border-radius:16px;font-size:28px;color:var(--text-muted,#949ba4)}
.vc-gcb-eyebrow{font-size:14px;color:var(--text-muted,#949ba4)}
.vc-gcb-meta{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px}
.vc-gcb-dot{width:3px;height:3px;border-radius:50%;background:var(--text-muted,#949ba4)}
.vc-gcb-pill{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border:1px solid color-mix(in srgb,currentColor 55%,transparent);border-radius:999px;background:color-mix(in srgb,currentColor 14%,transparent);font-size:12px;font-weight:600;line-height:16px;text-transform:uppercase;letter-spacing:.2px;white-space:nowrap}
.vc-gcb-pill[data-rarity="rare"]{color:${RARITY_COLORS.rare}}
.vc-gcb-pill[data-rarity="epic"]{color:${RARITY_COLORS.epic}}
.vc-gcb-pill[data-rarity="mythic"]{color:${RARITY_COLORS.mythic}}
.vc-gcb-chip{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:36px;padding:0 10px;border:2px solid transparent;border-radius:8px;background:var(--background-modifier-hover,rgba(255,255,255,.1));color:var(--text-default,#dbdee1);font-size:14px;font-weight:600;cursor:pointer}
.vc-gcb-chip:hover{background:var(--background-modifier-selected,rgba(255,255,255,.16))}
.vc-gcb-chip[data-selected="true"]{border-color:var(--brand-500,#5865f2)}
.vc-gcb-hero-name{margin:0;max-width:100%;font-size:28px;line-height:32px;font-weight:800;color:var(--header-primary,#fff);overflow-wrap:anywhere}

.vc-gcb-card{padding:20px;border-radius:12px;background:var(--background-surface-high,var(--background-secondary,#2b2d31))}
.vc-gcb-field{display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
.vc-gcb-label{font-size:13px;font-weight:600;color:var(--header-secondary,#b5bac1)}
.vc-gcb-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.vc-gcb-row .vc-gcb-input{flex:1;min-width:140px}
.vc-gcb-actions{margin-top:4px}
.vc-gcb-error{font-size:12px;line-height:16px;color:var(--text-danger,#fa777c)}

.vc-gcb-input{box-sizing:border-box;width:100%;height:40px;padding:0 12px;border:1px solid var(--border-subtle,rgba(255,255,255,.1));border-radius:8px;background:var(--background-base-lowest,var(--input-background,#1e1f22));color:var(--text-default,var(--text-normal,#dbdee1));font-size:15px;outline:none}
.vc-gcb-input:focus{border-color:var(--brand-500,#5865f2)}
.vc-gcb-input[data-invalid="true"]{border-color:var(--status-danger,#f23f43)}

.vc-gcb-btn{height:36px;padding:0 14px;border:0;border-radius:8px;background:var(--background-modifier-hover,rgba(255,255,255,.1));color:var(--text-default,#dbdee1);font-size:14px;font-weight:600;cursor:pointer}
.vc-gcb-btn:hover:not(:disabled){background:var(--background-modifier-selected,rgba(255,255,255,.16))}
.vc-gcb-btn:disabled{opacity:.45;cursor:not-allowed}
.vc-gcb-btn-primary{background:var(--brand-500,#5865f2);color:#fff}
.vc-gcb-btn-primary:hover:not(:disabled){background:var(--brand-560,#4752c4)}
.vc-gcb-btn-danger{background:transparent;color:var(--text-danger,#fa777c)}
.vc-gcb-btn-danger:hover:not(:disabled){background:var(--status-danger,#da373c);color:#fff}
.vc-gcb-btn:focus-visible,.vc-gcb-tile:focus-visible,.vc-gcb-chip:focus-visible{outline:2px solid var(--focus-primary,#00a8fc);outline-offset:2px}

[class*="directoryFooter_"]:has([data-vc-cb-slot]){display:flex;flex-direction:column;gap:8px}
[data-vc-cb-slot]{width:100%}
[data-vc-cb-slot] > button{width:100%}

.vc-gcb-tile[data-hidden="true"] img{opacity:.35;filter:grayscale(1)}
.vc-gcb-pop-label{margin:12px 0 8px;font-size:12px;line-height:16px;font-weight:600;color:var(--text-subtle,var(--text-muted,#949ba4))}
[class*="badgeGrid_"] [data-over="true"]{outline:2px dashed var(--brand-500,#5865f2);outline-offset:2px;border-radius:8px}

@media (max-width:700px){
  .vc-gcb-body{flex-direction:column;max-height:86vh;overflow:auto}
  .vc-gcb-side{width:auto;border-right:0;border-bottom:1px solid var(--border-subtle,rgba(255,255,255,.08));overflow:visible}
  .vc-gcb-main{overflow:visible}
}
`;

export function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
}

export function removeStyle() {
    document.getElementById(STYLE_ID)?.remove();
}
