import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const StatSchema = new Schema({ value: String, label: String });
const HeroSchema = new Schema(
  {
    badge: String,
    name: String,
    tagline: String,
    description: String,
    stats: [StatSchema],
  },
  { timestamps: true }
);

export default models.Hero || model('Hero', HeroSchema);
