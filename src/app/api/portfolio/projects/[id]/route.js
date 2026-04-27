import ProjectsModel from '@/models/Projects';
import { makeArrayItemRoute } from '@/app/api/_factory';

export const { PUT, DELETE } = makeArrayItemRoute(ProjectsModel);
