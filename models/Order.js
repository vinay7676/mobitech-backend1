
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    required: false // Optional if some users don’t have names
  },
  items: [
    {
      title: String, 
      image: String,
      quantity: Number,
      offerPrice: Number,
      orderedAt: {
        type: Date,
        default: Date.now
      }
    }
  ]
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);

