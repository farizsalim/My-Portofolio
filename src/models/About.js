import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const GalleryItemSchema = new Schema({
  icon: String,
  label: LocalizedTextSchema,
  caption: LocalizedTextSchema,
  imageUrl: String,
});
const AboutSchema = new Schema(
  {
    name: LocalizedTextSchema,
    title: LocalizedTextSchema,
    bio: LocalizedTextSchema,
    photoUrl: String,
    github: String,
    linkedin: String,
    instagram: String,
    email: String,
    gallery: { type: [GalleryItemSchema], default: [] },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.About) {
  delete models.About;
}

export default models.About || model('About', AboutSchema);
