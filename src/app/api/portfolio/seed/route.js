import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongoose';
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
} from '@/lib/defaultData';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();

  // Upsert single-doc models
  await HeroModel.findOneAndUpdate({}, defaultHero, { upsert: true, returnDocument: 'after' });
  await AboutModel.findOneAndUpdate({}, defaultAbout, { upsert: true, returnDocument: 'after' });
  await ContactModel.findOneAndUpdate({}, defaultContact, { upsert: true, returnDocument: 'after' });
  await FooterModel.findOneAndUpdate({}, defaultFooter, { upsert: true, returnDocument: 'after' });

  // Seed array models only if empty
  if ((await SkillsModel.countDocuments()) === 0) {
    await SkillsModel.insertMany(defaultSkills.map((s, i) => ({ ...s, order: i })));
  }
  if ((await ProjectsModel.countDocuments()) === 0) {
    await ProjectsModel.insertMany(defaultProjects.map((p, i) => ({ ...p, order: i })));
  }
  if ((await ExperienceModel.countDocuments()) === 0) {
    await ExperienceModel.insertMany(defaultExperience.map((e, i) => ({ ...e, order: i })));
  }

  return NextResponse.json({ ok: true, message: 'Database seeded with default data.' });
}
