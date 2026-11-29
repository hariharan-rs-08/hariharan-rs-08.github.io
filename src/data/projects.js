import zhareHubLogo from '../assets/zharehub-logo.png';
import facimapLogo from '../assets/facimap-logo.png';
import zorroWareLogo from '../assets/zorroware-logo.png';
import visitorLogo from '../assets/visitor-logo.png';

export const projects = [
  {
    id: 'zharehub',
    featured: true,
    index: '01 / PLATFORM',
    logo: zhareHubLogo,
    title: 'ZhareHub',
    tags: ['SwiftUI', 'SwiftData'],
    platforms: ['iOS', 'iPadOS', 'macOS'],
    summary:
      'An in-house app distribution platform to upload, manage and share iOS builds through direct installation, QR codes and shareable links.',
    // App Store-style product page
    subtitle: 'App distribution platform',
    category: 'Developer Tools',
    status: 'In-house',
    statusNote: 'Built for teams',
    // Screenshots shown in the product-page Preview (dummy-data recreations, see ZhareHubShots)
    shots: [
      { id: 'library', label: 'ZhareHub library of builds with an install QR code and app information' },
      { id: 'settings', label: 'ZhareHub settings with appearance and home style options' },
      { id: 'upload', label: 'ZhareHub upload build flow showing app and provisioning information' },
    ],
    highlights: [
      { title: 'Upload builds', text: 'Upload and manage application builds in one place.' },
      { title: 'Direct installation', text: 'Install a build straight onto a device.' },
      { title: 'QR codes', text: 'Scan a code to open and install a build.' },
      { title: 'Shareable links', text: 'Send an installation link to anyone on the team.' },
    ],
    description:
      'ZhareHub is an in-house application distribution platform inspired by TestFlight and Diawi. It helps teams upload, manage and distribute application builds with direct installation, QR codes and shareable installation links.',
    stack: [
      'Swift',
      'SwiftUI',
      'SwiftData',
      'Zoho OAuth',
      'Zoho Catalyst',
      'Property Lists',
      'Mobile Provisioning',
      'iOS',
      'iPadOS',
      'Mac Catalyst',
    ],
    note: 'Engineering focus: IPA package inspection, provisioning-profile and Info.plist parsing, installation manifest generation, upload workflows and modular app architecture.',
  },
  {
    id: 'facimap',
    featured: false,
    index: '02 / FACILITIES',
    logo: facimapLogo,
    title: 'Zoho FaciMap',
    tags: ['SwiftUI', 'UIKit'],
    platforms: ['iOS'],
    summary:
      'An in-house iOS app for workplace operations, with modules for maintenance, security, permits, interviews, expenses and approvals.',
    subtitle: 'Facilities operations',
    category: 'Business',
    status: 'In-house',
    statusNote: 'iOS app',
    highlights: [
      { title: 'Workplace modules', text: 'Maintenance, security, permits, cab, interviews, expenses and approvals.' },
      { title: 'Module home', text: 'The home screen shows only the modules available to the signed-in person.' },
      { title: 'Zoho services', text: 'Sign-in with Zoho accounts, with module data through Zoho Creator.' },
    ],
    shots: [
      { id: 'home', label: 'FaciMap home with workplace modules such as maintenance, security and approvals' },
      { id: 'settings', label: 'FaciMap settings with appearance, about and sign out' },
      { id: 'interview', label: 'FaciMap interview list of sample requests' },
      { id: 'welcome', label: 'FaciMap welcome screen with vendor and admin sign-in' },
    ],
    description:
      'Zoho FaciMap is an in-house iOS app for facilities and workplace operations. Each module has its own dashboard, lists and detail flow, covering maintenance complaints, security, permissions, work permits, cab requests, interviews, expenses and approvals.',
    stack: ['Swift', 'SwiftUI', 'UIKit', 'Zoho SSO', 'Zoho Creator', 'Alamofire', 'iOS'],
    note: 'UIKit and SwiftUI sit in the same app. Newer modules such as permits, expenses and approvals are SwiftUI, while earlier modules remain UIKit.',
  },
  {
    id: 'zorroware',
    featured: false,
    index: '03 / OPERATIONS',
    logo: zorroWareLogo,
    title: 'ZorroWare',
    tags: ['SwiftUI', 'SwiftData'],
    platforms: ['iOS'],
    summary:
      'An in-house iOS app for requesting, approving and tracking data-center keys, with a role-based register and dashboard.',
    subtitle: 'Data-center key management',
    category: 'Business',
    status: 'In-house',
    statusNote: 'iOS app',
    highlights: [
      { title: 'Key register', text: 'Request a key, then follow it from approval through collection and return.' },
      { title: 'Role-based views', text: 'Engineers, approvers, security and admins see the work that matches their role.' },
      { title: 'On-device records', text: 'Request data is stored with SwiftData and refreshed from the service.' },
    ],
    description:
      'ZorroWare is an in-house iOS app centered on data-center key management. People request keys, filter the register by status and location, and follow a request from approval to collection and return. The dashboard changes with the signed-in role.',
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'Zoho SSO', 'Zoho Creator', 'iOS'],
    note: 'The home screen lists the modules available to the signed-in person. DC Key Management includes a key register, search and a role-based dashboard.',
  },
  {
    id: 'visitor',
    featured: false,
    index: '04 / VISITORS',
    logo: visitorLogo,
    title: 'Visitor Management',
    tags: ['SwiftUI', 'iPad'],
    platforms: ['iPadOS'],
    summary:
      'An iPad app for front-desk visitor check-in, with self check-in and a QR scan for pre-registered visitors.',
    subtitle: 'Visitor check-in',
    category: 'Business',
    status: 'In-house',
    statusNote: 'iPad app',
    highlights: [
      { title: 'Self check-in', text: 'Visitors enter their details, purpose, and the person they are meeting.' },
      { title: 'QR check-in', text: 'Scan a pre-registration code to open that visitor and check them in.' },
      { title: 'Visit record', text: 'Photo, signature, and devices carried in are saved with the visit.' },
    ],
    shots: [
      { id: 'welcome', label: 'Visitor Management welcome screen with admin and customer login' },
      { id: 'home', label: 'Visitor Management home with self check-in and QR scan' },
      { id: 'checkin', label: 'Visitor self check-in form with photo, signature, and visit details' },
      { id: 'settings', label: 'Visitor Management settings and about screen' },
    ],
    description:
      'Visitor Management is an in-house iPad app for reception. Visitors can check themselves in, or a pre-registered visit can be opened by scanning a QR code. The check-in records a photo, a signature, and any devices brought in, and the visit is stored through Zoho Creator.',
    stack: ['Swift', 'SwiftUI', 'Zoho SSO', 'Zoho Creator', 'iPadOS'],
    note: 'The home screen offers self check-in and QR scan. A consent screen is shown before either flow, and the desk can be set to a location.',
  },
];
