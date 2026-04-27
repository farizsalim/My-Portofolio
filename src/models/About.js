import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const GalleryItemSchema = new Schema({
  icon: String,
  label: String,
  caption: String,
  imageUrl: String,
});
const AboutSchema = new Schema(
  {
    name: String,
    title: String,
    bio: String,
    photoUrl: String,
    github: String,
    linkedin: String,
    instagram: String,
    email: String,
    gallery: { type: [GalleryItemSchema], default: [] },
  },
  { timestamps: true }
);

export default models.About || model('About', AboutSchema);
