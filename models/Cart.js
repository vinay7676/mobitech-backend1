import mongoose from 'mongoose';
const cartSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
    lowercase: true,
    unique: true, // one cart per user
  },
  items: [
    {
      _id: String, // product id
      title: String,
      image: String,
      quantity: Number,
      offerPrice: Number,
      addedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
}, { timestamps: true });
export default mongoose.model('Cart', cartSchema);