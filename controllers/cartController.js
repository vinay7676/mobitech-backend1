import Cart from '../models/Cart.js';

// Get cart items for a user
export const getCart = async (req, res) => {
  try {
    const { email } = req.params;
    const cart = await Cart.findOne({ userEmail: email });
    if (!cart) return res.status(200).json({ items: [] });
    res.status(200).json({ items: cart.items });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cart' });
  }
};

// Save/update cart items for a user
export const saveCart = async (req, res) => {
  try {
    const { userEmail, items } = req.body;
    if (!userEmail || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Invalid cart data' });
    }

    let cart = await Cart.findOne({ userEmail });
    if (cart) {
      cart.items = items;
    } else {
      cart = new Cart({ userEmail, items });
    }
    await cart.save();
    res.status(200).json({ message: 'Cart saved successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save cart' });
  }
};