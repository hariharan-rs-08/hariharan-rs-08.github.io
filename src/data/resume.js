export const resume = {
  name: 'Hariharan R S',
  role: 'iOS Developer',
  contact: [
    { label: 'Email', value: 'hariharan.rs@icloud.com', href: 'mailto:hariharan.rs@icloud.com' },
    { label: 'Location', value: 'India' },
    { label: 'GitHub', value: 'github.com/hariharan-rs-08', href: 'https://github.com/hariharan-rs-08' },
    { label: 'Portfolio', value: 'hariharan-rs-08.github.io', href: 'https://hariharan-rs-08.github.io' },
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
      label: 'Exploring',
      value: 'Java, Spring Boot, Kotlin Multiplatform, OpenAPI, database design',
    },
  ],
  experience: {
    title: 'iOS Developer',
    context: 'In-house Apple platform products, India',
    highlights: [
      'Built four native apps: ZhareHub, Zoho FaciMap, ZorroWare, and Visitor Management.',
      'Shipped features with Swift, SwiftUI, UIKit, SwiftData, and Core Data on iOS, iPadOS, and macOS.',
      'Integrated REST APIs, Zoho sign-in, provisioning profiles, and installation manifests.',
    ],
  },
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
