import CursorGlow from '@/components/CursorGlow';
import AOSInit from '@/components/AOSInit';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import ProjectsNoSSR from '@/components/ProjectsNoSSR';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getPortfolioData } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { hero, about, skills, projects, experience, contact, footer } = await getPortfolioData();
  return (
    <div className="landing-page">
      <CursorGlow />
      <AOSInit />
      <Navbar />
      <main>
        <Hero data={hero} />
        <About data={about} />
        <Skills data={skills} />
        <ProjectsNoSSR data={projects} />
        <Experience data={experience} />
        <Contact data={contact} />
      </main>
      <Footer data={footer} />
    </div>
  );
}

