import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const FooterSchema = new Schema(
  { github: String, linkedin: String, instagram: String, copyright: String },
  { timestamps: true }
);

export default models.Footer || model('Footer', FooterSchema);
