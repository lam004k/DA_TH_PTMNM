const Order = require('../models/Order');
const Customer = require('../models/Customer');

// Get all orders
const getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    let query = {};

    if (status) query.status = status;

    const skip = (page - 1) * limit;
    const orders = await Order.find(query)
      .populate('customerId')
      .populate('items.productId')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments(query);

    res.json({
      data: orders,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customerId')
      .populate('items.productId');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create order
const createOrder = async (req, res) => {
  try {
    const { customerId, items, shippingAddress, paymentMethod } = req.body;

    if (!customerId || !items || items.length === 0) {
      return res.status(400).json({ error: 'Customer ID and items are required' });
    }

    // Calculate subtotals and total
    let totalPrice = 0;
    items.forEach(item => {
      item.subtotal = item.price * item.quantity;
      totalPrice += item.subtotal;
    });

    const order = new Order({
      customerId,
      items,
      totalPrice,
      shippingAddress,
      paymentMethod,
      status: 'Pending'
    });

    await order.save();

    // Update customer order count and total spent
    await Customer.findByIdAndUpdate(customerId, {
      $inc: { orderCount: 1, totalSpent: totalPrice }
    });

    res.status(201).json({
      message: 'Order created successfully',
      data: order
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update order
const updateOrder = async (req, res) => {
  try {
    const { status, shippingAddress, notes } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status,
        shippingAddress,
        notes
      },
      { new: true, runValidators: true }
    ).populate('customerId');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({
      message: 'Order updated successfully',
      data: order
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete/Cancel order
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Update customer if order was delivered
    if (order.status !== 'Cancelled') {
      await Customer.findByIdAndUpdate(order.customerId, {
        $inc: { orderCount: -1, totalSpent: -order.totalPrice }
      });
    }

    await Order.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Order cancelled successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};
