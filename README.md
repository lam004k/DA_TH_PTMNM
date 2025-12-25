# Backend API - Perfume Shop Management System

## 📋 Overview

Backend API được xây dựng với Node.js, Express.js và MongoDB. Cung cấp các API endpoints cho quản lý sản phẩm, đơn hàng, khách hàng và giỏ hàng.

## 🚀 Quick Start

### Cài Đặt Dependencies

```bash
npm install
```

### Chạy Development Server

```bash
npm run dev
```

Server sẽ chạy tại `http://localhost:5000`

## 📂 Cấu Trúc Thư Mục

```
backend/
├── src/
│   ├── models/              # MongoDB schemas
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Customer.js
│   │   └── Cart.js
│   ├── routes/              # API routes
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── customers.js
│   │   └── cart.js
│   ├── controllers/         # Business logic
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── customerController.js
│   │   └── cartController.js
│   ├── middleware/          # Custom middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── config.js            # Configuration
│   ├── server.js            # Server setup
│   └── app.js               # Express app
└── package.json
```

## 🔌 API Endpoints

### Products (Sản Phẩm)

#### Get All Products
```http
GET /api/products?page=1&limit=10&category=Men&search=Gucci
```

**Response:**
```json
{
  "data": [
    {
      "_id": "123",
      "name": "Gucci Guilty",
      "description": "...",
      "price": 75.00,
      "quantity": 50,
      "category": "Men",
      "brand": "Gucci",
      "rating": 4.5,
      "reviews": 10
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

#### Get Product by ID
```http
GET /api/products/:id
```

#### Create Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Gucci Guilty",
  "description": "Classic perfume for men",
  "price": 75.00,
  "quantity": 100,
  "category": "Men",
  "brand": "Gucci",
  "image": "url-to-image"
}
```

#### Update Product
```http
PUT /api/products/:id
Content-Type: application/json

{
  "price": 80.00,
  "quantity": 95
}
```

#### Delete Product
```http
DELETE /api/products/:id
```

---

### Orders (Đơn Hàng)

#### Get All Orders
```http
GET /api/orders?page=1&limit=10&status=Pending
```

#### Get Order by ID
```http
GET /api/orders/:id
```

#### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "customerId": "customer-id",
  "items": [
    {
      "productId": "product-id",
      "quantity": 2,
      "price": 75.00
    }
  ],
  "shippingAddress": "123 Main St, City",
  "paymentMethod": "Cash on Delivery"
}
```

#### Update Order
```http
PUT /api/orders/:id
Content-Type: application/json

{
  "status": "Shipped"
}
```

#### Cancel Order
```http
DELETE /api/orders/:id
```

---

### Customers (Khách Hàng)

#### Get All Customers
```http
GET /api/customers?page=1&limit=10&search=John
```

#### Get Customer by ID
```http
GET /api/customers/:id
```

#### Create Customer
```http
POST /api/customers
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "0123456789",
  "address": "123 Main St",
  "city": "Ho Chi Minh",
  "postalCode": "70000",
  "country": "Vietnam"
}
```

#### Update Customer
```http
PUT /api/customers/:id
Content-Type: application/json

{
  "phone": "0987654321"
}
```

#### Delete Customer
```http
DELETE /api/customers/:id
```

---

### Cart (Giỏ Hàng)

#### Get Cart
```http
GET /api/cart?customerId=customer-id
```

#### Add to Cart
```http
POST /api/cart/add
Content-Type: application/json

{
  "customerId": "customer-id",
  "productId": "product-id",
  "quantity": 2
}
```

#### Update Cart Item
```http
PUT /api/cart/update
Content-Type: application/json

{
  "customerId": "customer-id",
  "productId": "product-id",
  "quantity": 3
}
```

#### Remove from Cart
```http
DELETE /api/cart/remove
Content-Type: application/json

{
  "customerId": "customer-id",
  "productId": "product-id"
}
```

#### Clear Cart
```http
DELETE /api/cart/clear
Content-Type: application/json

{
  "customerId": "customer-id"
}
```

---

## 🗄️ MongoDB Collections

### Product Collection
```javascript
{
  name: String,
  description: String,
  price: Number,
  quantity: Number,
  category: String,
  brand: String,
  image: String,
  rating: Number,
  reviews: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Collection
```javascript
{
  orderNumber: String,
  customerId: ObjectId,
  items: [{
    productId: ObjectId,
    productName: String,
    quantity: Number,
    price: Number,
    subtotal: Number
  }],
  totalPrice: Number,
  status: String,
  shippingAddress: String,
  paymentMethod: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Customer Collection
```javascript
{
  name: String,
  email: String,
  phone: String,
  address: String,
  city: String,
  postalCode: String,
  country: String,
  totalSpent: Number,
  orderCount: Number,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection
```javascript
{
  customerId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number,
    productName: String
  }],
  totalQuantity: Number,
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Environment Variables

Tạo file `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/perfume_shop
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **dotenv** - Environment variables
- **cors** - Cross-origin requests
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **express-validator** - Request validation
- **multer** - File upload

## 🧪 Testing

```bash
npm test
```

## 🚀 Production Deployment

```bash
npm start
```

## 📝 Notes

- Tất cả API endpoints đều hỗ trợ JSON
- Responses luôn trong format JSON
- Error responses có status code thích hợp
- Pagination hỗ trợ `page` và `limit` parameters
- Search hỗ trợ regex pattern matching

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

MIT License
