import Order from '../models/Order.js';

export const placeOrder = async (req, res) => {
  try {
    const { userEmail, userName, items } = req.body;
    if (!userEmail || !items || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Invalid order data' });
    }
    const order = new Order({ userEmail, userName, items });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const { email } = req.params;
    const orders = await Order.find({ userEmail: email }).sort({ createdAt: -1 });
    const flat = orders.flatMap(order =>
      order.items.map(item => ({
        ...item._doc,
        userEmail: order.userEmail,
        userName: order.userName || ''
      }))
    );
    res.status(200).json(flat);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user orders' });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const allOrders = await Order.find().sort({ createdAt: -1 });
    const flat = allOrders.flatMap(order =>
      order.items.map(item => ({
        ...item._doc,
        userEmail: order.userEmail,
        userName: order.userName || ''
      }))
    );
    res.status(200).json(flat);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch all orders' });
  }
};

