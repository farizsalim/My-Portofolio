import ContactModel from '@/models/Contact';
import { defaultContact } from '@/lib/defaultData';
import { makeSingleDocRoute } from '@/app/api/_factory';

export const { GET, PUT } = makeSingleDocRoute(ContactModel, defaultContact);
