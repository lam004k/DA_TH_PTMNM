const express = require('express');
const {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

const router = express.Router();

// GET all customers
router.get('/', getAllCustomers);

// GET customer by ID with orders
router.get('/:id', getCustomerById);

// POST create customer
router.post('/', createCustomer);

// PUT update customer
router.put('/:id', updateCustomer);

// DELETE customer
router.delete('/:id', deleteCustomer);

module.exports = router;
