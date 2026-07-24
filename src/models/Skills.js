import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const SkillItemSchema = new Schema({ icon: String, name: LocalizedTextSchema, level: LocalizedTextSchema });
const SkillsSchema = new Schema(
  {
    icon: String,
    title: LocalizedTextSchema,
    desc: LocalizedTextSchema,
    order: { type: Number, default: 0 },
    items: { type: [SkillItemSchema], default: [] },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.Skills) {
  delete models.Skills;
}

export default models.Skills || model('Skills', SkillsSchema);
