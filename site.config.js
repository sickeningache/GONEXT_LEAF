// The only file you edit for a new release. `npm run stamp -- path\to\GONEXT_LEAF_1.0.0-TA_SETUP.exe` fills in the SHA-256 for you.
window.SITE = {
  name: 'GONEXT_LEAF',
  version: 'V1.0.0-TA',
  // Where the installer file lives. A GitHub release asset works well (the Pages site itself should not hold the big file):
  // https://github.com/<you>/<repo>/releases/download/v1.0.0-TA/GONEXT_LEAF_1.0.0-TA_SETUP.exe
  downloadUrl: 'https://github.com/sickeningache/GONEXT_LEAF/releases/download/V1.0.0-TA/GONEXT_LEAF_1.0.0-TA_SETUP.exe',                 // empty = the button shows COMING_SOON
  fileName: 'GONEXT_LEAF_1.0.0-TA_SETUP.exe',
  size: '436 MB',                      // installed size on disk (the size of dist\win-unpacked), shown on the page
  sha256: '8392FC898206E2CB641E2445C4770C4998DE1BF39E9B098F5DFE6E4998358029',                      // filled in by the stamp script
  discordUrl: 'https://discord.gg/XQgFRWExYW',                  // Discord invite link (https://discord.gg/...). Empty = the Join buttons and the FEEDBACK section are hidden
  contact: '',                     // e.g. a Discord invite or an email address; empty = hidden
  screenshots: [],                 // e.g. [{ src: 'assets/overlay.png', caption: 'OVERLAY' }]
};
