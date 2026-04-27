import AboutModel from '@/models/About';
import { defaultAbout } from '@/lib/defaultData';
import { makeSingleDocRoute } from '@/app/api/_factory';

export const { GET, PUT } = makeSingleDocRoute(AboutModel, defaultAbout);
