// The only file you edit for a new release. `npm run stamp -- path\to\GONEXT_LEAF_1.0.0-TA_SETUP.exe` fills in the SHA-256 for you.
window.SITE = {
  name: 'GONEXT_LEAF',
  version: 'V1.0.0-TA',
  // Where the installer file lives. A GitHub release asset works well (the Pages site itself should not hold the big file):
  // https://github.com/<you>/<repo>/releases/download/v1.0.0-TA/GONEXT_LEAF_1.0.0-TA_SETUP.exe
  downloadUrl: 'https://github.com/sickeningache/GONEXT_LEAF/releases/download/V1.0.0-TA/GONEXT_LEAF_1.0.0-TA_SETUP.exe',                 // empty = the button shows COMING_SOON
  fileName: 'GONEXT_LEAF_1.0.0-TA_SETUP.exe',
  size: '347 MB',                      // installed size on disk (the size of dist\win-unpacked), shown on the page
  sha256: '0AF0EE373CEE1C9DB5087CD9CEE3461C04736DD7322A0DF281E5AAB669D192F2',                      // filled in by the stamp script
  discordUrl: 'https://discord.gg/XQgFRWExYW',                  // Discord invite link (https://discord.gg/...). Empty = the Join buttons and the FEEDBACK section are hidden
  contact: '',                     // e.g. a Discord invite or an email address; empty = hidden
  screenshots: [],                 // e.g. [{ src: 'assets/overlay.png', caption: 'OVERLAY' }]
};
