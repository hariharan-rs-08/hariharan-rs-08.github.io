/**
 * Dummy content for the ZhareHub product-page screenshots.
 * Everything here is made up — no real people, companies, apps or identifiers.
 */

export const demoUser = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Admin • Acme Studio',
};

export const demoApps = [
  {
    name: 'Orbit Notes',
    version: 'Version 2.4.0 (240)',
    created: '20 Nov 2026',
    size: '5.4 MB',
    platform: 'ios',
    colors: ['#7c5cff', '#4cc3ff'],
    notes: "What's New – Orbit Notes\n- Faster sync and a refreshed editor.",
  },
  {
    name: 'Pixel Pal',
    version: 'Version 1.3.1 (31)',
    created: '20 Nov 2026',
    size: '29.6 MB',
    platform: 'ios',
    colors: ['#ff6a88', '#ffb36b'],
    notes: 'Sort menu on iPhone and iPad.\n- Sort choices now come first.',
  },
  {
    name: 'Daily Habits',
    version: 'Version 6.4.8 (648)',
    created: '20 Nov 2026',
    size: '28.2 MB',
    platform: 'ios',
    colors: ['#31c48d', '#3b82f6'],
    notes: null,
  },
  {
    name: 'Focus Timer',
    version: 'Version 1.5.0 (150)',
    created: '18 Nov 2026',
    size: '18 MB',
    platform: 'android',
    colors: ['#4f6bed', '#6a8cff'],
    notes: null,
  },
];

export const demoInfo = [
  ['Bundle Name', 'OrbitNotes'],
  ['Bundle Identifier', 'com.example.orbitnotes'],
  ['Version', '2.4.0'],
  ['Version Code', '240'],
  ['Supported Platform', 'iOS 17 or later'],
  ['Device Family', 'iPhone, iPad'],
];

export const demoUpload = {
  app: demoApps[1],
  project: 'Acme Studio',
  steps: [
    { title: 'Select Application', text: 'Choose a build', state: 'done' },
    { title: 'Information', text: 'Confirm details', state: 'current' },
    { title: 'Review', text: 'Add release notes', state: 'todo' },
    { title: 'Upload', text: 'Upload to ZhareHub', state: 'todo' },
  ],
  bundleRows: [
    ['Bundle name', 'PixelPal'],
    ['Bundle identifiers', 'com.example.pixelpal'],
    ['Bundle version (short)', '1.3.1'],
    ['Bundle version', '31'],
    ['Minimum OS version', '17.0'],
    ['Device compatibility', 'iPhone, iPad'],
    ['Supported platform', 'iOS, iPadOS'],
  ],
  profileRows: [
    ['Name', 'Acme Ad Hoc'],
    ['Team identifier', 'ABCDE12345'],
  ],
};
