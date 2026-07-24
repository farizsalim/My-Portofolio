import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const ExperienceSchema = new Schema(
  {
    title: LocalizedTextSchema,
    date: LocalizedTextSchema,
    desc: LocalizedTextSchema,
    certificateUrl: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.Experience) {
  delete models.Experience;
}

export default models.Experience || model('Experience', ExperienceSchema);
