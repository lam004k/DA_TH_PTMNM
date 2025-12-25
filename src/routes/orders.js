const express = require('express');
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');

const router = express.Router();

// GET all orders
router.get('/', getAllOrders);

// GET order by ID
router.get('/:id', getOrderById);

// POST create order
router.post('/', createOrder);

// PUT update order
router.put('/:id', updateOrder);

// DELETE cancel order
router.delete('/:id', deleteOrder);

module.exports = router;
