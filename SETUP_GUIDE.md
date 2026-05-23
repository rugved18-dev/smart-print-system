# 🚀 Smart Print System - Quick Setup Guide

Complete MERN Application for Print Order Management

---

## 📦 What Was Created

### Backend (Node.js + Express + MongoDB)
```
backend/
├── server.js              ← Main server file
├── package.json           ← Dependencies
├── .env                   ← Environment variables
├── models/
│   └── PrintOrder.js      ← Database schema
├── controllers/
│   └── orderController.js ← CRUD operations
├── routes/
│   └── orders.js          ← API routes
└── middleware/
    └── upload.js          ← File upload handler
```

**Key Files:**
- `server.js` - Express server setup with MongoDB connection
- `PrintOrder.js` - Mongoose schema for orders
- `orderController.js` - 5 main controllers (create, read, update, delete)
- `orders.js` - REST API routes

### Frontend (React + Vite + Tailwind)
```
frontend/
├── src/
│   ├── components/
│   │   ├── CommonComponents.jsx       ← UI components (Button, Card, etc)
│   │   ├── FileUploadForm.jsx         ← Student upload form
│   │   └── ShopkeeperDashboard.jsx    ← Order management dashboard
│   ├── pages/
│   │   ├── UploadPage.jsx             ← Upload interface
│   │   └── DashboardPage.jsx          ← Dashboard wrapper
│   ├── context/
│   │   └── ApiContext.jsx             ← API state management
│   └── App.jsx                        ← Main app (home page)
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

**Key Files:**
- `App.jsx` - Home page with role selection
- `FileUploadForm.jsx` - Student upload with validation
- `ShopkeeperDashboard.jsx` - Order management with real-time updates
- `ApiContext.jsx` - Centralized API calls

---

## ⚡ Step-by-Step Setup

### Step 1: Install Backend Dependencies
```bash
cd smart-print-system/backend
npm install
```

### Step 2: Setup Backend Environment (.env)
Create `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/smart-print
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
NODE_ENV=development
```

**Note:** If you don't have Cloudinary account yet:
1. Sign up at https://cloudinary.com (free tier available)
2. Get your Cloud Name, API Key, and API Secret from dashboard
3. Add them to `.env`

### Step 3: Start MongoDB
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
# or
mongod
```

### Step 4: Start Backend Server
```bash
cd backend
npm run dev
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
📝 API Base: http://localhost:5000/api
```

### Step 5: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 6: Setup Frontend Environment (.env)
Create `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 7: Start Frontend Development Server
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### Step 8: Open in Browser
Visit: **http://localhost:5173**

---

## 🎯 How to Use

### Student Mode (Upload)
1. Click "👤 Student Mode" on home page
2. Enter your name
3. Upload file (PDF, DOCX, JPG, PNG)
4. Select:
   - Number of copies (1-999)
   - Color mode (B&W or Color)
   - Print side (Single or Double)
5. View estimated price
6. Click "✓ Submit Print Order"
7. Get order ID in success message

### Shopkeeper Mode (Dashboard)
1. Click "👨‍💼 Shopkeeper Mode" on home page
2. View all pending orders
3. Filter by status using buttons
4. For each order:
   - Click 👁️ to preview file
   - Click 🖨️ to print (opens file + browser print)
   - Click ✓ to mark as completed
   - Click ⬇️ to mark as collected

---

## 📊 Database Schema

```javascript
PrintOrder {
  _id: ObjectId,
  customerName: "John Doe",
  fileName: "document.pdf",
  fileUrl: "https://cloudinary.com/...",
  fileType: "pdf",
  copies: 2,
  colorMode: "color",           // "bw" or "color"
  printSide: "double",          // "single" or "double"
  paperSize: "A4",
  estimatedPrice: 20,
  status: "pending",            // pending|printing|completed|collected
  createdAt: "2024-01-20...",
  updatedAt: "2024-01-20..."
}
```

---

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/orders/upload` | Create order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders?status=pending` | Filter orders |
| GET | `/api/orders/:id` | Get single order |
| PATCH | `/api/orders/:id/status` | Update status |
| DELETE | `/api/orders/:id` | Delete order |

---

## 🎨 Price Calculation

```
Base Price (per page):
- Black & White: ₹2
- Color: ₹5

Total = Base Price × Copies

Example:
- 2 copies, B&W: 2 × 2 = ₹4
- 3 copies, Color: 5 × 3 = ₹15
```

---

## 📝 Order Status Flow

```
pending → printing → completed → collected
         ↓           ↓            ↓
      (Click Print) (Done Print) (Handover)
```

---

## ✅ Features Implemented

### Backend
✓ Express server with CORS
✓ MongoDB connection with Mongoose
✓ RESTful API with 5 endpoints
✓ File upload middleware
✓ Input validation
✓ Error handling
✓ Status management
✓ Cloudinary integration (ready)

### Frontend
✓ React hooks for state management
✓ Context API for API calls
✓ File upload with validation
✓ Real-time price calculation
✓ Order table with filtering
✓ Status badges and icons
✓ Loading states & spinners
✓ Empty states
✓ Toast notifications
✓ Responsive design (mobile-first)
✓ Glassmorphism UI
✓ Auto-refresh dashboard

---

## 🔍 Testing the Flow

### Test Upload
1. Go to Student mode
2. Name: "Test Student"
3. Upload any file
4. Copies: 2
5. Color: Color
6. Submit → Should show Order ID

### Test Dashboard
1. Go to Shopkeeper mode
2. Should see the uploaded order in pending
3. Click View → Opens file
4. Click Print → Status changes to printing
5. Click Complete → Status changes to completed
6. Click Collected → Status changes to collected
7. Use filters to view orders by status

---

## 📂 File Organization

```
smart-print-system/
├── backend/           ← Node.js server
│   ├── models/       ← Database schemas
│   ├── controllers/  ← Business logic
│   ├── routes/       ← API endpoints
│   └── middleware/   ← Custom middleware
├── frontend/         ← React app
│   ├── src/
│   │   ├── components/  ← Reusable UI
│   │   ├── pages/       ← Page components
│   │   ├── context/     ← State management
│   │   └── App.jsx      ← Main app
│   └── index.html
└── README.md         ← Full documentation
```

---

## 🚨 Common Issues & Solutions

### Issue: MongoDB connection failed
**Solution:**
```bash
# Make sure MongoDB is running
mongod
```

### Issue: CORS error from frontend
**Solution:**
- Verify backend is running on port 5000
- Check `.env` files are correct
- Refresh browser cache (Ctrl+Shift+Delete)

### Issue: Files not uploading
**Solution:**
- Check Cloudinary credentials in backend `.env`
- Verify file size < 10MB
- Check browser console for error messages

### Issue: Dashboard not showing orders
**Solution:**
- Make sure backend is running
- Check browser Network tab in DevTools
- Verify `.env` in frontend is correct

---

## 🏗️ Project Architecture

```
Frontend (React)
    ↓ HTTP/REST
Backend (Express)
    ↓ Mongoose ODM
Database (MongoDB)
    ↓
File Storage (Cloudinary)
```

**Data Flow:**
1. Student uploads file via Frontend
2. Frontend sends order data to Backend API
3. Backend stores in MongoDB
4. File stored on Cloudinary (ready for integration)
5. Shopkeeper sees order in Dashboard
6. Dashboard auto-refreshes every 10s
7. Shopkeeper updates status via API
8. Frontend reflects status change

---

## 🎓 Key Concepts Used

1. **React Hooks** - useState for local state
2. **Context API** - Global API state management
3. **Express Middleware** - CORS, body parser, file upload
4. **Mongoose Schemas** - Data validation & structure
5. **REST API** - Standard HTTP methods
6. **Tailwind CSS** - Utility-first styling
7. **Vite** - Fast development server
8. **Environment Variables** - Configuration management

---

## 📦 Production Checklist

- [ ] Add authentication (JWT or session)
- [ ] Add payment gateway integration
- [ ] Add email notifications
- [ ] Implement rate limiting
- [ ] Add comprehensive logging
- [ ] Use HTTPS/SSL
- [ ] Add input sanitization
- [ ] Setup database backups
- [ ] Add monitoring/analytics
- [ ] Performance optimization

---

## 🎯 Next Steps

1. ✅ Run the application locally
2. ✅ Test the complete flow
3. ✅ Customize colors/branding
4. ✅ Add more print options if needed
5. ✅ Deploy to production
6. ✅ Add authentication if needed
7. ✅ Integrate payment system

---

## 💡 Tips

- Use browser DevTools (F12) to check API calls
- Check server logs for errors
- Use React DevTools extension for debugging
- Test on mobile using `http://[your-ip]:5173`
- Keep `.env` files secure (add to `.gitignore`)

---

## 📞 Support

Check individual README files:
- `backend/README.md` - Backend documentation
- `frontend/README.md` - Frontend documentation

---

**Happy Printing! 🖨️**

Start with: `npm run dev` in both folders!
