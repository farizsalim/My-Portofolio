import SkillsModel from '@/models/Skills';
import { defaultSkills } from '@/lib/defaultData';
import { makeArrayDocRoute } from '@/app/api/_factory';

export const { GET, POST } = makeArrayDocRoute(SkillsModel, defaultSkills);
