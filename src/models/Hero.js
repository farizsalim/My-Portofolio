import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const StatSchema = new Schema({ value: String, label: LocalizedTextSchema }, { _id: false });
const HeroPillSchema = new Schema({ icon: String, label: LocalizedTextSchema }, { _id: false });
const HeroSchema = new Schema(
  {
    badge: String,
    name: LocalizedTextSchema,
    tagline: LocalizedTextSchema,
    description: LocalizedTextSchema,
    roleDev: LocalizedTextSchema,
    roleOps: LocalizedTextSchema,
    heroPills: [HeroPillSchema],
    stats: [StatSchema],
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.Hero) {
  delete models.Hero;
}

export default models.Hero || model('Hero', HeroSchema);
