# Pixel Gemini-chan Theme

An animated 64×64 pixel-art **Gemini-chan** dark UI theme plugin for [Google Antigravity](https://antigravity.google/).

The theme pairs a deep indigo/lavender color palette with an animated pixel-art Gemini-chan wallpaper that automatically switches between **Walk** (while the agent is working) and **Idle** (when stopped) via plugin hooks.

<img width="1101" height="1028" alt="image" src="https://github.com/user-attachments/assets/db0d818f-2668-4253-a5b1-7dfbee48889f" />


## Contents

```text
pixel-gemini-chan/
├── plugin.json                   # Antigravity plugin manifest
├── hooks.json                    # PreInvocation / Stop hooks for Walk & Idle states
├── set-state.mjs                 # Swaps active wallpaper between idle and walk SVGs
├── themes/
│   └── pixel-gemini-chan.json    # Dark theme palette, syntax colors, and wallpapers
└── assets/
    ├── gemini-chan.svg           # Active wallpaper (updated by set-state.mjs)
    ├── gemini-chan-idle.svg      # Idle animation sprite wallpaper
    └── gemini-chan-walk.svg      # Walk animation sprite wallpaper
```

## Installation

1. Clone or copy this repository into your Antigravity plugins directory:
   ```bash
   git clone https://github.com/WillYKY920/pixel-gemini-chan.git ~/.gemini/config/plugins/pixel-ai-chan
   ```
   *(If you install into a different folder name, update the script paths in `hooks.json` to match.)*
2. Enable the plugin in Antigravity if it is not enabled automatically.
3. Apply the **Pixel Gemini-chan** theme from **Settings > Appearance > Preset** (or click **Apply** on the theme card inside the plugin view).

## Credits & Attribution

- **Pixel-art Gemini-chan sprites:** [yiqiangchen2026/pixel-ai-chan](https://github.com/yiqiangchen2026/pixel-ai-chan) (`64×64` `side_chibi_64 / side2` sprite sheets), licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Original character design (Gemini-chan):** [ZipZipPipe (胖次狐)](https://space.bilibili.com/4168597), referenced via [lmy414/ai-chan-sheets](https://github.com/lmy414/ai-chan-sheets) (CC BY-NC-SA 4.0).
- **Pixel sprite generation & extraction workflow:** [cayden970207/nb3-pixel-character-craft](https://github.com/cayden970207/nb3-pixel-character-craft).

## License

The pixel-art assets in `assets/` are adapted from [pixel-ai-chan](https://github.com/yiqiangchen2026/pixel-ai-chan) and remain licensed under the **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/))**:

- **Attribution:** Credit the original creators and upstream repositories above, and indicate if changes were made.
- **NonCommercial:** Not for commercial use.
- **ShareAlike:** Derivative pixel-art works must be shared under the same CC BY-NC-SA 4.0 license.
