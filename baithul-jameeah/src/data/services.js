// Central data source for all four core service lines.
// `icon` is a key resolved to an inline SVG component in components/icons.jsx

export const services = [
  {
    id: 'engineering',
    icon: 'engineering',
    title: 'Engineering',
    shortDescription:
      'Structural, civil, and mechanical engineering solutions delivered from concept design through to site handover.',
    fullDescription:
      'Our engineering division plans, designs, and supervises construction and infrastructure projects of every scale. From feasibility studies and structural drawings to on-site quality supervision, our licensed engineers ensure every build meets code, budget, and timeline.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Structural & civil design',
      'Site supervision & QA/QC',
      'Feasibility & cost studies',
      'Project management',
    ],
  },
  {
    id: 'electrical',
    icon: 'electrical',
    title: 'Electrical Activities',
    shortDescription:
      'End-to-end electrical installation, panel works, and maintenance for commercial, industrial, and residential sites.',
    fullDescription:
      'We handle full-scope electrical works, including low and medium voltage installation, distribution panels, lighting design, and preventive maintenance programs — executed by certified technicians in line with international safety standards.',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
    features: [
      'LV/MV installation',
      'Panel building & wiring',
      'Lighting design',
      'Preventive maintenance',
    ],
  },
  {
    id: 'it-services',
    icon: 'it',
    title: 'IT Services',
    shortDescription:
      'Network infrastructure, structured cabling, surveillance, and IT support that keep your operations connected.',
    fullDescription:
      'From structured cabling and networking to CCTV, access control, and managed IT support, our technology team designs resilient systems that keep facilities secure, connected, and running smoothly around the clock.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Structured cabling',
      'CCTV & access control',
      'Network infrastructure',
      'Managed IT support',
    ],
  },
  {
    id: 'generator-maintenance',
    icon: 'generator',
    title: 'Generator Maintenance',
    shortDescription:
      'Scheduled servicing, emergency repair, and load testing to keep backup power reliable when it matters most.',
    fullDescription:
      'We provide full lifecycle generator support — installation, scheduled servicing, load bank testing, and 24/7 emergency callouts — so your standby power is always ready when the grid isn\u2019t.',
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Scheduled servicing',
      'Load bank testing',
      '24/7 emergency callout',
      'Installation & commissioning',
    ],
  },
]

export const getServiceById = (id) => services.find((s) => s.id === id)
