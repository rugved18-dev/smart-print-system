# Quick Testing Guide - Preview/Print Fix

## 🚀 Getting Started

### Prerequisites
- Backend running: `npm run dev` (port 5000)
- Frontend running: `npm run dev` (port 5173)
- MongoDB connected
- No errors in console

---

## 📝 Step-by-Step Testing

### Step 1: Upload a File
1. Go to **Upload Page**
2. Enter Customer Name: `Test User`
3. Select a PDF file (or any supported file type)
4. Set Print Options:
   - Copies: 1
   - Color Mode: B&W
   - Print Side: Single
5. Click **Submit Print Order**
6. **Check Browser Console:**
   ```
   📤 Submitting print order with file: {
     orderData: {...},
     fileName: "document.pdf",
     fileSize: 12345
   }
   ✅ Order created successfully: {...}
   ```

---

### Step 2: View Preview/File
1. Go to **Dashboard**
2. Find the order you just uploaded
3. Click the **👁️ Eye icon** (View File)
4. **Check Browser Console:**
   ```
   👁️ Preview button clicked
   📋 Order Object: { _id: "...", customerName: "Test User", ... }
   📁 File URL: /uploads/1234567890-abc123-document.pdf
   📄 File Type: pdf
   🔗 Full URL to open: http://localhost:5000/uploads/1234567890-abc123-document.pdf
   🌐 Opening file in new tab...
   ```
5. **Expected:** File opens in a new tab (not a 404 error or placeholder)

---

### Step 3: Test Print Button
1. Return to **Dashboard**
2. Find a **PENDING** order
3. Click the **🖨️ Printer icon** (Print)
4. **Check Browser Console:**
   ```
   🖨️ Print button clicked
   📋 Order Object: {...}
   📁 File URL: /uploads/1234567890-abc123-document.pdf
   📄 File Type: pdf
   🔗 Full URL to open: http://localhost:5000/uploads/1234567890-abc123-document.pdf
   🌐 Opening file in new tab for printing...
   ⏳ Updating order status to "printing"...
   ✅ Status updated to Printing
   ```
5. **Expected:** 
   - File opens in new tab
   - Order status changes to **PRINTING** ✅
   - Toast shows: "Status updated to Printing"

---

### Step 4: Test Different File Types

#### Test PDF File
- Upload a PDF file
- Click Preview → Should open in browser
- Click Print → Should open in browser for printing

#### Test DOCX File
- Upload a DOCX file
- Click Preview → Should **download** file
- Toast: "DOCX file downloaded. Open with Microsoft Word to print."
- Click Print → Should **download** file
- Toast: "DOCX file downloaded. Open with Microsoft Word to print."

#### Test Image (JPG/PNG)
- Upload a JPG or PNG image
- Click Preview → Should display image in new tab
- Click Print → Should display image in new tab

---

## 🐛 Debugging

### Check if Files are Being Saved
```bash
# Windows PowerShell
ls "backend\uploads"

# Or in File Explorer
Navigate to: smart-print-system\backend\uploads
```

### Check Backend Logs
Look at terminal running `npm run dev` in backend folder:
```
✅ File uploaded successfully: 1234567890-abc123-document.pdf
✅ Print order created: 64a1b2c3d4e5f6g7h8i9j0k1
📁 File URL: /uploads/1234567890-abc123-document.pdf
```

### Check Network Requests
1. Open **Developer Tools** (F12)
2. Go to **Network** tab
3. Upload a file
4. Look for:
   - POST request to `/api/orders/upload` → Should return 201 with order data
   - File should have `fileUrl: "/uploads/..."`

5. Click View/Print:
   - Check Network tab → Should see GET request to `/uploads/filename`
   - Response Status: **200** (not 404)

---

## ✅ Success Checklist

- [ ] File uploads without error
- [ ] Console shows "Order created successfully"
- [ ] Dashboard shows the order
- [ ] Click Preview → File opens (no 404)
- [ ] Click Print → File opens and status changes to PRINTING
- [ ] PDF opens in browser
- [ ] DOCX downloads (not opens)
- [ ] Images display correctly
- [ ] All console logs appear with correct file paths
- [ ] No "placeholder.com" URLs in console or network requests
- [ ] No broken links in browser

---

## ❌ Common Issues & Fixes

### Issue: "File URL is invalid or missing"
**Problem:** fileUrl is null or empty in order
**Fix:**
1. Check backend logs for upload errors
2. Verify `/uploads` folder exists
3. Check if `express.static('uploads')` is in server.js

### Issue: 404 Error when clicking Preview
**Problem:** File not found at `/uploads/filename`
**Fix:**
1. Check if file actually exists: `backend\uploads\filename`
2. Verify backend is running on port 5000
3. Check console for full URL: Should be `http://localhost:5000/uploads/filename`

### Issue: Console shows "undefined" or wrong fileUrl
**Problem:** File path not passed correctly
**Fix:**
1. Check API response includes `fileUrl` field
2. Verify order object is passed to handleViewFile
3. Look for FormData append errors in console

### Issue: Form submission fails
**Problem:** File upload rejected
**Fix:**
1. Check file size < 10MB
2. Verify file type is supported (pdf, docx, jpg, jpeg, png)
3. Check backend error logs
4. Verify backend is running

---

## 📊 Expected Network Requests

### Upload Request
```
POST /api/orders/upload
Headers:
  - Content-Type: multipart/form-data (auto-set by browser)
  
Form Data:
  - file: [File object]
  - customerName: "Test User"
  - fileName: "document.pdf"
  - fileType: "pdf"
  - copies: 1
  - colorMode: "bw"
  - printSide: "single"
  - paperSize: "A4"
  - estimatedPrice: 2

Response (201):
{
  "success": true,
  "message": "Print order created successfully",
  "orderId": "64a1b2c3d4e5f6g7h8i9j0k1",
  "fileUrl": "/uploads/1234567890-abc123-document.pdf",
  "order": { ... }
}
```

### View File Request
```
GET /uploads/1234567890-abc123-document.pdf

Response (200):
[File content with appropriate MIME type]
```

---

## 🎯 After Testing

Once all tests pass:
1. ✅ Delete test files from `/uploads` folder (optional)
2. ✅ Commit changes to git
3. ✅ Share FIXES_APPLIED.md documentation with team

---

**Last Updated:** May 23, 2026
**Status:** All Fixes Applied and Ready for Testing
