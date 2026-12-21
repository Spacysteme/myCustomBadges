import { BadgePosition, BadgeUserArgs, ProfileBadge } from "@api/Badges";
import { UserStore } from "@webpack/common";

import { LocalBadge } from "../types";
import { openLink, readBadges } from "./storage";

/* I did my best... this is the best I could do xD */
let rowWindow = 6;

export function setRowWindow(value: number) {
    rowWindow = value;
}

function toProfileBadge(b: LocalBadge): ProfileBadge {
    const key = `vc-cb-${b.id}`;
    return {
        id: key,
        key,
        description: b.name,
        iconSrc: b.icon,
        onClick: b.link ? () => openLink(b.link!) : undefined,
        props: { style: { cursor: b.link ? "pointer" : undefined }, "data-vc-cb": b.id }
    } as ProfileBadge;
}

function splitByWindow() {
    const visible = readBadges().filter(b => !b.hidden);
    const ranked = visible
        .map((badge, index) => ({ badge, index }))
        .sort((x, y) => ((x.badge.after ?? 0) - (y.badge.after ?? 0)) || x.index - y.index);

    const inWindow = new Set<string>();
    ranked.forEach((item, rank) => {
        if ((item.badge.after ?? 0) + rank < rowWindow) inWindow.add(item.badge.id);
    });

    return {
        start: visible.filter(b => inWindow.has(b.id)),
        end: visible.filter(b => !inWindow.has(b.id))
    };
}

function getStartBadges({ userId }: BadgeUserArgs): ProfileBadge[] {
    try {
        if (userId !== UserStore.getCurrentUser()?.id) return [];
        return splitByWindow().start.map(toProfileBadge);
    } catch (err) {
        console.error("[CustomBadges] getBadges failed:", err);
        return [];
    }
}

function getEndBadges({ userId }: BadgeUserArgs): ProfileBadge[] {
    try {
        if (userId !== UserStore.getCurrentUser()?.id) return [];
        return splitByWindow().end.map(toProfileBadge);
    } catch (err) {
        console.error("[CustomBadges] getBadges failed:", err);
        return [];
    }
}

export const BadgeStart: ProfileBadge = {
    getBadges: getStartBadges,
    position: BadgePosition.START
};

export const BadgeEnd: ProfileBadge = {
    getBadges: getEndBadges,
    position: BadgePosition.END
};
