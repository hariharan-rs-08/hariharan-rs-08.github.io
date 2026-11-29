export const platforms = ['iPhone', 'iPad', 'Mac Catalyst', 'macOS'];

/**
 * Core iOS stack — rendered as app icons. Swift uses the real icon image; the rest use a glyph from `icon`.
 * `usage` and `projects` describe where each framework is used in the apps under Selected work.
 */
export const coreStack = [
  {
    name: 'Swift',
    image: 'swift',
    colors: ['#ff8a3d', '#f0542d'],
    usage:
      'The language behind the apps and SUICore. Networking uses async/await, and ZhareHub keeps its data writes on an actor so saves stay ordered and off the main thread.',
    projects: ['ZhareHub', 'SUICore', 'Zoho FaciMap', 'ZorroWare', 'Visitor Management'],
  },
  {
    name: 'SwiftUI',
    icon: 'swiftui',
    colors: ['#4aa8ff', '#2a6df4'],
    usage:
      'ZhareHub, ZorroWare and Visitor Management are built in SwiftUI, including the ZhareHub Mac app. SUICore packages shared SwiftUI pieces such as toasts, menus, and tabs. In FaciMap, the newer permit, expense and approval modules are SwiftUI.',
    projects: ['ZhareHub', 'SUICore', 'Zoho FaciMap', 'ZorroWare', 'Visitor Management'],
  },
  {
    name: 'UIKit',
    icon: 'uikit',
    colors: ['#9a86ff', '#5a4be0'],
    usage:
      'FaciMap’s earlier modules are UIKit view controllers. In the SwiftUI apps I wrap UIKit where it fits better: the signature pad and front-camera QR scanner in Visitor Management, and the camera and PDF viewer in ZorroWare.',
    projects: ['Zoho FaciMap', 'Visitor Management', 'ZorroWare'],
  },
  {
    name: 'SwiftData',
    icon: 'swiftdata',
    colors: ['#3fd09a', '#1f9d6e'],
    usage:
      'ZhareHub stores builds, organizations and members as @Model types, written through a single @ModelActor. ZorroWare keeps key requests on device and lists them with @Query.',
    projects: ['ZhareHub', 'ZorroWare'],
  },
  {
    name: 'Core Data',
    icon: 'coredata',
    colors: ['#ffb347', '#ee7f1a'],
    usage:
      'FaciMap stores interview, approval and permit records locally with NSPersistentContainer, and each module reads them through its own fetch requests.',
    projects: ['Zoho FaciMap'],
  },
];

/** Architecture & engineering — rendered as a Settings-style grouped list. */
export const engineering = [
  { name: 'MVVM', note: 'Presentation architecture' },
  { name: 'Coordinator', note: 'Navigation flow' },
  { name: 'SOLID', note: 'Design principles' },
  { name: 'Design Patterns', note: 'Reusable solutions' },
  { name: 'REST APIs', note: 'Client–server contracts' },
  { name: 'PostgreSQL', note: 'ZhareHub Core data' },
  { name: 'Networking', note: 'Reliable requests' },
];

/** Currently exploring beyond iOS. */
export const exploring = ['Java', 'Spring Boot', 'Kotlin Multiplatform', 'OpenAPI', 'Database Design'];
