export type ResumeLink = {
  label: string
  href: string
}

export type ResumeSectionId =
  | 'projects'
  | 'learning'
  | 'interests'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'activities'
  | 'awards'

export type TaggedBullet = {
  text: string
  tags?: string[]
}

export type ExperienceRole = {
  title: string
  dates: string
  bullets: TaggedBullet[]
  synopsis?: string
}

export type ExperienceEntry = {
  company: string
  location: string
  roles: ExperienceRole[]
}

export type EducationEntry = {
  degree: string
  dates: string
  school: string
  location: string
  details?: string[]
  synopsis?: string
}

export type AwardEntry = {
  title: string
  synopsis?: string
}

export type SkillCategory = {
  category: string
  items: string[]
}

export type ResumeData = {
  name: string
  location: string
  positioningStatement: string
  links: ResumeLink[]
  contact: {
    phone: string
    email: string
  }
  skills: SkillCategory[]
  certificationsAndExams: string[]
  education: EducationEntry[]
  experience: ExperienceEntry[]
  projects: {
    title: string
    course: string
    summary: string
    domain?: string
    tools: string[]
    embedUrl?: string
    synopsis?: string
    featuredMetric?: { value: string; label: string }
  }[]
  learningNow: {
    topic: string
    about: string
  }[]
  researchInterests: string[]
  activities: string[]
  awards: AwardEntry[]
}

export const resumeData: ResumeData = {
  name: 'Nick E. Bennett',
  location: 'New York, NY',
  positioningStatement:
    'NYU Stern MS in Accounting, 4.0 GPA. EY tax associate, CPA-eligible May 2026. Focused on the intersection of financial modeling and international tax — particularly energy and M&A.',
  contact: {
    phone: '(813) 285-9286',
    email: 'nicholas.bennett@stern.nyu.edu',
  },
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/NicholasEBennett' },
  ],
  skills: [
    {
      category: 'Financial Modeling',
      items: [
        'Three-Statement Models',
        'Sensitivity & Scenario Analysis',
        'DCF Valuation',
        'Excel (Advanced)',
      ],
    },
    {
      category: 'Tax Technical',
      items: [
        'ASC 740 (Income Taxes)',
        'Federal & State Corporate Tax',
        'Partnership & Pass-Through',
        'Sales Tax Nexus Analysis',
        'Tax Provision Testing',
      ],
    },
    {
      category: 'Programming & Automation',
      items: [
        'Python',
        'AI-Assisted Automation',
        'Excel VBA',
        'Data Cleansing & Structuring',
      ],
    },
  ],
  certificationsAndExams: [
    'Certified Public Accountant (In Progress) — Eligible May 2026',
    'REG (97, Passed) • TCP (95, Passed) • FAR (Dec 2025, Scheduled) • AUD (May 2026, Scheduled)',
  ],
  education: [
    {
      degree: 'Master of Science: Accounting',
      dates: 'Expected May 2026',
      school: 'New York University — Stern School of Business',
      location: 'New York, NY',
      details: ['GPA: 4.00'],
      synopsis:
        'One-year accelerated MS at NYU Stern, top-ranked among US graduate accounting programs. Coursework concentrated in advanced taxation (ASC 740, M&A tax, partnership), financial reporting, and institutional financial modeling. Sitting the CPA exam concurrently — REG (97) and TCP (95) passed, FAR scheduled December 2025, AUD May 2026.',
    },
    {
      degree: 'Bachelor of Science: Accounting, Summa Cum Laude',
      dates: 'Dec 2024',
      school: 'University of South Florida',
      location: 'Tampa, FL',
      details: ['Overall GPA: 3.94', 'Accounting GPA: 4.00'],
      synopsis:
        'Four-year BS in Accounting at USF, completed summa cum laude with a 4.0 in the major. Active in Beta Alpha Psi\'s Delta Gamma Chapter as Secretary and Golf Fundraising Chair, and President of the USF Fishing Club.',
    },
  ],
  experience: [
    {
      company: 'Ernst & Young, LLP',
      location: 'Tampa, FL',
      roles: [
        {
          title: 'Tax Intern, DSG',
          dates: 'Jan 2025 – Mar 2025',
          synopsis:
            'Busy-season DSG internship serving two Fortune 100 audit clients on income tax provision testing and fixed asset depreciation sampling. Built an AI-assisted automation tool that compressed a recurring provision testing procedure from 16 hours to 30 seconds, a ~99.9% reduction the engagement team carried into subsequent quarters.',
          bullets: [
            {
              text: 'Drafted technical sections of a pitch deck that helped land a new Fortune 100 full-service tax engagement.',
              tags: ['Pitch', 'Business Development', 'Fortune 100'],
            },
            {
              text: 'Researched multi-state tax law to produce a sales tax nexus study mapping revenue stream taxability across jurisdictions for an audit client.',
              tags: ['State Tax', 'Nexus', 'Research'],
            },
            {
              text: 'Reviewed fixed asset depreciation schedules and tax basis reconciliations as part of provision support.',
              tags: ['Fixed Assets', 'Provision', 'ASC 740'],
            },
          ],
        },
      ],
    },
    {
      company: 'Prida, Guida & Perez, P.A.',
      location: 'Tampa, FL',
      roles: [
        {
          title: 'Tax Intern',
          dates: 'Jan 2024 – Apr 2024',
          synopsis:
            'Busy-season role at a Tampa CPA firm preparing federal returns across three entity types: individual (1040), S-corporation (1120-S), and partnership (1065). Worked directly from client source documents, reconciling book-to-tax differences before return assembly.',
          bullets: [
            {
              text: 'Prepared federal returns for individual, S-corp, and partnership clients across the firm\'s busy-season pipeline.',
              tags: ['1040', '1120-S', '1065'],
            },
            {
              text: 'Performed book-to-tax reconciliations and source-document cleansing as the first step in return preparation.',
              tags: ['Book-to-Tax', 'Reconciliation'],
            },
          ],
        },
        {
          title: 'Bookkeeper',
          dates: 'Dec 2022 – Aug 2023',
          synopsis:
            'Maintained books for a portfolio of small-business clients with monthly bank reconciliations and client write-ups. Also prepared Florida tangible personal property tax returns, including for entities reporting over $100M in tangible property.',
          bullets: [
            {
              text: 'Produced monthly bank reconciliations and write-ups across a recurring small-business client portfolio.',
              tags: ['Bookkeeping', 'Reconciliation'],
            },
            {
              text: 'Prepared Florida tangible personal property tax returns for clients with $100M+ in reported tangible property.',
              tags: ['Property Tax', 'Florida'],
            },
          ],
        },
        {
          title: 'Tax Clerk',
          dates: 'Feb 2022 – Aug 2022',
          synopsis:
            'Entry-level role on the firm\'s tax operations side: source document review, return assembly support, and internal database organization. First professional accounting position.',
          bullets: [
            {
              text: 'Reviewed source documents and assembled supporting workpapers for preparers across the firm\'s return pipeline.',
              tags: ['Workpapers', 'Operations'],
            },
            {
              text: 'Restructured internal client databases to shorten preparer lookup time during busy season.',
              tags: ['Process', 'Operations'],
            },
          ],
        },
      ],
    },
  ],
  projects: [
    {
      title: 'Chevron Financial Model & Valuation',
      course: 'Financial Statement Modeling',
      summary:
        'Built an integrated three-statement model for Chevron with assumption-driven schedules, then extended it with sensitivity cases across key operating and tax drivers to frame a range of valuation outcomes.',
      synopsis:
        'Built from scratch in NYU Stern\'s Financial Statement Modeling course as an institutional-grade three-statement model on Chevron (CVX), anchored by a DCF valuation with bear, base, and bull scenarios. The forecast is assumption-driven end-to-end, with dedicated modules layered on top: a geopolitical risk overlay modeling a Leviathan field force majeure and a Strait of Hormuz disruption tied to a U.S.–Iran conflict scenario; a structural cost savings module covering workforce, restructuring, and AI/digital initiatives; a 2.5 GW Permian Basin natural gas data center power plant module built around a partnership thesis with Engine No. 1 and GE Vernova; and downstream JV throughput sensitivities for GS Caltex, SPRC, and SRC. WACC inputs were rebuilt against Alpha Spread data and the 1.0% terminal growth rate was anchored empirically by back-testing implied market growth. The base case produces a BUY signal with meaningful upside to market price.',
      domain: 'Energy · Valuation',
      featuredMetric: { value: '+11%', label: 'Implied upside, base case' },
      tools: ['Excel', 'DCF', 'Three-Statement Model', 'Scenario Analysis'],
      embedUrl:
        'https://docs.google.com/spreadsheets/d/1JelLnQSRGIyGaMzHxamsSqY_Y_ZrXZxeDZvb7GbTRFo/htmlview',
    },
  ],
  learningNow: [
    {
      topic: 'Accounting for Income Taxes (ASC 740)',
      about:
        'Working through current vs. deferred tax mechanics, the effective tax rate bridge, and how temporary differences and valuation allowances flow into provision reporting. The technical center of gravity for the tax provision work I did at EY.',
    },
    {
      topic: 'Post-Acquisition Accounting and Consolidations',
      about:
        'Studying how purchase accounting reshapes the combined entity\'s tax position — opening balance sheet adjustments, deferred tax assets and liabilities created at close, and the consolidation mechanics that follow. Direct prerequisite for M&A tax work.',
    },
    {
      topic: 'Modeling Tax Expense Forecasts',
      about:
        'Building methods to forecast tax expense from the bottom up, combining 10-K disclosures, operating drivers, and statutory rate research rather than treating ETR as a flat assumption. Likely the seed of an independent research project.',
    },
  ],
  researchInterests: [
    'Forecasting corporate tax expense through a structured research framework (active project)',
    'Accounting for Income Taxes (ASC 740) — provision mechanics and disclosure',
    'Post-acquisition accounting and consolidations: DTA / DTL treatment',
    'M&A tax structuring',
    'International oil & gas taxation',
  ],
  activities: [
    'Beta Alpha Psi, Delta Gamma Chapter — Member (Sept 2023 – Dec 2024)',
    'Beta Alpha Psi — Golf Fundraising Chair (May 2024 – Dec 2024)',
    'Beta Alpha Psi — Secretary (Dec 2023 – May 2024)',
    'Fishing Club at USF — President (Jan 2022 – Dec 2024)',
    'USF HOT Marching Band — 1st Mellophone (Aug 2022 – Dec 2024)',
  ],
  awards: [
    {
      title: '2026 Ernst & Young U.S. Young Tax Professional of the Year — 3rd Place (Nov 2025)',
      synopsis:
        'National EY U.S. competition for interns and first-year staff, testing technical tax knowledge and client communication. Placed 3rd nationally — top three out of the firm\'s full U.S. cohort.',
    },
    {
      title: 'NYU Stern MS in Accounting Scholarship (Dec 2024)',
      synopsis:
        'Merit-based award granted at admission to the NYU Stern MS in Accounting program, recognizing academic excellence and professional promise.',
    },
    {
      title: 'Lynn Pippenger Endowed Scholarship (July 2024)',
      synopsis:
        'Named endowment from USF\'s Pippenger School of Accountancy — one of the school\'s flagship scholarships for high-performing accounting students.',
    },
    {
      title: 'FICPA Kathryn B Anderson Endowment Scholarship (June 2024)',
      synopsis:
        'Scholarship from the Florida Institute of CPAs\' educational foundation, awarded to top Florida accounting students pursuing CPA licensure.',
    },
    {
      title: 'USF Accounting Circle Study Abroad Scholarship (May 2024)',
      synopsis:
        'Competitive scholarship from the USF Accounting Circle funding international academic experience, awarded on academic merit and engagement with the accounting program.',
    },
    {
      title: 'Community Foundation of Tampa Bay Scholarship (Apr 2024)',
      synopsis:
        'Scholarship from a major Tampa Bay philanthropic foundation recognizing academic achievement and community involvement.',
    },
    {
      title: 'Gene Hollis BAP Endowed Scholarship (Dec 2023)',
      synopsis:
        'Endowed chapter scholarship through Beta Alpha Psi\'s Delta Gamma Chapter at USF, recognizing academic and professional excellence among members.',
    },
    {
      title: 'Grant Thornton BAP Bi-Annual Speech Competition Finalist (Nov 2023)',
      synopsis:
        'Bi-annual Beta Alpha Psi technical speech competition sponsored by Grant Thornton. Reached the finalist round on a technical accounting topic.',
    },
  ],
}
