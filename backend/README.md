# Smart Print System - Backend

Smart Print System Backend API built with Node.js, Express, and MongoDB.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory with:

```
MONGODB_URI=mongodb://localhost:27017/smart-print
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Print Orders

1. **Upload Print Order**
   - POST `/api/orders/upload`
   - Body: JSON with file details and print configuration
   - Returns: Order ID and order details

2. **Get All Orders**
   - GET `/api/orders`
   - Query: `?status=pending` (optional filter)
   - Returns: Array of all orders

3. **Get Order by ID**
   - GET `/api/orders/:id`
   - Returns: Specific order details

4. **Update Order Status**
   - PATCH `/api/orders/:id/status`
   - Body: `{ "status": "printing" }`
   - Valid statuses: pending, printing, completed, collected

5. **Delete Order**
   - DELETE `/api/orders/:id`
   - Returns: Success message

## Project Structure

```
backend/
├── models/
│   └── PrintOrder.js       # MongoDB schema
├── controllers/
│   └── orderController.js  # Business logic
├── routes/
│   └── orders.js          # API routes
├── middleware/
│   └── upload.js          # File upload handler
├── server.js              # Entry point
├── package.json
└── .env                   # Environment variables
```

## Database Schema

```javascript
{
  customerName: String,
  fileUrl: String,
  fileName: String,
  fileType: String (pdf|docx|jpg|jpeg|png),
  copies: Number,
  colorMode: String (bw|color),
  printSide: String (single|double),
  paperSize: String (A4),
  estimatedPrice: Number,
  status: String (pending|printing|completed|collected),
  createdAt: Date,
  updatedAt: Date
}
```

## Example API Calls

### Upload Print Order
```bash
curl -X POST http://localhost:5000/api/orders/upload \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "fileUrl": "https://example.com/file.pdf",
    "fileName": "document.pdf",
    "fileType": "pdf",
    "copies": 2,
    "colorMode": "bw",
    "printSide": "single",
    "paperSize": "A4",
    "estimatedPrice": 10
  }'
```

### Get All Orders
```bash
curl http://localhost:5000/api/orders
```

### Update Order Status
```bash
curl -X PATCH http://localhost:5000/api/orders/[ORDER_ID]/status \
  -H "Content-Type: application/json" \
  -d '{ "status": "printing" }'
```
