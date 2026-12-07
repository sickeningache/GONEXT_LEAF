// The only file you edit for a new release.
window.SITE = {
  name: 'GONEXT_LEAF',
  version: 'V1.0.0',
  // Where the installer file lives. A GitHub release asset works well (the Pages site itself should not hold the big file):
  // https://github.com/<you>/<repo>/releases/download/v1.0.0/GONEXT_LEAF_1.0.0_SETUP.exe
  downloadUrl: 'https://github.com/sickeningache/GONEXT_LEAF/releases/download/V1.0.0/GONEXT_LEAF_1.0.0_SETUP.exe',                 // empty = the button shows COMING_SOON
  fileName: 'GONEXT_LEAF_1.0.0_SETUP.exe',
  size: '347 MB',                      // installed size on disk (the size of dist\win-unpacked), shown on the page
  discordUrl: 'https://discord.gg/ewGuqyFydj',                  // Discord invite link (https://discord.gg/...). Empty = the Join buttons and the FEEDBACK section are hidden
  contact: '',                     // e.g. a Discord invite or an email address; empty = hidden
  screenshots: [],                 // e.g. [{ src: 'assets/overlay.png', caption: 'OVERLAY' }]
};
