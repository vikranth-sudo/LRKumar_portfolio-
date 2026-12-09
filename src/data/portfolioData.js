export const profileData = {
  name: 'L R Kumar',
  title: 'Lead QA/QC Engineer',
  experienceYears: 18,
  tagline: 'Building Quality. Ensuring Excellence. Delivering Engineering Confidence.',
  photoUrl: '/images/profile.jpg',
  cvUrl: '/L_R_Kumar_CV.pdf',
  cvFileName: 'L_R_Kumar_Lead_QA_QC_Engineer_CV.pdf',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  address: '10-6/2-Rohith Resi, Vishalakshinagar, Visakhapatnam, Andhra Pradesh, India - 530043',
  phones: ['+91-9849322475', '+968-92523383'],
  whatsappNumber: '919849322475',
  whatsappDisplay: '+91-9849322475 / +968-92523383',
  email: 'LRKUMARCIVIL@yahoo.co.in',
  linkedin: 'https://www.linkedin.com/in/lrkumarcivil',
  linkedinDisplay: 'linkedin.com/in/lrkumarcivil',
  summary: [
    'Sr. QA/QC Engineer with over 18 years of professional experience in structural, architectural, and infrastructure engineering practices, specializing in quality supervision, monitoring, and field engineering.',
    'Expertise encompasses inspection, testing, and the implementation of quality control procedures across diverse construction projects — ensuring structural, civil, and architectural works comply strictly with project specifications, international codes, standards, and contract requirements.',
    'Skilled in managing Quality Assurance and Quality Control processes, ISO 9001:2015 Quality Management Systems, and leading multi-disciplinary site inspection teams across Oman, UAE, Saudi Arabia, and India.',
  ],
  highlights: [
    { label: 'Years Experience', value: 18, suffix: '+' },
    { label: 'Countries Served', value: 4, suffix: '' },
    { label: 'Major Clients', value: 6, suffix: '+' },
    { label: 'ISO Lead Auditor', value: 9001, suffix: ':2015', isStatic: true, display: 'ISO 9001:2015' },
  ],
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Telugu', level: 'Native' },
    { name: 'Hindi', level: 'Fluent' },
    { name: 'Arabic', level: 'Beginner' },
  ],
  softwareTools: ['M.S. Office', 'AutoCAD', 'MS Projects', 'Primavera P6.1'],
  drivingLicenses: [
    'Oman License',
    'PDO Defensive Driving Permit (Graded & Black Top)',
    'Saudi Arabian License',
    'Indian Four Wheel & Two Wheel',
  ],
};

export const experiences = [
  {
    id: 'sarooj-oman',
    company: 'Sarooj Construction Company',
    country: 'Oman',
    position: 'Lead QA/QC Engineer',
    period: 'January 2018 – Present',
    duration: '7+ Years',
    clients: ['Petroleum Development of Oman (PDO) UIB', 'Shell Development of Oman (SDO)', 'Petroleum Development of Oman (PDO)'],
    summary:
      'Leading site-wide QA/QC operations, team coordination, independent laboratory testing, and ISO 9001 QMS compliance across major Oil & Gas civil works and interior road rehabilitation contracts in Oman.',
    projects: [
      {
        name: 'North Interior Roads Rehabilitation Project',
        client: 'Petroleum Development of Oman (PDO) UIB',
        role: 'Lead QC Engineer',
        type: 'Construction of Asphalt Road',
        details:
          'Qarn Alam to Saih Rawl 41.00 km Asphalt Road including Box Culverts, and Fahud to Yibal 44.44 km Asphalt Road.',
      },
      {
        name: 'Civil Works for Blocks 42 and 55 & Block 10 (Water Evaporation Ponds for RMSs)',
        client: 'Shell Development of Oman (SDO)',
        role: 'Lead QA/QC Engineer',
        type: 'Oil & Gas — Well Pad Civil Works, Access Road & Rig Campsite Preparations',
        details:
          'Comprehensive civil QA/QC execution for Blocks 42, 55, and Block 10 including engineered Water Evaporation Ponds for RMSs.',
      },
      {
        name: 'Earthwork Contract – Qarn Alam',
        client: 'Petroleum Development of Oman (PDO)',
        role: 'Lead QA/QC Engineer Civil',
        type: 'Oil & Gas — Well Pad Civil Works, Access Road & Rig Campsite Preparations',
        details:
          'Quality supervision for earthworks, engineered backfilling, compaction verification, grading, and rig campsite civil preparations.',
      },
    ],
    responsibilities: [
      'Implement and maintain the QA/QC management system at site and chair weekly QA/QC meetings with subcontractors.',
      'Coordinate all site quality inspections through site QC inspectors and manage vendor quality approvals.',
      'Oversee independent laboratory testing, equipment calibration verification, and random witnessing of soil and concrete tests.',
      'Issue Non-Conformance Reports (NCRs), determine corrective/preventive actions, and control quality dossiers (Test Packs).',
      'Enforce HSE & STOP intervention programs by PDO & SDO, verifying work permits, risk assessments, and PPE compliance.',
    ],
  },
  {
    id: 'simplex-dubai',
    company: 'Simplex Infrastructures Ltd',
    country: 'Dubai, UAE',
    position: 'Sr. QA/QC Engineer',
    period: 'August 2016 – October 2017',
    duration: '1 Year 3 Months',
    clients: ['Dubai Electricity & Water Authority (DEWA)'],
    summary:
      'Spearheaded structural and civil quality assurance and control for a critical high-voltage electrical substation infrastructure project in Dubai.',
    projects: [
      {
        name: '132/11 kV Substation Project',
        client: 'Dubai Electricity & Water Agency (DEWA)',
        role: 'Sr. QA/QC Engineer',
        type: 'Substation Building',
        details:
          'End-to-end civil, structural concrete, and architectural quality control for 132/11 kV substation building facilities.',
      },
    ],
    responsibilities: [
      'Ensured structural concrete, reinforcement, and building finishes met DEWA specifications and UAE construction standards.',
      'Conducted incoming material inspections, concrete pour checks, and laboratory test report validations.',
      'Coordinated with client consultants for inspection requests (IRs), punch-list closures, and quality documentation.',
    ],
  },
  {
    id: 'nabil-ksa',
    company: 'Nabil A. Abu Nhaya & Partner Co',
    country: 'Saudi Arabia (KSA)',
    position: 'Sr. QA/QC Engineer',
    period: 'November 2013 – February 2016',
    duration: '2 Years 4 Months',
    clients: ['King Fahd University for Petroleum and Minerals (KFUPM)'],
    summary:
      'Directed quality assurance and site inspection protocols for institutional residential villa developments at KFUPM in Saudi Arabia.',
    projects: [
      {
        name: 'Construction of Duplex Villas',
        client: 'King Fahd University for Petroleum and Minerals (KFUPM)',
        role: 'Sr. QA/QC Engineer',
        type: 'Residential Villas',
        details:
          'Quality supervision for structural, architectural, and finishing works across multi-unit duplex residential villas.',
      },
    ],
    responsibilities: [
      'Managed daily civil and architectural quality inspections for foundation, superstructure, masonry, and finishing stages.',
      'Monitored subcontractor workmanship compliance and resolved non-conformities through timely CAPA close-outs.',
      'Verified material submittals, batching plant quality, and field compaction/concrete cube testing.',
    ],
  },
  {
    id: 'ivrcl-hyderabad',
    company: 'IVRCL Infrastructure & Pvt Limited',
    country: 'Hyderabad, India',
    position: 'Sr. Engineer QA/QC',
    period: 'August 2009 – August 2013',
    duration: '4 Years',
    clients: ['Uranium Corporation of India – Kadapa', 'TATA DOCOMO Hyderabad'],
    summary:
      'Led QA/QC engineering for large-scale commercial high-rise and specialized industrial building projects across Telangana and Andhra Pradesh.',
    projects: [
      {
        name: 'Construction of High-Rise Buildings',
        client: 'Uranium Corporation of India – Kadapa & TATA DOCOMO Hyderabad',
        role: 'Sr. Engineer QA/QC',
        type: 'Commercial Building & Industrial Building',
        details:
          'Structural and architectural quality control for multi-story commercial and industrial building complexes.',
      },
    ],
    responsibilities: [
      'Implemented project quality plans, ITPs (Inspection & Test Plans), and checklists for high-rise structural works.',
      'Supervised reinforcement, formwork, concrete placement, curing, and non-destructive testing (NDT) schedules.',
      'Maintained comprehensive QA/QC dossiers, calibration logs, and audit readiness records.',
    ],
  },
  {
    id: 'maytas-odisha',
    company: 'Maytas Infra Limited',
    country: 'Lanjigarh, Odisha, India',
    position: 'QC Engineer',
    period: 'November 2007 – May 2009',
    duration: '1 Year 7 Months',
    clients: ['Vedanta Aluminium Ltd (Vedanta Allumina Ltd)'],
    summary:
      'Executed quality control inspections for heavy civil railway siding infrastructure including earthen bunds, bridges, and track line works.',
    projects: [
      {
        name: 'Private Railway Siding Project – Orissa',
        client: 'Vedanta Allumina Ltd',
        role: 'QC Engineer',
        type: 'Railway Siding Project (Earthen Bund, Bridges & Track Line)',
        details:
          'Quality control for earthwork embankments (earthen bund), railway bridges, culverts, and track line civil foundations.',
      },
    ],
    responsibilities: [
      'Verified soil classification, Proctor compaction, and field dry density (FDD) tests for earthen bund embankments.',
      'Inspected bridge substructures, superstructures, and concrete mix quality at site batching facilities.',
      'Prepared daily QC reports, material test registers, and coordinated third-party laboratory validations.',
    ],
  },
  {
    id: 'cvbd-vizag',
    company: 'CVBD Pvt. Ltd',
    country: 'Visakhapatnam, AP, India',
    position: 'Site Engineer & Quantity Surveyor',
    period: 'May 2006 – June 2007',
    duration: '1 Year 2 Months',
    clients: ['Jurong Consultants Pte Ltd, Singapore'],
    summary:
      'Started civil engineering career managing site execution, quality checks, and quantity surveying for luxury coastal residential bungalows.',
    projects: [
      {
        name: 'Construction of Duplex Bungalows in Sunny Isles Project',
        client: 'Jurong Consultants Pte Ltd, Singapore',
        role: 'Site Engineer & Quantity Surveyor',
        type: 'Residential Buildings (Rushikonda, Visakhapatnam)',
        details:
          'Site supervision, execution monitoring, and quantity surveying for duplex residential bungalows at Rushikonda.',
      },
    ],
    responsibilities: [
      'Supervised day-to-day site civil construction activities, bar bending schedules, and concrete pours.',
      'Prepared quantity take-offs, measurement sheets, and billing documentation in coordination with consultants.',
      'Ensured adherence to structural drawings and architectural specifications on site.',
    ],
  },
];

export const skills = [
  {
    name: 'Lead Auditor Civil',
    category: 'Auditing & Compliance',
    level: 96,
    description: 'ISO 9001:2015 QMS internal & external auditing, compliance verification, and audit close-outs.',
  },
  {
    name: 'Tendering QA/QC',
    category: 'Pre-Contract & Planning',
    level: 92,
    description: 'Developing Project Quality Plans (PQP), Inspection & Test Plans (ITPs), and bid QA/QC proposals.',
  },
  {
    name: 'Business Development',
    category: 'Strategic Growth',
    level: 85,
    description: 'Client relationship management with PDO, Shell, DEWA, and KFUPM stakeholders.',
  },
  {
    name: 'Key Management',
    category: 'Operations & Governance',
    level: 94,
    description: 'End-to-end quality governance, vendor approvals, and test pack dossier control.',
  },
  {
    name: 'Leadership & Team Management',
    category: 'People & Site Leadership',
    level: 97,
    description: 'Leading multi-national QC inspector teams, chairing weekly QA/QC meetings, and mentoring staff.',
  },
  {
    name: 'Quality Assurance',
    category: 'Systems & Standards',
    level: 98,
    description: 'QMS implementation, specification compliance, and preventive quality engineering frameworks.',
  },
  {
    name: 'Quality Control',
    category: 'Testing & Verification',
    level: 98,
    description: 'Field & lab testing for soils, asphalt, concrete, compaction, and material acceptance.',
  },
  {
    name: 'Civil Engineering Inspection',
    category: 'Field Engineering',
    level: 97,
    description: 'Earthworks, box culverts, asphalt roads, well pads, substations, high-rise & bridge inspections.',
  },
  {
    name: 'Construction Quality Management',
    category: 'Project Delivery',
    level: 96,
    description: 'NCR & CAPA resolution, punch-list control, and zero-defect handover assurance.',
  },
];

export const certifications = [
  {
    title: 'IRCA ISO 9001:2015 Lead Auditor',
    issuer: 'IRCA Certified Quality Management Systems',
    category: 'International Audit Credential',
    description:
      'Internationally recognized Lead Auditor qualification for planning, conducting, reporting, and following up QMS audits per ISO 9001:2015.',
  },
  {
    title: 'Certified Competence Assessor',
    issuer: 'Competence Assurance & Assessment',
    category: 'Technical Assessment',
    description:
      'Accredited to evaluate and certify technical competence of site engineering and QA/QC inspection personnel.',
  },
  {
    title: 'Trainer Iththam',
    issuer: 'HSE & Quality Training Program',
    category: 'Training & Leadership',
    description:
      'Certified trainer delivering structured quality, compliance, and safe-work methodology training to site teams.',
  },
  {
    title: 'Internal Lead Auditor',
    issuer: 'ISO Quality Management Systems',
    category: 'Internal Auditing',
    description:
      'Qualified to lead internal organizational and project-level quality audits across civil and infrastructure operations.',
  },
];

export const education = [
  {
    degree: 'M.Tech – Structural Engineering',
    fullTitle: 'Master of Engineering / Master of Technology (Part-Time) – Structural Engineering',
    institution: 'Karnataka State Board of Open University',
    year: 'March 2016',
    type: 'Post-Graduate (Technical)',
  },
  {
    degree: 'B.Tech – Civil Engineering',
    fullTitle: 'Bachelor of Engineering / Bachelor of Technology (Full-Time) – Civil Engineering',
    institution: 'VITAM College of Engineering, JNTU Hyderabad, Visakhapatnam, A.P.',
    year: 'March 2006',
    type: 'Graduate (Technical)',
  },
  {
    degree: 'Intermediate – M.P.C',
    fullTitle: 'Intermediate (Mathematics, Physics, Chemistry)',
    institution: 'VIKAS Junior College, Visakhapatnam (Board of Intermediate Education, A.P.)',
    year: 'March 2002',
    type: 'Academic',
  },
  {
    degree: 'SSC',
    fullTitle: 'Secondary School Certificate (S.S.C)',
    institution: 'B.V.K High School, Visakhapatnam (Board of Secondary Education, A.P.)',
    year: 'March 2000',
    type: 'Academic',
  },
];

export const projects = [
  {
    id: 'north-interior-roads',
    title: 'North Interior Roads Rehabilitation Project',
    location: 'Oman',
    client: 'Petroleum Development of Oman (PDO) UIB',
    role: 'Lead QC Engineer',
    category: 'Roads & Highways',
    image: '/images/projects/roads-oman.svg',
    scope: '41.00 km Qarn Alam–Saih Rawl Asphalt Road (incl. Box Culverts) & 44.44 km Fahud–Yibal Asphalt Road.',
  },
  {
    id: 'blocks-42-55-10',
    title: 'Civil Works for Blocks 42, 55 & Block 10',
    location: 'Oman',
    client: 'Shell Development of Oman (SDO)',
    role: 'Lead QA/QC Engineer',
    category: 'Oil & Gas Civil',
    image: '/images/projects/oil-gas-oman.svg',
    scope: 'Well pad civil works, access roads, rig campsite preparations & Water Evaporation Ponds for RMSs.',
  },
  {
    id: 'qarn-alam-earthwork',
    title: 'Earthwork Contract – Qarn Alam (PDO Projects)',
    location: 'Oman',
    client: 'Petroleum Development of Oman (PDO)',
    role: 'Lead QA/QC Engineer Civil',
    category: 'Oil & Gas Civil',
    image: '/images/projects/oil-gas-oman.svg',
    scope: 'Oil & Gas well pad civil works, engineered backfilling, access roads, grading, and rig campsite preparations.',
  },
  {
    id: 'dewa-substation',
    title: '132/11 kV Substation Building Project',
    location: 'Dubai, UAE',
    client: 'Dubai Electricity & Water Authority (DEWA)',
    role: 'Sr. QA/QC Engineer',
    category: 'Power & Industrial',
    image: '/images/projects/substation-dubai.svg',
    scope: 'Structural concrete, civil infrastructure, and architectural quality control for 132/11 kV substation.',
  },
  {
    id: 'kfupm-villas',
    title: 'Duplex Villas Development',
    location: 'Saudi Arabia',
    client: 'King Fahd University for Petroleum and Minerals (KFUPM)',
    role: 'Sr. QA/QC Engineer',
    category: 'Residential',
    image: '/images/projects/villas-saudi.svg',
    scope: 'Full-cycle structural, MEP civil interface, and architectural finishing QA/QC for duplex villas.',
  },
  {
    id: 'high-rise-hyderabad',
    title: 'High-Rise Commercial & Industrial Buildings',
    location: 'Hyderabad, India',
    client: 'Uranium Corporation of India & TATA DOCOMO',
    role: 'Sr. Engineer QA/QC',
    category: 'Commercial & Industrial',
    image: '/images/projects/infrastructure-india.svg',
    scope: 'Multi-story structural concrete quality control, ITP enforcement, and NDT testing for commercial/industrial towers.',
  },
  {
    id: 'railway-siding-odisha',
    title: 'Private Railway Siding Project',
    location: 'Lanjigarh, Odisha, India',
    client: 'Vedanta Allumina Ltd',
    role: 'QC Engineer',
    category: 'Rail & Bridges',
    image: '/images/projects/infrastructure-india.svg',
    scope: 'Earthen bund embankments, concrete railway bridges, culverts, and track line civil quality control.',
  },
  {
    id: 'sunny-isles-vizag',
    title: 'Sunny Isles Duplex Bungalows',
    location: 'Visakhapatnam, India',
    client: 'Jurong Consultants Pte Ltd, Singapore',
    role: 'Site Engineer & Quantity Surveyor',
    category: 'Residential',
    image: '/images/projects/villas-saudi.svg',
    scope: 'Site engineering, quality supervision, and quantity surveying for residential duplex bungalows at Rushikonda.',
  },
];

export const responsibilities = [
  {
    title: 'QA/QC Management System Implementation',
    description:
      'Implement, organize, maintain, and control the site QA/QC management system in alignment with ISO 9001:2015 and client specifications.',
  },
  {
    title: 'Site Quality Inspections',
    description:
      'Lead and coordinate site QC inspectors across earthworks, excavation, backfilling, concrete, sewage systems, and well pad grading.',
  },
  {
    title: 'Material Inspections',
    description:
      'Inspect incoming civil materials for physical integrity, verify mill test certificates, manufacturer profiles, and PDO/SDO approvals.',
  },
  {
    title: 'Independent Laboratory Testing',
    description:
      'Verify lab equipment calibration certificates, witness random soil and concrete tests, and validate lab reports for final approval.',
  },
  {
    title: 'Non-Conformance Reports (NCR)',
    description:
      'Issue Non-Conformance Reports when deviations occur, track root causes, and manage quality dossiers (Test Packs) and punch lists.',
  },
  {
    title: 'Corrective & Preventive Actions (CAPA)',
    description:
      'Determine and enforce corrective and preventive action plans to achieve timely NCR close-out and prevent recurrence.',
  },
  {
    title: 'Internal & External Quality Audits',
    description:
      'Participate in and lead periodic internal and external QMS audits per ISO 9001 standards across site operations.',
  },
  {
    title: 'Subcontractor Quality Monitoring',
    description:
      'Chair weekly site QA/QC meetings with subcontractors, monitor compliance with PDO specifications, and coordinate vendor approvals.',
  },
  {
    title: 'Safety Compliance & STOP Intervention',
    description:
      'Verify signed work permits, risk assessments, mitigation controls, and PPE availability; actively participate in PDO & SDO STOP programs.',
  },
];

export const achievements = [
  {
    title: 'Appreciation Award from SDO (Shell)',
    issuer: 'Shell Development of Oman',
    category: 'Client Recognition',
    description:
      'Recognized by Shell Development of Oman (SDO) for outstanding QA/QC leadership, compliance excellence, and safety culture on Oil & Gas civil works.',
  },
  {
    title: 'Appreciation Award from PDO',
    issuer: 'Petroleum Development of Oman',
    category: 'Client Recognition',
    description:
      'Awarded by Petroleum Development of Oman (PDO) in appreciation of consistent quality assurance delivery and adherence to PDO engineering standards.',
  },
  {
    title: 'District & State Level Games Awards',
    issuer: 'District & State Sports Associations',
    category: 'Sports & Extracurricular',
    description:
      'Participated in numerous District and State level games (Badminton, Cricket, Volleyball) and won multiple prizes, alongside leadership roles as SPL, CR, and Cultural Leader.',
  },
];
