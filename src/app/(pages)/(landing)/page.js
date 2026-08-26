import CursorGlow from '@/components/CursorGlow';
import AOSInit from '@/components/AOSInit';
import PageRefresh from '@/components/PageRefresh';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import ProjectsNoSSR from '@/components/ProjectsNoSSR';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { getPortfolioData } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://farizsalim.click';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Achmad Fariz Salim',
  alternateName: [
    'Achmad Fariz Salim',
    'Achmad Salim',
    'Fariz Salim',
    'Fariz',
    'Achmad Fariz',
    'A. Fariz Salim',
    'A. Salim',
    'Achmad F. Salim',
    'farizsalim',
  ],
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  jobTitle: 'Web Developer & IT Operations',
  description:
    'Web Developer MERN Stack dan IT Operations. Fresh graduate Informatika Universitas Mataram, berpengalaman magang IT Operation di PT. Citra Palu Minerals.',
  knowsAbout: [
    'Web Development',
    'MERN Stack',
    'IT Operations',
    'IT Infrastructure',
    'IT Tambang',
    'Next.js',
    'React',
    'Node.js',
    'MongoDB',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universitas Mataram',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'PT. Citra Palu Minerals',
  },
  sameAs: [],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: SITE_URL,
  name: 'Achmad Fariz Salim Portfolio',
  description: 'Portfolio Web Developer & IT Operations Achmad Fariz Salim',
  author: {
    '@type': 'Person',
    name: 'Achmad Fariz Salim',
  },
};

export default async function Home() {
  const { hero, about, skills, projects, experience, contact, footer } = await getPortfolioData();
  return (
    <div className="landing-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <PageRefresh />
      <CursorGlow />
      <AOSInit />
      <Navbar />
      <main>
        <Hero data={hero} photoUrl={about?.photoUrl || ''} />
        <About data={about} />
        <Skills data={skills} />
        <ProjectsNoSSR data={projects} />
        <Experience data={experience} />
        <Contact data={contact} />
      </main>
      <Footer data={footer} />
      <ChatWidget />
    </div>
  );
}

