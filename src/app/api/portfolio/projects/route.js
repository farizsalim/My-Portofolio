import ProjectsModel from '@/models/Projects';
import { defaultProjects } from '@/lib/defaultData';
import { makeArrayDocRoute } from '@/app/api/_factory';

export const { GET, POST } = makeArrayDocRoute(ProjectsModel, defaultProjects);
