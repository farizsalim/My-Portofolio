import ExperienceModel from '@/models/Experience';
import { makeArrayItemRoute } from '@/app/api/_factory';

export const { PUT, DELETE } = makeArrayItemRoute(ExperienceModel);
