import HeroModel from '@/models/Hero';
import { defaultHero } from '@/lib/defaultData';
import { makeSingleDocRoute } from '@/app/api/_factory';

export const { GET, PUT } = makeSingleDocRoute(HeroModel, defaultHero);
