import FooterModel from '@/models/Footer';
import { defaultFooter } from '@/lib/defaultData';
import { makeSingleDocRoute } from '@/app/api/_factory';

export const { GET, PUT } = makeSingleDocRoute(FooterModel, defaultFooter);
