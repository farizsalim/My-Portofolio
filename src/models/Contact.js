import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const ContactSchema = new Schema(
  { whatsapp: String, email: String, linkedin: String },
  { timestamps: true }
);

export default models.Contact || model('Contact', ContactSchema);
