import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'user',
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'product',
      },
      quantity: {
        type: Number,
        required: true,
      },
    },
  ],
  amount: {
    type: Number,
    required: true,
  },
  address: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'address',
  },
  status: {
    type: String,
    default: 'Order Placed',
  },
  paymentType: {
    type: String, // Changed from Number to String to match "COD", "Razorpay", etc.
    required: true,
  },
  isPaid: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Fix model declaration
const Order = mongoose.models.order || mongoose.model('order', orderSchema);

export default Order;
