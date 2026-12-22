# myCustomBadges

A local-only [Vencord](https://vencord.dev/) user plugin that lets you add, customize, reorder, hide, and preview your own badges on your Discord profile and inside the **Badge Directory**.

> **Client-side only:** All badges are **only visible to you** on your own client. Other Discord users cannot see them.

## Features

- **Local custom badges:** Add badges with a custom name, icon (URL, GIF, or local image import), optional clickable link, and rarity pill (`Rare`, `Epic`, `Mythic`).
- **Profile integration:** Merge custom badges alongside Discord's native profile badges and control their relative order.
- **Badge Directory preview:** Browse and inspect your local badges directly inside the Badge Directory modal.
- **Management panel:** Edit, reorder (drag & drop or buttons), hide/unhide, or delete badges from a dedicated modal.

## Installation (Vencord UserPlugin)

If you haven't installed Vencord yet, follow the official guide: [Vencord Installing Guide](https://docs.vencord.dev/installing/).

To add **CustomBadges** as a custom user plugin:

1. Clone or download the Vencord source code and set up your local build environment according to the Vencord docs.
2. Create a `userplugins` directory at the root of Vencord (if it does not already exist).
3. Place this plugin folder inside `src/userplugins/myCustomBadges/` (containing `index.tsx`, `settings.tsx`, `types/`, and `modules/`).
4. Rebuild Vencord (`pnpm build` or your package manager's build script).
5. Discord restarts automatically (or reload manually with `Ctrl+R` / `Cmd+R`).
6. Open **Settings → Vencord → Plugins**, search for **CustomBadges**, enable it, and click **Manage my badges**.

## Usage

- Open **Manage my badges** from the plugin settings or the footer button inside **Badge Directory**.
- Add a badge or edit the default local entry, set its icon and rarity, and optionally attach a link.
- Drag tiles or use the context menu to move badges to the front/back or toggle visibility.

## Notes

- Because everything is stored locally in plugin settings, clearing your Vencord data or switching clients will reset your custom list unless you back it up.
- Badges are visible ONLY to you. Badges are NOT added to your official account. 
