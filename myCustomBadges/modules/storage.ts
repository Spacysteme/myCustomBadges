import { settings } from "../settings";
import { FormValues, LocalBadge } from "../types";
import { isRarity } from "./constants";
import { queueScan } from "./dom";

export function parseBadges(raw: unknown): LocalBadge[] {
    try {
        const data = JSON.parse(typeof raw === "string" ? raw : "[]");
        if (!Array.isArray(data)) return [];
        return data
            .filter(b => b && typeof b.id === "string" && typeof b.icon === "string" && b.icon)
            .map(b => ({
                id: b.id as string,
                name: String(b.name ?? "").trim() || "Badge",
                icon: b.icon as string,
                link: typeof b.link === "string" && b.link ? b.link : undefined,
                rarity: isRarity(b.rarity) ? b.rarity : undefined,
                hidden: b.hidden === true ? true : undefined,
                after: Number.isFinite(b.after) && b.after >= 0 ? Math.floor(b.after) : 0
            }));
    } catch {
        return [];
    }
}

export const readBadges = () => parseBadges(settings.store.badgesData);

export const writeBadges = (list: LocalBadge[]) => {
    settings.store.badgesData = JSON.stringify(list);
    queueScan();
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function addBadge(values: FormValues): string {
    const id = uid();
    writeBadges([...readBadges(), { id, name: values.name, icon: values.icon, link: values.link, rarity: values.rarity }]);
    return id;
}

export function updateBadge(id: string, values: FormValues) {
    writeBadges(readBadges().map(b => (b.id === id ? { ...b, name: values.name, icon: values.icon, link: values.link, rarity: values.rarity } : b)));
}

export function removeBadge(id: string) {
    writeBadges(readBadges().filter(b => b.id !== id));
}

export function moveBadge(fromId: string, toId?: string) {
    if (!toId || fromId === toId) return;
    const list = readBadges();
    const from = list.findIndex(b => b.id === fromId);
    const to = list.findIndex(b => b.id === toId);
    if (from < 0 || to < 0) return;
    const targetAfter = list[to].after ?? 0;
    const [moved] = list.splice(from, 1);
    moved.after = targetAfter;
    list.splice(to, 0, moved);
    writeBadges(list);
}

export function moveToEdge(id: string, edge: "front" | "back") {
    const list = readBadges();
    const index = list.findIndex(b => b.id === id);
    if (index < 0) return;
    const [badge] = list.splice(index, 1);
    if (edge === "front") {
        badge.after = 0;
        list.unshift(badge);
    } else {
        badge.after = 1e6;
        list.push(badge);
    }
    writeBadges(list);
}

export function toggleHidden(id: string) {
    writeBadges(readBadges().map(b => (b.id === id ? { ...b, hidden: b.hidden ? undefined : true } : b)));
}

/* utilities */
export function normalizeLink(raw: string): string | undefined {
    const value = raw.trim();
    if (!value) return undefined;
    const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
    try {
        const url = new URL(withScheme);
        return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : undefined;
    } catch {
        return undefined;
    }
}

export function openLink(url: string) {
    try {
        const native = (window as any).VencordNative?.native;
        if (native?.openExternal) {
            native.openExternal(url);
            return;
        }
    } catch { }
    window.open(url, "_blank", "noopener,noreferrer");
}

function readAsDataUrl(file: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

export async function fileToDataUrl(file: File, size = 128): Promise<string> {
    if (file.type === "image/svg+xml" && file.size <= 256 * 1024) return readAsDataUrl(file);
    if (file.type === "image/gif" && file.size <= 400 * 1024) return readAsDataUrl(file);

    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return canvas.toDataURL("image/png");
}
