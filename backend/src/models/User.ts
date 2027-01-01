import mongoose, { Document, Schema } from 'mongoose';
export type UserRole = 'student' | 'faculty' | 'industry' | 'academia' | 'admin';
export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: Date;
}
const userSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['student','faculty','industry','academia','admin'], required: true },
}, { timestamps: true });
export const User = mongoose.model<IUser>('User',userSchema);

