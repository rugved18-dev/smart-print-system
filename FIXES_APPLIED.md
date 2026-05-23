# Preview/Print Button Fixes - Applied Changes

## Summary
Fixed the Preview/View and Print button functionality by implementing proper file upload handling, static file serving, and debugging logs.

---

## Changes Applied

### 1. ✅ Backend - server.js
**Added Express static middleware to serve uploaded files:**
```javascript
// Serve uploaded files as static assets
app.use('/uploads', express.static('uploads'))
```

**Location:** [server.js](server.js#L17)

**Impact:** 
- Files uploaded to `/uploads` folder are now publicly accessible
- Frontend can access files via `http://localhost:5000/uploads/filename`
- Removes dependency on placeholder URLs

---

### 2. ✅ Backend - orderController.js  
**Enhanced upload handler with actual file save logic:**

**Changes:**
- ✅ Import `fs`, `path`, and `fileURLToPath` for file system operations
- ✅ Auto-create `/uploads` directory if it doesn't exist
- ✅ Process uploaded files from `req.files.file`
- ✅ Generate unique filenames with timestamp + random string
- ✅ Save file to `/uploads` folder using `uploadedFile.mv()`
- ✅ Generate correct fileUrl: `/uploads/{filename}`
- ✅ Add debug console logs for tracking
- ✅ Validate file types (pdf, docx, jpg, jpeg, png)
- ✅ Return fileUrl in response

**Database Schema:**
```javascript
{
  customerName: String,
  fileName: String,           // Original filename
  fileUrl: String,            // Path like "/uploads/timestamp-random-name.pdf"
  fileType: String,           // "pdf", "docx", "jpg", etc.
  copies: Number,
  colorMode: String,
  printSide: String,
  paperSize: String,
  estimatedPrice: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Location:** [orderController.js](orderController.js#L1-L115)

---

### 3. ✅ Frontend - ApiContext.jsx
**Updated submitPrintOrder to support FormData file uploads:**

**Changes:**
- ✅ Accept `file` parameter as second argument
- ✅ Use `FormData` instead of JSON for multipart file uploads
- ✅ Append file to FormData: `formData.append('file', file)`
- ✅ Append all order fields to FormData
- ✅ Don't set Content-Type header (browser sets it with boundary)
- ✅ Send FormData in POST body

**Signature:**
```javascript
submitPrintOrder(orderData, file) // file is optional
```

**Location:** [ApiContext.jsx](src/context/ApiContext.jsx#L54-L84)

---

### 4. ✅ Frontend - FileUploadForm.jsx
**Removed placeholder URL, use actual file upload:**

**Changes:**
- ✅ Removed fake URL: `https://placeholder.com/file/${file.name}`
- ✅ Pass `file` object to `submitPrintOrder`
- ✅ Add debug logs for upload tracking
- ✅ Order data now includes `fileName` and `fileType`

**Debug Logs:**
```javascript
console.log('📤 Submitting print order with file:', {
  orderData,
  fileName: file.name,
  fileSize: file.size,
})
```

**Location:** [FileUploadForm.jsx](src/components/FileUploadForm.jsx#L75-L118)

---

### 5. ✅ Frontend - ShopkeeperDashboard.jsx
**Enhanced Preview and Print buttons with debugging and file type handling:**

#### handleViewFile improvements:
- ✅ Accept full `order` object (not just fileUrl)
- ✅ Validate fileUrl exists before opening
- ✅ Handle relative URLs (construct full URL with API base)
- ✅ Special handling for DOCX: Download instead of preview
- ✅ PDF/Images: Open in new tab for preview
- ✅ Comprehensive console logging:
  - `👁️ Preview button clicked`
  - `📋 Order Object: {...}`
  - `📁 File URL: ...`
  - `📄 File Type: ...`
  - `🔗 Full URL to open: ...`

#### handlePrint improvements:
- ✅ Validate fileUrl exists before printing
- ✅ Handle relative URLs (construct full URL with API base)
- ✅ Special handling for DOCX: Download instead of print, show toast
- ✅ PDF/Images: Open in new tab for browser print
- ✅ Update order status to "printing"
- ✅ Comprehensive console logging:
  - `🖨️ Print button clicked`
  - `📋 Order Object: {...}`
  - `📁 File URL: ...`
  - `📄 File Type: ...`
  - `🔗 Full URL to open: ...`
  - `⏳ Updating order status to "printing"...`
  - `✅ Status updated to Printing`

#### Button calls:
- ✅ Changed from `handleViewFile(order.fileUrl)` to `handleViewFile(order)`
- ✅ Pass full order object for file type detection

**Location:** [ShopkeeperDashboard.jsx](src/components/ShopkeeperDashboard.jsx#L42-L110)

---

## Testing Checklist

### ✅ Functional Tests

- [ ] **Upload File**
  - [ ] Select a PDF file and submit
  - [ ] Check browser console for upload logs
  - [ ] File should save in `/uploads` folder
  - [ ] Order appears in dashboard with correct filename

- [ ] **Preview/View PDF**
  - [ ] Click Eye icon on a PDF order
  - [ ] Check console logs (should show file URL and order data)
  - [ ] PDF should open in new browser tab
  - [ ] No broken links or placeholder URLs

- [ ] **Preview/View DOCX**
  - [ ] Click Eye icon on a DOCX order
  - [ ] Check console logs
  - [ ] File should download instead of preview
  - [ ] Toast should show "DOCX file downloaded"

- [ ] **Preview/View Image (JPG/PNG)**
  - [ ] Click Eye icon on an image order
  - [ ] Image should open in new tab

- [ ] **Print PDF**
  - [ ] Click Printer icon on pending PDF order
  - [ ] PDF should open in new tab
  - [ ] Order status should change to "printing"
  - [ ] Console should show all debug logs

- [ ] **Print DOCX**
  - [ ] Click Printer icon on pending DOCX order
  - [ ] File should download
  - [ ] Toast: "DOCX file downloaded. Open with Microsoft Word to print."
  - [ ] Order status should change to "printing"

### ✅ Debug Console Logs

When clicking Preview:
```
👁️ Preview button clicked
📋 Order Object: { _id, customerName, fileUrl, fileType, ... }
📁 File URL: /uploads/1234567890-abc123-document.pdf
📄 File Type: pdf
🔗 Full URL to open: http://localhost:5000/uploads/1234567890-abc123-document.pdf
🌐 Opening file in new tab...
```

When clicking Print:
```
🖨️ Print button clicked
📋 Order Object: { ... }
📁 File URL: /uploads/1234567890-abc123-document.pdf
📄 File Type: pdf
🔗 Full URL to open: http://localhost:5000/uploads/1234567890-abc123-document.pdf
🌐 Opening file in new tab for printing...
⏳ Updating order status to "printing"...
✅ Status updated to Printing
```

---

## File Structure

Backend:
```
smart-print-system/
├── backend/
│   ├── server.js                        ✅ Updated (static middleware)
│   ├── controllers/
│   │   └── orderController.js           ✅ Updated (file upload logic)
│   ├── models/
│   │   └── PrintOrder.js               (No changes)
│   ├── routes/
│   │   └── orders.js                   (No changes)
│   └── uploads/                        ⬅️ AUTO-CREATED by controller
│       └── [uploaded files...]
```

Frontend:
```
smart-print-system/
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── ApiContext.jsx          ✅ Updated (FormData support)
│   │   └── components/
│   │       ├── FileUploadForm.jsx      ✅ Updated (real file upload)
│   │       └── ShopkeeperDashboard.jsx ✅ Updated (debug logs, file type handling)
```

---

## Environment Variables

Make sure your `.env` files are configured:

**Backend (.env):**
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

**Frontend (.env.local):**
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Browser Compatibility

All changes use standard APIs supported in modern browsers:
- ✅ FormData API (IE10+, all modern browsers)
- ✅ window.open() (all browsers)
- ✅ Fetch API (modern browsers)
- ✅ ES6+ features (modern browsers)

---

## Security Notes

1. **File Upload Validation:**
   - File types restricted to: pdf, docx, jpg, jpeg, png
   - File size limit: 10MB (enforced in frontend)
   - Backend re-validates file type

2. **File Serving:**
   - Files served from `/uploads` folder
   - No directory traversal possible (path sanitized by Express)
   - Consider adding authentication/authorization in production

3. **Recommendations for Production:**
   - Add file size limit to Express fileUpload middleware
   - Implement virus scanning for uploaded files
   - Add user authentication to file endpoints
   - Consider CDN or cloud storage (S3, Cloudinary) instead of local file system
   - Add CORS restrictions

---

## Next Steps (Optional Enhancements)

1. **Cloud Storage Integration:**
   - Replace local `/uploads` with Cloudinary
   - Update fileUrl to use `secure_url`

2. **File Validation:**
   - Validate PDF has valid structure
   - Check DOCX file magic bytes
   - Limit to minimum/maximum file sizes

3. **Error Handling:**
   - Retry logic for failed uploads
   - Graceful error messages for users

4. **Performance:**
   - Add compression for large files
   - Implement chunked uploads for files >100MB

---

## Troubleshooting

**Issue:** "File URL is invalid or missing"
- **Solution:** Check if file was uploaded successfully
- **Debug:** Check `/uploads` folder exists
- **Check:** Console logs in FileUploadForm

**Issue:** "Cannot GET /uploads/filename"
- **Solution:** Make sure static middleware is added to server.js
- **Verify:** `app.use('/uploads', express.static('uploads'))` line is present
- **Check:** File actually exists in `/uploads` folder

**Issue:** DOCX file downloads instead of opens in editor
- **Solution:** This is expected behavior (DOCX needs Office/LibreOffice to view)
- **Alternative:** Open with Microsoft Word or Google Docs

**Issue:** Network error when uploading large files
- **Solution:** Increase payload size in Express config
- **Update:** `app.use(express.json({ limit: '50mb' }))`

---

## Rollback Instructions

If you need to revert changes:

1. Restore original [server.js](server.js) (remove static middleware)
2. Restore original [orderController.js](orderController.js) (remove file upload logic)
3. Restore original [ApiContext.jsx](src/context/ApiContext.jsx) (remove FormData support)
4. Restore original [FileUploadForm.jsx](src/components/FileUploadForm.jsx) (use placeholder URL)
5. Restore original [ShopkeeperDashboard.jsx](src/components/ShopkeeperDashboard.jsx) (remove debug logs)

---

## Summary of Requirements Met

✅ **Requirement 1:** Fix file URL generation
- Real fileUrl: `/uploads/<filename>`
- No placeholder.com URLs

✅ **Requirement 2:** Fix backend static serving
- Express static middleware added: `app.use('/uploads', express.static('uploads'))`

✅ **Requirement 3:** Fix preview button
- Opens file in new tab: `window.open(fileUrl, '_blank')`

✅ **Requirement 4:** Fix print button
- PDF/Images: Open in new tab for browser print
- DOCX: Download for offline opening

✅ **Requirement 5:** Remove invalid placeholder URLs
- Removed all placeholder.com references
- Using real uploaded file paths

✅ **Requirement 6:** Add debugging logs
- Console logs for order object, fileUrl, file type
- Tracked at each step: click, validation, open/download

✅ **Requirement 7:** Verify database save logic
- Order saves all required fields
- fileUrl is generated from uploaded file path
- All print config is stored correctly

---

**Date Applied:** May 23, 2026
**Project:** Smart Print System
