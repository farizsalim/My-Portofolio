/**
 * Server-side helper to fetch all portfolio data from MongoDB.
 * Falls back to default data if a document doesn't exist yet.
 */
import { unstable_noStore } from 'next/cache';
import connectDB from './mongoose';
import HeroModel from '@/models/Hero';
import AboutModel from '@/models/About';
import SkillsModel from '@/models/Skills';
import ProjectsModel from '@/models/Projects';
import ExperienceModel from '@/models/Experience';
import ContactModel from '@/models/Contact';
import FooterModel from '@/models/Footer';
import {
  defaultHero,
  defaultAbout,
  defaultSkills,
  defaultProjects,
  defaultExperience,
  defaultContact,
  defaultFooter,
} from './defaultData';

async function getOrDefault(Model, defaultValue) {
  try {
    const doc = await Model.findOne().lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export async function getPortfolioData() {
  unstable_noStore();
  await connectDB();
  const [hero, about, skills, projects, experience, contact, footer] =
    await Promise.all([
      getOrDefault(HeroModel, defaultHero),
      getOrDefault(AboutModel, defaultAbout),
      SkillsModel.find().sort({ order: 1, createdAt: 1 }).lean().then((d) => {
        if (!d || !d.length) return defaultSkills;
        const parsed = JSON.parse(JSON.stringify(d));
        return parsed.filter(Boolean);
      }),
      ProjectsModel.find().sort({ order: 1, createdAt: 1 }).lean().then((d) => {
        if (!d || !d.length) return defaultProjects;
        const parsed = JSON.parse(JSON.stringify(d));
        return parsed.filter(Boolean);
      }),
      ExperienceModel.find().sort({ order: 1, createdAt: 1 }).lean().then((d) => {
        if (!d || !d.length) return defaultExperience;
        const parsed = JSON.parse(JSON.stringify(d));
        return parsed.filter(Boolean);
      }),
      getOrDefault(ContactModel, defaultContact),
      getOrDefault(FooterModel, defaultFooter),
    ]);
  return { hero, about, skills, projects, experience, contact, footer };
}
