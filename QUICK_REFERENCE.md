# ⚡ Smart Print System - Quick Reference

## 🚀 5-Minute Setup

### Terminal 1: Backend
```bash
cd smart-print-system/backend
npm install
npm run dev
```
✅ Should print: "🚀 Server running on http://localhost:5000"

### Terminal 2: MongoDB
```bash
mongod
```
✅ Should print: "waiting for connections on port 27017"

### Terminal 3: Frontend
```bash
cd smart-print-system/frontend
npm install
npm run dev
```
✅ Should print: "Local: http://localhost:5173"

### Open Browser
🌐 Visit: **http://localhost:5173**

---

## 📌 Important Configuration

### Backend .env (backend/.env)
```
MONGODB_URI=mongodb://localhost:27017/smart-print
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

### Frontend .env (frontend/.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🎯 Complete User Flow

### Student Upload Flow
```
Home Page
    ↓
Click "👤 Student Mode"
    ↓
Upload Page
    ↓
Enter Name + Select File
    ↓
Choose: Copies, Color, Sides
    ↓
See Price Estimate
    ↓
Click "Submit Order"
    ↓
Success! Order ID: [ID]
```

### Shopkeeper Print Flow
```
Home Page
    ↓
Click "👨‍💼 Shopkeeper Mode"
    ↓
Dashboard
    ↓
See All Pending Orders
    ↓
Click 👁️ to View File
    ↓
Click 🖨️ to Print
    ↓
File Opens → Browser Print
    ↓
After Printing:
    ✓ Mark as Printing
    ✓ Mark as Completed
    ✓ Mark as Collected
```

---

## 📊 Price Calculation Formula

```
Total Price = Base Price × Copies

Base Price:
- B&W (bw): ₹2 per page
- Color (color): ₹5 per page

Examples:
- 2 copies B&W: 2 × 2 = ₹4
- 3 copies Color: 5 × 3 = ₹15
- 1 copy B&W: 2 × 1 = ₹2
```

---

## 🔌 Key API Calls

### Create Order
```
POST /api/orders/upload
```
Request Body:
```json
{
  "customerName": "John",
  "fileUrl": "https://...",
  "fileName": "doc.pdf",
  "fileType": "pdf",
  "copies": 2,
  "colorMode": "color",
  "printSide": "double",
  "paperSize": "A4",
  "estimatedPrice": 20
}
```

### Get All Orders
```
GET /api/orders
```

### Update Status
```
PATCH /api/orders/:id/status
Body: { "status": "printing" }
```

---

## 📂 File Locations

### Backend Core
- Server: `backend/server.js`
- Model: `backend/models/PrintOrder.js`
- Controller: `backend/controllers/orderController.js`
- Routes: `backend/routes/orders.js`

### Frontend Core
- Home: `frontend/src/App.jsx`
- Upload Form: `frontend/src/components/FileUploadForm.jsx`
- Dashboard: `frontend/src/components/ShopkeeperDashboard.jsx`
- API: `frontend/src/context/ApiContext.jsx`

### Environment
- Backend: `backend/.env`
- Frontend: `frontend/.env`

---

## ✅ Order Status States

| Status | Color | Description |
|--------|-------|-------------|
| pending | 🟡 Yellow | Waiting to be printed |
| printing | 🔵 Blue | Currently printing |
| completed | 🟢 Green | Printing done |
| collected | 🟣 Purple | Customer collected |

---

## 🎨 UI Component Reference

### Buttons
- `variant="primary"` - Blue (main action)
- `variant="secondary"` - Gray (alternate)
- `variant="danger"` - Red (delete)
- `variant="success"` - Green (positive)

### Sizes
- `size="sm"` - Small
- `size="md"` - Medium (default)
- `size="lg"` - Large

### Usage
```jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

---

## 🔥 Most Important Files

| File | Purpose | Lines |
|------|---------|-------|
| server.js | Start here (backend) | 200 |
| App.jsx | Start here (frontend) | 160 |
| PrintOrder.js | Database schema | 80 |
| FileUploadForm.jsx | Student form | 190 |
| ShopkeeperDashboard.jsx | Order management | 310 |
| ApiContext.jsx | API calls | 130 |

---

## 🐛 Debugging Checklist

- [ ] Is MongoDB running? (`mongod`)
- [ ] Is backend running on 5000? (Check terminal)
- [ ] Is frontend running on 5173? (Check terminal)
- [ ] Are .env files configured?
- [ ] Open DevTools (F12) → Network → Check API calls
- [ ] Check backend logs for errors
- [ ] Check browser console for JS errors

---

## 🎯 Common Actions

### View All Orders
```
Frontend → Shopkeeper Mode → See all in table
API → GET /api/orders
```

### Update Status
```
Frontend → Click status button
API → PATCH /api/orders/[ID]/status
```

### Filter Orders
```
Frontend → Use filter buttons (Pending, Printing, etc)
API → GET /api/orders?status=pending
```

---

## 📝 Test Data

### Sample Customer Names
- John Doe
- Sarah Smith
- Raj Kumar
- Emma Wilson

### Test Files to Upload
- PDF documents
- Word files (.docx)
- Photos (.jpg, .png)
- Scanned images

---

## 🚀 Next Steps After Setup

1. ✅ Verify everything runs
2. ✅ Test upload flow
3. ✅ Test print flow
4. ✅ Check database (MongoDB)
5. ✅ Check API calls (DevTools)
6. ✅ Read full README.md
7. ✅ Explore the code
8. ✅ Customize colors/text
9. ✅ Deploy to production

---

## 🔗 Useful Links

| Resource | URL |
|----------|-----|
| Express Docs | https://expressjs.com |
| Mongoose Docs | https://mongoosejs.com |
| React Docs | https://react.dev |
| Vite Docs | https://vitejs.dev |
| Tailwind Docs | https://tailwindcss.com |
| Cloudinary Docs | https://cloudinary.com/docs |

---

## 💾 Database Connection Strings

### Local MongoDB
```
mongodb://localhost:27017/smart-print
```

### MongoDB Atlas (Cloud)
```
mongodb+srv://username:password@cluster.mongodb.net/smart-print
```

---

## 🎓 Code Structure Tips

### Adding New API Endpoint
1. Create controller function in `orderController.js`
2. Add route in `routes/orders.js`
3. Call from frontend in `ApiContext.jsx`
4. Use in component

### Adding New Form Field
1. Add to schema in `PrintOrder.js`
2. Add input to `FileUploadForm.jsx`
3. Add to API call data
4. Display in `ShopkeeperDashboard.jsx`

### Changing Styling
1. Modify Tailwind classes in components
2. Or edit `globals.css`
3. Or update `tailwind.config.js`

---

## 📞 Getting Help

1. Check terminal for errors
2. Check browser console (F12)
3. Check Network tab (API calls)
4. Read the full README.md
5. Check backend/README.md
6. Check frontend/README.md

---

## 🎉 Success Checklist

✅ Backend running on 5000
✅ Frontend running on 5173
✅ MongoDB connected
✅ Home page loads
✅ Can select Student mode
✅ Can select Shopkeeper mode
✅ Can upload file
✅ Can see price
✅ Can submit order
✅ Can see order in dashboard
✅ Can view file
✅ Can update status

**All green? You're ready to go! 🚀**

---

## 📊 Quick Stats

- **Total Code Files:** 31
- **Total Lines of Code:** ~2,850
- **Components:** 7
- **API Endpoints:** 5
- **Database Collections:** 1
- **Frontend Pages:** 3
- **Time to Learn:** ~2-3 hours
- **Time to Deploy:** ~30 minutes

---

**Happy Printing! 🖨️**

For full documentation, see:
- `/README.md` - Complete guide
- `/SETUP_GUIDE.md` - Step-by-step setup
- `/FILE_STRUCTURE.md` - All files explained
- `/backend/README.md` - Backend docs
- `/frontend/README.md` - Frontend docs
