export function approvedUrl(value?: string, domain?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && (!domain || (url.hostname === domain || url.hostname === `www.${domain}`) && url.pathname !== '/')) return url.href;
  } catch { /* An unset or invalid URL is omitted. */ }
}

export const profile = {
  name: 'T N Magesh',
  title: 'Software Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'magesh4214@gmail.com',
  intro: "I'm a software developer and former CTO focused on building reliable applications, intelligent systems and quantitative research tools. My work spans desktop software, mobile applications, backend systems and data-driven engineering.",
  description: 'Portfolio of T N Magesh, a software developer focused on desktop applications, mobile development, backend engineering and quantitative research systems.',
  siteUrl: approvedUrl(process.env.PORTFOLIO_URL),
  github: approvedUrl(process.env.PORTFOLIO_GITHUB, 'github.com') ?? 'https://github.com/LamperInVoid',
  linkedin: approvedUrl(process.env.PORTFOLIO_LINKEDIN, 'linkedin.com'),
  available: process.env.PORTFOLIO_AVAILABLE === 'true',
  photo: undefined as { src: string; width: number; height: number } | undefined,
  resume: '/resume/TN_Magesh_ATS_Resume.pdf',
};

export const statistics = [
  { value: '05', label: 'Selected projects', evidence: 'Portfolio project inventory' },
  { value: '95', label: 'Passing project tests', evidence: 'Five repository validation suites, 24 November 2026' },
  { value: '87.6%', label: 'Lower peak traced engine allocation', evidence: 'SMC offline benchmark, 100 simulated instruments. Scope excludes total application memory.' },
  { value: '2023–25', label: 'CTO at Ogrelix', evidence: 'Owner-supplied employment dates' },
];
