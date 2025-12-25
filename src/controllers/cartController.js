const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get cart
const getCart = async (req, res) => {
  try {
    const { customerId } = req.query;

    if (!customerId) {
      return res.status(400).json({ error: 'Customer ID is required' });
    }

    let cart = await Cart.findOne({ customerId }).populate('items.productId');

    if (!cart) {
      cart = new Cart({ customerId, items: [] });
      await cart.save();
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const { customerId, productId, quantity } = req.body;

    if (!customerId || !productId || !quantity) {
      return res.status(400).json({ error: 'Customer ID, product ID, and quantity are required' });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check stock
    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    let cart = await Cart.findOne({ customerId });

    if (!cart) {
      cart = new Cart({ customerId, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(item => item.productId.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        quantity,
        price: product.price,
        productName: product.name
      });
    }

    await cart.save();

    res.json({
      message: 'Item added to cart',
      data: cart
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
  try {
    const { customerId, productId, quantity } = req.body;

    if (!customerId || !productId || !quantity) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (quantity <= 0) {
      return res.status(400).json({ error: 'Quantity must be greater than 0' });
    }

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = cart.items.find(item => item.productId.toString() === productId);

    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    // Check product stock
    const product = await Product.findById(productId);
    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    item.quantity = quantity;

    await cart.save();

    res.json({
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const { customerId, productId } = req.body;

    if (!customerId || !productId) {
      return res.status(400).json({ error: 'Customer ID and product ID are required' });
    }

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);

    await cart.save();

    res.json({
      message: 'Item removed from cart',
      data: cart
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const { customerId } = req.body;

    if (!customerId) {
      return res.status(400).json({ error: 'Customer ID is required' });
    }

    const cart = await Cart.findOne({ customerId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = [];

    await cart.save();

    res.json({
      message: 'Cart cleared',
      data: cart
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
