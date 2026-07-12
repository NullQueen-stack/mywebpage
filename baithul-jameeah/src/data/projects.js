export const projects = [
  {
    id: 1,
    title: 'Al Noor Commercial Tower',
    category: 'Engineering',
    location: 'Kuwait City',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description:
      'Full structural design and construction supervision for a 14-storey mixed-use commercial tower.',
  },
  {
    id: 2,
    title: 'Farwaniyah Industrial Substation',
    category: 'Electrical',
    location: 'Al Farwaniyah',
    image:
      'https://images.unsplash.com/photo-1581093458791-9d2b11f4b1b3?auto=format&fit=crop&w=1200&q=80',
    description:
      'Design and installation of a medium-voltage distribution substation for an industrial park.',
  },
  {
    id: 3,
    title: 'Coastal Logistics HQ Network',
    category: 'IT Services',
    location: 'Ahmadi',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    description:
      'Structured cabling, CCTV, and access control rollout across a 6,000 sqm logistics headquarters.',
  },
  {
    id: 4,
    title: 'Hospital Standby Power Upgrade',
    category: 'Generator Maintenance',
    location: 'Hawally',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    description:
      'Installation and commissioning of dual 1250kVA standby generators with automatic transfer switching.',
  },
  {
    id: 5,
    title: 'Marina Residences Fit-Out',
    category: 'Engineering',
    location: 'Salmiya',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    description:
      'Civil and MEP coordination for the interior fit-out of a 220-unit residential development.',
  },
  {
    id: 6,
    title: 'Retail Park Lighting Retrofit',
    category: 'Electrical',
    location: 'Jahra',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Energy-efficient LED lighting retrofit across a 40-unit retail park, cutting energy use by 38%.',
  },
]

export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
]
