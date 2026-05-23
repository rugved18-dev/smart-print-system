# Smart Print System - Full MERN Application

A complete, production-like MERN stack application for managing print orders. Students upload documents, shopkeepers manage and print them.

**Tech Stack:**
- Frontend: React.js + Vite + Tailwind CSS
- Backend: Node.js + Express.js  
- Database: MongoDB
- File Storage: Cloudinary (file URLs via backend)
- State Management: React Context
- API: REST

---

## 📁 Project Structure

```
smart-print-system/
├── backend/                          # Node.js + Express server
│   ├── models/
│   │   └── PrintOrder.js            # MongoDB schema
│   ├── controllers/
│   │   └── orderController.js       # Business logic (CRUD)
│   ├── routes/
│   │   └── orders.js                # API routes
│   ├── middleware/
│   │   └── upload.js                # File upload handler
│   ├── server.js                    # Main server file
│   ├── package.json
│   ├── .env                         # Environment variables
│   └── README.md
│
├── frontend/                         # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── CommonComponents.jsx      # Reusable UI
│   │   │   ├── FileUploadForm.jsx        # Student form
│   │   │   └── ShopkeeperDashboard.jsx   # Shopkeeper view
│   │   ├── pages/
│   │   │   ├── UploadPage.jsx           # Upload page
│   │   │   └── DashboardPage.jsx        # Dashboard page
│   │   ├── context/
│   │   │   └── ApiContext.jsx           # API management
│   │   ├── App.jsx                      # Main app
│   │   ├── main.jsx                     # Entry point
│   │   └── globals.css                  # Styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
└── README.md (this file)
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend**
```bash
cd backend
npm install
```

2. **Configure environment** (`.env`)
```
MONGODB_URI=mongodb://localhost:27017/smart-print
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
NODE_ENV=development
```

3. **Start MongoDB** (if local)
```bash
mongod
```

4. **Start backend server**
```bash
npm run dev    # Development
npm start      # Production
```

Server runs on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend**
```bash
cd frontend
npm install
```

2. **Configure environment** (`.env`)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

3. **Start development server**
```bash
npm run dev
```

App runs on: `http://localhost:5173`

---

## 📊 Database Schema

### PrintOrder Collection

```javascript
{
  _id: ObjectId,
  customerName: String,        // Student name
  fileUrl: String,             // Cloudinary URL
  fileName: String,            // Original filename
  fileType: String,            // pdf|docx|jpg|jpeg|png
  copies: Number,              // 1-999
  colorMode: String,           // "bw" or "color"
  printSide: String,           // "single" or "double"
  paperSize: String,           // "A4"
  estimatedPrice: Number,      // Calculated price
  status: String,              // pending|printing|completed|collected
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Endpoints

### Orders Management

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/orders/upload` | Create print order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders?status=pending` | Filter by status |
| GET | `/api/orders/:id` | Get single order |
| PATCH | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id` | Delete order |

### Example Requests

**Upload Order:**
```bash
curl -X POST http://localhost:5000/api/orders/upload \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "fileUrl": "https://cloudinary.url/file.pdf",
    "fileName": "document.pdf",
    "fileType": "pdf",
    "copies": 2,
    "colorMode": "color",
    "printSide": "double",
    "paperSize": "A4",
    "estimatedPrice": 20
  }'
```

**Get All Orders:**
```bash
curl http://localhost:5000/api/orders
```

**Update Status:**
```bash
curl -X PATCH http://localhost:5000/api/orders/[ORDER_ID]/status \
  -H "Content-Type: application/json" \
  -d '{"status": "printing"}'
```

---

## 💡 Key Features

### Student Mode
✓ Upload PDF, DOCX, JPG, PNG files  
✓ Choose color mode (B&W / Color)  
✓ Select print sides (Single / Double)  
✓ Real-time price calculation  
✓ Submit print request with order ID  
✓ View confirmation message  

### Shopkeeper Mode
✓ View all pending orders  
✓ Filter orders by status  
✓ View file preview  
✓ Print using browser print dialog  
✓ Update order status (pending → printing → completed → collected)  
✓ Auto-refresh dashboard  
✓ View order details and timestamps  

---

## 📋 User Flow

### Upload Flow (Student)
1. Student visits app → Selects "Student Mode"
2. Fills customer name
3. Uploads file (PDF/DOCX/JPG/PNG)
4. Selects copies, color mode, print side
5. Views estimated price
6. Submits order
7. Receives success message with Order ID

### Print Flow (Shopkeeper)
1. Shopkeeper visits app → Selects "Shopkeeper Mode"
2. Views all pending orders in dashboard
3. Clicks "View" to preview file
4. Clicks "Print" button
5. File opens in browser
6. Browser print dialog appears
7. Shopkeeper prints document
8. Clicks "Mark as Printing"
9. After completion, clicks "Mark as Completed"
10. After handover, clicks "Mark as Collected"

---

## 🎨 UI Components

### Common Components (`CommonComponents.jsx`)
- `Button` - Primary/secondary/danger/success variants
- `InputField` - Text input with validation
- `SelectField` - Dropdown selector
- `Badge` - Status badges
- `Card` - Glassmorphism cards
- `Spinner` - Loading indicator
- `EmptyState` - No data display
- `NotificationCard` - Alert messages

### Features Components
- `FileUploadForm` - Student upload form with validation
- `ShopkeeperDashboard` - Orders table with actions

### Pages
- `UploadPage` - Role selection & upload interface
- `DashboardPage` - Shopkeeper dashboard wrapper

---

## ⚙️ Configuration

### Backend Configuration (server.js)
- CORS enabled for frontend communication
- File upload middleware (express-fileupload)
- Cloudinary integration for file storage
- MongoDB connection
- REST API routes
- Error handling middleware

### Frontend Configuration (vite.config.js)
- API proxy to backend
- React Fast Refresh
- Tailwind CSS integration
- Auto-import for common components

### Tailwind Configuration
- Custom colors (primary, secondary, success, warning, danger)
- Glassmorphism effects
- Responsive design utilities

---

## 🔐 Security Considerations

- File type validation (whitelist)
- File size limit (10MB)
- Input sanitization
- MongoDB injection protection via Mongoose
- CORS configured
- Error messages don't expose sensitive info

---

## 📦 Dependencies

### Backend
```
express@4.18.2
mongoose@7.0.0
cors@2.8.5
dotenv@16.0.3
cloudinary@1.40.0
express-fileupload@1.5.0
nodemon@3.0.1 (dev)
```

### Frontend
```
react@18.2.0
react-dom@18.2.0
react-hot-toast@2.4.1
lucide-react@0.263.1
vite@4.4.5 (dev)
tailwindcss@3.3.5 (dev)
```

---

## 🚢 Deployment

### Backend Deployment Options
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

### Frontend Deployment Options
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Cloudflare Pages

### Environment Setup for Production
- Set `NODE_ENV=production`
- Update `MONGODB_URI` to production database
- Update Cloudinary credentials
- Update CORS origins
- Set secure cookie flags

---

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- Verify IP whitelist (if using MongoDB Atlas)

**File Upload Fails**
- Check Cloudinary credentials in `.env`
- Verify file size < 10MB
- Check file type is supported

**CORS Errors**
- Ensure frontend URL is in CORS origins
- Check `Access-Control-Allow-Origin` headers

### Frontend Issues

**API Calls Not Working**
- Verify backend is running on port 5000
- Check `VITE_API_BASE_URL` in `.env`
- Open browser DevTools → Network tab to inspect requests

**Styling Issues**
- Clear browser cache (Ctrl+Shift+Delete)
- Run `npm run build` and check output

---

## 📚 Learning Resources

- Express.js: https://expressjs.com
- Mongoose: https://mongoosejs.com
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Cloudinary: https://cloudinary.com/documentation

---

## 📝 Notes

- This is a **demo application** - production deployment needs additional features:
  - Authentication & authorization
  - Payment gateway integration
  - Email notifications
  - File encryption
  - Rate limiting
  - Comprehensive error logging

- For production:
  - Use environment-specific configs
  - Add request validation middleware
  - Implement comprehensive error handling
  - Add comprehensive logging
  - Use API versioning

---

## 📄 License

MIT

---

## 👥 Support

For issues or questions, check the individual README.md files in backend/ and frontend/ directories.

**Happy Printing! 🖨️**
