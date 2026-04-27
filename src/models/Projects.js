import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const ProjectsSchema = new Schema(
  {
    icon: String,
    title: String,
    desc: String,
    tags: { type: [String], default: [] },
    repo: String,
    demo: String,
    demoLabel: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Projects || model('Projects', ProjectsSchema);
