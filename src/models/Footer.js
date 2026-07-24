import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const FooterSchema = new Schema(
  { github: String, linkedin: String, instagram: String, copyright: LocalizedTextSchema },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.Footer) {
  delete models.Footer;
}

export default models.Footer || model('Footer', FooterSchema);
