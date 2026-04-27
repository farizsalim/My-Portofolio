import ExperienceModel from '@/models/Experience';
import { defaultExperience } from '@/lib/defaultData';
import { makeArrayDocRoute } from '@/app/api/_factory';

export const { GET, POST } = makeArrayDocRoute(ExperienceModel, defaultExperience);
