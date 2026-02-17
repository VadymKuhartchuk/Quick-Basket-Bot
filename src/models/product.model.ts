import { Document, model, Schema } from 'mongoose';

export interface IProduct extends Document {
  id: number;
  name: string;
  description: string;
  price: number;
}

const productSchema = new Schema<IProduct>(
  {
    id: {
      type: Number,
      required: [true, 'ID is required'],
      unique: true,
    },
    name: {
      type: String,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

export const Product = model<IProduct>('Product', productSchema);
