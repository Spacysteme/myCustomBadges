import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";
import { React } from "@webpack/common";

import { T } from "./modules/constants";
import { openBadgePanel } from "./modules/panel";

export const settings = definePluginSettings({
    manage: {
        type: OptionType.COMPONENT,
        component: () => (
            <button type="button" className="vc-gcb-btn vc-gcb-btn-primary" onClick={() => openBadgePanel()}>
                {T.manage}
            </button>
        )
    },
    badgesData: { type: OptionType.CUSTOM, default: "[]" as string }
});
