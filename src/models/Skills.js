import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const SkillItemSchema = new Schema({ icon: String, name: String, level: String });
const SkillsSchema = new Schema(
  {
    icon: String,
    title: String,
    desc: String,
    order: { type: Number, default: 0 },
    items: { type: [SkillItemSchema], default: [] },
  },
  { timestamps: true }
);

export default models.Skills || model('Skills', SkillsSchema);
