import { leetcodeProfileUrl } from '@/data/leetcode';
import { profile } from '@/data/profile';
import type { Project } from '@/data/projects';
import { absolute } from './site';

const context = 'https://schema.org';
const personId = () => absolute('/#person');

export function profileData() {
  const url = absolute('/');
  return {
    '@context': context,
    '@graph': [
      { '@type': 'WebSite', '@id': absolute('/#website'), name: `${profile.name} Portfolio`, url, inLanguage: 'en' },
      { '@type': 'ProfilePage', '@id': absolute('/#profile'), url, isPartOf: url ? { '@id': absolute('/#website') } : undefined, mainEntity: {
        '@type': 'Person', '@id': personId(), name: profile.name, url, jobTitle: profile.title,
        description: profile.intro,
        homeLocation: { '@type': 'Place', name: profile.location },
        sameAs: [profile.github, profile.linkedin, leetcodeProfileUrl].filter(Boolean),
        knowsAbout: ['Software development', 'Python', 'C#', 'Flutter', 'Backend engineering', 'Quantitative research'],
      } },
    ],
  };
}

export function projectData(project: Project) {
  const url = absolute(`/projects/${project.slug}/`);
  const author = personId() ? { '@type': 'Person', '@id': personId(), name: profile.name } : { '@type': 'Person', name: profile.name };
  const application = project.slug === 'spotlight-windows' || project.slug === 'daily-quotes-ai';
  return {
    '@context': context,
    '@graph': [
      {
        '@type': application ? 'SoftwareApplication' : 'SoftwareSourceCode',
        name: project.title, description: project.summary, url, author,
        operatingSystem: project.slug === 'spotlight-windows' ? 'Windows' : project.slug === 'daily-quotes-ai' ? 'Android' : undefined,
        applicationCategory: application ? project.category : undefined,
        programmingLanguage: application ? undefined : project.stack[0],
        codeRepository: !application && project.slug !== 'smc-signal-engine' ? project.url : undefined,
        sameAs: application && project.url ? [project.url] : undefined,
      },
      ...(url ? [{
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: absolute('/projects/') },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      }] : []),
    ],
  };
}
