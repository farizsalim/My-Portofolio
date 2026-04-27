import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const ExperienceSchema = new Schema(
  {
    title: String,
    date: String,
    desc: String,
    certificateUrl: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Experience || model('Experience', ExperienceSchema);
