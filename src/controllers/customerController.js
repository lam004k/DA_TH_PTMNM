const Customer = require('../models/Customer');
const Order = require('../models/Order');

// Get all customers
const getAllCustomers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const customers = await Customer.find(query)
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Customer.countDocuments(query);

    res.json({
      data: customers,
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

// Get customer by ID with order history
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Get customer's orders
    const orders = await Order.find({ customerId: req.params.id }).sort({ createdAt: -1 });

    res.json({
      ...customer.toObject(),
      orders
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create customer
const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, address, city, postalCode, country } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required' });
    }

    // Check if customer already exists
    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Customer with this email already exists' });
    }

    const customer = new Customer({
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      country
    });

    await customer.save();

    res.status(201).json({
      message: 'Customer created successfully',
      data: customer
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update customer
const updateCustomer = async (req, res) => {
  try {
    const { name, email, phone, address, city, postalCode, country, notes } = req.body;

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        address,
        city,
        postalCode,
        country,
        notes
      },
      { new: true, runValidators: true }
    );

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({
      message: 'Customer updated successfully',
      data: customer
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete customer
const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Delete associated orders
    await Order.deleteMany({ customerId: req.params.id });

    res.json({
      message: 'Customer deleted successfully',
      data: customer
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
  };

  module.exports = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer
  };
