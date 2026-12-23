<div align="center">

<img src="assets/logo.webp" alt="myCustomBadges logo" width="230" />

# myCustomBadges

[![Vencord](https://img.shields.io/badge/Vencord-UserPlugin-FFB6D9?style=for-the-badge&logo=discord&logoColor=6B2C5F&labelColor=FFD6EC)](https://github.com/Vendicated/Vencord)
[![License: MIT](https://img.shields.io/badge/License-MIT-A9C9FF?style=for-the-badge&labelColor=D6E4FF)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-A7C7FF?style=flat&logo=typescript&logoColor=1B3A6B&labelColor=D6E8FF)](https://www.typescriptlang.org/)
![Third-Party](https://img.shields.io/badge/Third--Party-Not%20affiliated%20with%20Discord-E8E8E8?style=flat&labelColor=F5F5F5&color=D8D8D8)

**Your badges. Your profile. Your client.**

A local-only [Vencord](https://vencord.dev/) user plugin that lets you add, customize, reorder, hide, and preview your own badges on your Discord profile and inside the **Badge Directory**.

> **Client-side only:** Custom badges are visible only to you on your own client. Other Discord users cannot see them.

</div>

---

<img src="assets/features.svg" alt="Features" width="100%" />

- **Local custom badges:** Add badges with a custom name, icon (URL, GIF, or local image import), optional clickable link, and rarity pill (`Rare`, `Epic`, `Mythic`).
- **Profile integration:** Merge custom badges alongside Discord's native profile badges and control their relative order.
- **Badge Directory preview:** Browse and inspect your local badges directly inside the Badge Directory modal.
- **Management panel:** Edit, reorder (drag & drop or buttons), hide/unhide, or delete badges from a dedicated modal.

---

<img src="assets/installation.svg" alt="Installation" width="100%" />

If you haven't installed Vencord yet, follow the official [Vencord Installing Guide](https://docs.vencord.dev/installing/).

To add **myCustomBadges** as a custom user plugin, use the expandable manual guide below.

<img src="assets/manual-installation.svg" alt="Manual Installation" width="100%" />

<details>
<summary>Click to expand</summary>

### Before you start

Manual installation requires a Vencord source folder. You will need **Git**, **Node.js**, and **pnpm** installed and available in your terminal. Follow the [official Vencord source installation guide](https://docs.vencord.dev/installing/) if you have not set up Vencord from source yet.

> These steps are intended for users comfortable with using a terminal and building Vencord from source. Custom plugins are unofficial and are not supported by the Vencord team.

### 1. Download the Vencord source

Open a terminal in the folder where you want to keep the Vencord source, then run:

```bash
git clone https://github.com/Vendicated/Vencord
cd Vencord
```

### 2. Install the dependencies

Run this from the Vencord repository root:

```bash
pnpm install --frozen-lockfile
```

### 3. Create the `userplugins` folder

Inside your Vencord folder, open `src/` and create a folder named `userplugins` if it does not already exist.

The path should be:

```text
Vencord/
└── src/
    └── userplugins/
```

### 4. Add myCustomBadges

Copy the complete `myCustomBadges` plugin folder into `src/userplugins/`. Keep the files and folders in the same structure as the project:

```text
Vencord/
└── src/
    └── userplugins/
        └── myCustomBadges/
            ├── index.tsx
            ├── settings.tsx
            ├── types/
            └── modules/
```

Make sure `index.tsx` is directly inside `myCustomBadges` and that you have copied the contents of `types/` and `modules/` as well.

### 5. Build Vencord

Go back to the Vencord repository root (the folder containing `package.json`) and run:

```bash
pnpm build
```

Wait for the build to finish successfully before continuing.

### 6. Install or update your custom Vencord build

If this is your first custom Vencord build, run:

```bash
pnpm inject
```

The Vencord installer will open. Select the Discord installation you want to patch and complete the installer.

If you already use this source build of Vencord, rebuild it after adding the plugin and then fully restart Discord.

### 7. Enable myCustomBadges

After Discord has restarted:

1. Open **User Settings → Vencord → Plugins**.
2. Search for **CustomBadges**.
3. Enable the plugin.
4. Open **Manage my badges** to start creating and managing your badges.

### Troubleshooting

- **The plugin does not appear:** Check that the folder is exactly `src/userplugins/myCustomBadges/` and that `index.tsx` is directly inside it.
- **The build fails:** Check that the dependencies installed successfully, then review the terminal error before trying the build again.
- **You changed plugin files:** Run `pnpm build` again, then restart Discord.

For more details, see the official [Vencord custom plugins guide](https://docs.vencord.dev/installing/custom-plugins/) and [Vencord source installation guide](https://docs.vencord.dev/installing/).

</details>

---

<img src="assets/usage.svg" alt="Usage" width="100%" />

- Open **Manage my badges** from the plugin settings or the footer button inside **Badge Directory**.
- Add a badge or edit the default local entry, set its icon and rarity, and optionally attach a link.
- Drag tiles or use the context menu to move badges to the front/back or toggle visibility.

---

<img src="assets/badge-preview.svg" alt="Badge Preview" width="100%" />

<div align="center">
  <img src="assets/badge-profile-preview.png" alt="Custom badges displayed on a Discord profile" width="48%" />
  <img src="assets/badge-manager-preview.png" alt="myCustomBadges management panel" width="48%" />
</div>

---

<img src="assets/notes.svg" alt="Notes & Privacy" width="100%" />

- Everything is stored locally in plugin settings.
- Clearing your Vencord data or switching clients will reset your custom list unless you back it up.
- Badges are visible **ONLY to you**.
- Badges are **NOT** added to your official Discord account.
- This is a third-party plugin and is not affiliated with, endorsed by, or supported by Discord Inc.

---

<div align="center">

**Made for Vencord · MIT License**

</div>
