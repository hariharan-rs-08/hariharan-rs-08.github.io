export const resume = {
  name: 'Hariharan R S',
  role: 'iOS Developer',
  contact: [
    { label: 'Email', value: 'hariharan.rs@icloud.com', href: 'mailto:hariharan.rs@icloud.com' },
    { label: 'Phone', value: '+91 9080490700', href: 'tel:+919080490700' },
    { label: 'Location', value: 'Madurai, Tamil Nadu, India' },
    { label: 'Portfolio', value: 'hariharan-rs-08.github.io', href: 'https://hariharan-rs-08.github.io' },
    { label: 'LinkedIn', value: 'linkedin.com/in/hari-haran-rs', href: 'https://www.linkedin.com/in/hari-haran-rs/' },
    { label: 'GitHub', value: 'github.com/hariharan-rs-08', href: 'https://github.com/hariharan-rs-08' },
  ],
  summary:
    'iOS developer with 3+ years of experience building native applications for iOS, iPadOS, and macOS. Focused on Swift, SwiftUI, UIKit, SwiftData, and Core Data, with MVVM architecture, REST API integration, and maintainable app structure.',
  skills: [
    {
      label: 'Languages and frameworks',
      value: 'Swift, SwiftUI, UIKit, SwiftData, Core Data',
    },
    {
      label: 'Architecture',
      value: 'MVVM, Coordinator, SOLID, design patterns, async/await',
    },
    {
      label: 'Platforms',
      value: 'iOS, iPadOS, macOS, Mac Catalyst',
    },
    {
      label: 'Engineering',
      value: 'REST APIs, networking, OAuth, property lists, provisioning profiles',
    },
    {
      label: 'Database',
      value: 'PostgreSQL',
    },
    {
      label: 'Exploring',
      value: 'Java, Spring Boot, Kotlin Multiplatform, OpenAPI, database design',
    },
  ],
  experience: {
    title: 'iOS Developer',
    org: 'Zoho Corporation Pvt. Ltd.',
    location: 'Madurai, Tamil Nadu, India',
    dates: '2023 - Present',
    highlights: [
      'Built four native apps: ZhareHub, Zoho FaciMap, ZorroWare, and Visitor Management.',
      'Shipped features with Swift, SwiftUI, UIKit, SwiftData, and Core Data on iOS, iPadOS, and macOS.',
      'Integrated REST APIs, Zoho sign-in, provisioning profiles, and installation manifests.',
      'Built the ZhareHub Java service for organizations, teams, invitations, and build sharing, with PostgreSQL and object storage.',
      'Built SUICore, a shared Swift package of SwiftUI helpers for toasts, menus, Keychain storage, and file utilities.',
    ],
  },
  education: [
    {
      degree: 'B.Tech Information Technology',
      school: 'Kings Engineering College',
      place: 'Sriperumbudur - Irungattukottai',
      dates: '2022 - 2023',
    },
    {
      degree: 'B.Tech Information Technology',
      school: 'K.L.N College of Information Technology',
      place: 'Pottapalayam - Sivaganga',
      dates: '2019 - 2022',
    },
  ],
  projects: [
    {
      title: 'ZhareHub',
      context: 'In-house app distribution platform',
      stack: 'Swift, SwiftUI, SwiftData, iOS, iPadOS, macOS',
      highlights: [
        'Designed the workflow for uploading, managing, and distributing iOS builds.',
        'Inspected IPA packages, provisioning profiles, and Info.plist metadata, and generated installation manifests.',
        'Shipped direct installation, QR codes, and shareable installation links.',
      ],
    },
    {
      title: 'ZhareHub Core',
      context: 'Java service for the app distribution platform',
      stack: 'Java, REST, PostgreSQL, object storage',
      highlights: [
        'Built REST APIs for organizations, teams, members, invitations, and build sharing.',
        'Stored app artifacts in object storage for the Apple clients.',
        'Kept each organization’s data in its own PostgreSQL space.',
      ],
    },
    {
      title: 'SUICore',
      context: 'Shared SwiftUI helper package for iOS and macOS',
      stack: 'Swift, SwiftUI, Swift Package Manager',
      highlights: [
        'Built a queued toast presenter, a dropdown menu, and pagination tabs for reuse across SwiftUI screens.',
        'Added Keychain storage, logging, file helpers, and network reachability in one module with no third-party dependencies.',
      ],
    },
    {
      title: 'Zoho FaciMap',
      context: 'In-house facilities operations app',
      stack: 'Swift, SwiftUI, UIKit, Core Data, iOS',
      highlights: [
        'Built workplace modules for maintenance, security, permits, interviews, expenses, and approvals.',
        'Combined SwiftUI and UIKit in one app, with Zoho sign-in and module data from Zoho Creator.',
      ],
    },
    {
      title: 'ZorroWare',
      context: 'In-house data-center key management app',
      stack: 'Swift, SwiftUI, SwiftData, iOS',
      highlights: [
        'Shipped a key register for requesting, approving, collecting, and returning data-center keys.',
        'Added role-based dashboards and on-device SwiftData records for the signed-in person.',
      ],
    },
    {
      title: 'Visitor Management',
      context: 'In-house iPad visitor check-in app',
      stack: 'Swift, SwiftUI, iPadOS',
      highlights: [
        'Built self check-in and QR scan for pre-registered visitors on iPad.',
        'Saved photo, signature, and devices carried in with the visit through Zoho Creator.',
      ],
    },
  ],
};
