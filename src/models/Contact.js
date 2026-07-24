import mongoose from 'mongoose';
const { Schema, models, model } = mongoose;

const ContactSchema = new Schema(
  { 
    whatsapp: String, 
    email: String, 
    linkedin: String, 
    github: String 
  },
  { timestamps: true, strict: false }
);

export default models.Contact || model('Contact', ContactSchema);
