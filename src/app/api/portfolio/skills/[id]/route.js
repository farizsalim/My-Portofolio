import SkillsModel from '@/models/Skills';
import { makeArrayItemRoute } from '@/app/api/_factory';

export const { PUT, DELETE } = makeArrayItemRoute(SkillsModel);
