// Site text.
export const hero = {
  wordmark: 'ag.',
  name: 'Alisa Gayduchkova',
  introFirst: 'Finance and business analytics student at UMass Lowell, graduating May 2028. Client Representative Intern at Franklin Templeton / Putnam Investments.',
  introRest:
    "Since 2024 I've supported a solar sales team, built ticketing systems for a laser manufacturer, worked on a startup's social media, and now I help financial advisors and investors at Franklin Templeton.",
  links: { resume: '/resume.pdf', linkedin: 'https://www.linkedin.com/in/alice-gayduchkova', email: 'mailto:alicegayduchkova@gmail.com' },
}
export const about = { headline: "New countries, new jobs, new systems. I've learned to figure things out fast." }

// Places
export const places = {
  headline: about.headline,
  lived: ['Russia', 'Kazakhstan', 'Canada'],
  home: { name: 'Massachusetts', note: 'home since 2018', sub: 'Shrewsbury, MA' },
  paragraph:
    'I grew up across a few different countries and cultures before my family settled in Massachusetts in 2018. Living in different places taught me to adapt fast, get comfortable with new people, and see things from more than one point of view.',
}

const logo = (src: string, alt: string) => ({ src, alt, w: 640, h: 400 })
export const jobs = {
  title: "Where I've worked",
  intro: 'Four roles so far, newest first.',
  list: [
    { industry: 'Mutual funds', role: 'Client Representative Intern', org: 'Franklin Templeton / Putnam Investments', logo: logo('/logos/franklin-templeton.webp', 'Franklin Templeton Investments logo'), when: 'Jun 2026 \u2013 Present', where: 'Remote',
      bullets: [
        'Serve as a first point of contact for financial advisors, shareholders, and beneficiaries on inbound calls, building rapport and resolving mutual fund account questions in real time.',
        'Explain purchases, redemptions, exchanges, transfers, share classes, and fees in plain language, within a non-advisory role.',
        'Guide beneficiaries through trust and inheritance paperwork after the loss of a loved one, keeping sensitive conversations calm, patient, and focused on next steps.',
        'Manage back-to-back calls and time-sensitive advisor requests while staying accurate, compliant, and professional.'],
      learning: 'how to stay calm and precise when an advisor or client needs an answer right now.' },
    { industry: 'Marketing', role: 'Marketing Intern', org: '52 Launch', logo: logo('/logos/52-launch.webp', '52 Launch logo'), when: 'Feb 2026 \u2013 May 2026', where: 'Framingham, MA',
      bullets: [
        'Worked with sales on lead-generation campaigns.',
        'Introduced short-form video and interactive polls on social media.',
        'Analyzed competitor brands to identify trends and gaps, informing content strategy and brand messaging.'] },
    { industry: 'Manufacturing', role: 'Business Analytics Intern', org: 'IPG Photonics Corporation', logo: logo('/logos/ipg-photonics.webp', 'IPG Photonics logo'), when: 'Jun 2025 \u2013 Dec 2025', where: 'Marlborough, MA',
      bullets: [
        'Interviewed staff to write standard operating procedures and built them into the in-house production database.',
        'Created ticketing systems in Ivanti for Facilities and in Jira for the Diode Assembly department.',
        'Stacked and validated production-time data on human and manufacturing errors to support a company audit.'] },
    { industry: 'Solar', role: 'Solar Panel Sales Assistant', org: 'Sunrun', logo: logo('/logos/sunrun.webp', 'Sunrun logo'), when: 'Jun 2024 \u2013 Aug 2024', where: 'Worcester, MA',
      bullets: [
        'Explained solar products, pricing, and installation processes so customers understood their options.',
        'Prepared sales documents, proposals, and quotes for new and current clients.',
        'Supported the sales team in generating leads and following up on customer inquiries.'] },
  ],
}

// Chapter 3
export const certs = {
  title: "What I've learned",
  list: [
    { title: 'Bloomberg Market Concepts', issuer: 'Bloomberg', date: '' },
    { title: 'The Business Intelligence Analyst Course', issuer: 'Udemy', date: 'Dec 2025' },
    { title: 'How to Tell a Story with Data', issuer: 'Udemy', date: 'Dec 2025' },
    { title: 'The Quantum Computing Risk and Security Masterclass', issuer: 'Udemy', date: 'Dec 2025' },
  ],
}

// Chapter 4 (verbatim). Figures are coursework, not investment advice.
export const projects = {
  title: 'Projects I worked on',
  intro: 'Coursework where I researched companies, ran the numbers, and explained what they mean for an investor.',
  erie: {
    kind: 'Finance coursework, 2026',
    title: 'Return and risk analysis of Erie Indemnity (ERIE)',
    summary: 'I calculated six months of total returns for one Class A share, splitting each month into price change and dividend income, then measured how much the returns varied.',
    avg: 0.03, sd: 11.07,
    months: [['Mar', -7.41], ['Apr', -12.38], ['May', -1.56], ['Jun', 17.8], ['Jul', -4.39], ['Aug', 8.12]] as [string, number][],
    source: 'Source: Prices and dividends from Yahoo Finance.',
    takeaway: 'The average was close to zero, but single months swung from −12% to +18%. A flat average can hide a lot of risk, and a client needs that explained, not just reported.',
  },
  ft: {
    kind: 'Company research, 2026',
    title: 'Franklin Templeton vs. JPMorgan Chase',
    summary: 'I compared Franklin Templeton, an asset manager that earns most of its revenue from fees on the assets it manages, with JPMorgan Chase, a diversified bank that also lends and offers wealth management.',
    takeaway: 'Fee revenue moves with markets and fund flows, so keeping advisors and their clients invested matters a great deal.',
  },
  horizon: {
    kind: 'Financial planning coursework, 2026',
    title: 'Matching investments to time horizon',
    summary: 'An example based on my coursework: how the time until you need money affects where it might go.',
    takeaway: 'Money you need soon calls for stability. Money you need in twenty years can take on more risk for growth.',
  },
}

// Chapter 5 (verbatim)
export const school = {
  title: 'Education and leadership',
  intro: "Business administration with concentrations in finance and business analytics, graduating May 2028.",
  story: 'Outside of work and class, I love to sew, work out, and hang out with my friends.',
  list: [
    { name: 'Manning School of Business', full: 'UMass Lowell', role: 'B.S. Business Administration',
      courses: 'Financial Portfolio and Analysis, Financial Markets and Institutions, Marketing, Intro to Business Analytics, Business Information Systems, Microeconomics, Macroeconomics, Statistics' },
    { name: 'Assumption University', full: 'Worcester, MA', role: 'NCAA Division II Swimming, 2024 – 2025. Transferred to UMass Lowell as a sophomore.',
      courses: 'Principles of Accounting I, Principles of Accounting II' },
  ],
}

// Skills and contact
export const skills = {
  title: 'What I use at work and in class.',
  groups: [
    { name: 'Finance and clients', items: ['Mutual fund servicing', 'Share classes and fees', 'Advisor communication', 'Trust and beneficiary documentation', 'Company research', 'Sales support'] },
    { name: 'Data and analytics', items: ['Data analysis', 'Excel', 'Data validation', 'KPIs', 'Data visualization', 'Return and risk calculations'] },
    { name: 'Tools and process', items: ['Microsoft Office', 'Jira', 'Ivanti', 'SOP writing', 'ISO 9001'] },
  ],
}
export const contact = {
  title: 'Get in touch',
  text: 'Want to talk about my work or anything on this page? Email is the fastest way to reach me.',
  email: 'alicegayduchkova@gmail.com',
  links: { talk: "Let's talk", resume: 'View my résumé', linkedin: 'LinkedIn' },
}
export const footer = '© 2026 Alisa Gayduchkova'
