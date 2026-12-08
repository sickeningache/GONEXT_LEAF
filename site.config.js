// The only file you edit for a new release.
window.SITE = {
  name: 'GONEXT_LEAF',
  version: 'V1.0.3',
  // Where the installer file lives. A GitHub release asset works well (the Pages site itself should not hold the big file):
  // https://github.com/<you>/<repo>/releases/download/v1.0.0/GONEXT_LEAF_1.0.0_SETUP.exe
  downloadUrl: 'https://github.com/sickeningache/GONEXT_LEAF/releases/download/V1.0.3/GONEXT_LEAF_1.0.3_SETUP.exe',                 // empty = the button shows COMING_SOON
  fileName: 'GONEXT_LEAF_1.0.3_SETUP.exe',
  size: '346 MB',                      // installed size: Properties > Size of the installed GONEXT_LEAF folder
  discordUrl: 'https://discord.gg/aTckDZ8dXm',                  // Discord invite link (https://discord.gg/...). Empty = the Join buttons and the FEEDBACK section are hidden
  contact: '',                     // e.g. a Discord invite or an email address; empty = hidden
  screenshots: [],                 // e.g. [{ src: 'assets/overlay.png', caption: 'OVERLAY' }]
};
