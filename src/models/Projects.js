import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const LocalizedTextSchema = new Schema({ id: String, en: String }, { _id: false });
const ProjectsSchema = new Schema(
  {
    imageUrl: String,
    title: LocalizedTextSchema,
    desc: LocalizedTextSchema,
    tags: { type: [String], default: [] },
    repo: String,
    demo: String,
    demoLabel: LocalizedTextSchema,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== 'production' && models.Projects) {
  delete models.Projects;
}

export default models.Projects || model('Projects', ProjectsSchema);
