// Patch notes. Add the newest release at the TOP of the list. This is the only file you edit for a patch page entry.
// The app's update card links to patches.html#v<version>, so `version` must match the release (1.0.0, 1.1.0, ...).
window.PATCHES = [
  {
    version: '1.0.4',
    date: '2026-12-09',
    title: 'Discord and Christmas',
    notes: [
      'Added a Join the Discord button in Settings.',
      'Map detection now recognises the Christmas event loading screen.',
      'The installer no longer leaves a leftover folder behind in AppData.',
    ],
  },
  {
    version: '1.0.3',
    date: '2026-12-08',
    title: 'Shortcuts and credits',
    notes: [
      'The hide / show overlay shortcut can now be changed in Settings, next to the map search shortcut, in one Shortcuts panel.',
      'The overlay page now shows the correct hide shortcut instead of an old one.',
      'The built-in map callouts are now credited: made by Lethia, shared by Hens333, used with permission.',
      'Removed leftover Windows notification code. The app never shows anything outside its own window.',
    ],
  },
  {
    version: '1.0.2',
    date: '2026-12-07',
    title: 'Map search and update card',
    notes: [
      'The map search (Alt+Shift+S) now only opens while Dead by Daylight is open and in front.',
      'New updates now show up in the app within a few minutes of release, and right away when you open the app window.',
      'Fixed stray "null" text on the update card while an update downloads.',
      'Removed two unused map pictures (an extra Midwich picture and Treatment Theater), so the download is slightly smaller.',
      'Settings: click the map search shortcut to change it, then press the new keys. Clicking elsewhere or an invalid combination keeps the old one. The ACTIVE status and Reset to default are gone; a warning appears only if another app already uses the shortcut.',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-07',
    title: 'New callouts and map order',
    notes: [
      'Added the callout pictures for Hartshorne Mall and Trickster\'s Delusion.',
      'Maps are now listed alphabetically.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-07',
    title: 'Open beta',
    notes: [
      'First open beta: map detection, overlay, callout bundles and ReShade management.',
    ],
  },
];
