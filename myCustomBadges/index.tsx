/*
 * myCustomBadges - Local Badges - UserPlugin Vencord
 * Add your own custom badges to your Discord profile (local only), managed from a panel.
 */

import { addProfileBadge, removeProfileBadge } from "@api/Badges";
import definePlugin from "@utils/types";

import { BadgeEnd, BadgeStart } from "./modules/badges";
import { injectStyle, removeStyle } from "./modules/constants";
import { startDomIntegration, stopDomIntegration } from "./modules/dom";
import { settings } from "./settings";

export default definePlugin({
    name: "CustomBadges",
    description: "Add your own custom badges to your profile (local only), managed from a panel.",
    authors: [{ name: "5pxcy", id: 882726168736976896n }],
    settings,

    start() {
        injectStyle();
        addProfileBadge(BadgeStart);
        addProfileBadge(BadgeEnd);
        startDomIntegration();
    },

    stop() {
        stopDomIntegration();
        removeProfileBadge(BadgeStart);
        removeProfileBadge(BadgeEnd);
        removeStyle();
    }
});
