const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');

const router = express.Router();

// GET cart
router.get('/', getCart);

// POST add to cart
router.post('/add', addToCart);

// PUT update cart item
router.put('/update', updateCartItem);

// DELETE remove from cart
router.delete('/remove', removeFromCart);

// DELETE clear cart
router.delete('/clear', clearCart);

module.exports = router;
