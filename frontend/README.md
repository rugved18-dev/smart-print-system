# Smart Print System - Frontend

React-based frontend for the Smart Print System application.

## Setup Instructions

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Variables
Create a `.env` file:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── CommonComponents.jsx       # Reusable UI components
│   │   ├── FileUploadForm.jsx         # Student upload form
│   │   └── ShopkeeperDashboard.jsx    # Shopkeeper dashboard
│   ├── pages/
│   │   ├── UploadPage.jsx             # Upload page
│   │   └── DashboardPage.jsx          # Dashboard page
│   ├── context/
│   │   └── ApiContext.jsx             # API state management
│   ├── App.jsx                        # Main app component
│   ├── main.jsx                       # Entry point
│   └── globals.css                    # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Available Pages

### 1. Home Page
- Role selection (Student / Shopkeeper)
- Feature highlights
- Responsive design

### 2. Student Upload Page
- File upload form
- Print configuration
- Real-time price calculation
- Order submission

### 3. Shopkeeper Dashboard
- View all orders
- Filter by status
- File preview
- Status management
- Auto-refresh

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## Features

✓ Responsive design (mobile, tablet, desktop)
✓ Real-time order tracking
✓ File preview support
✓ Toast notifications
✓ Loading states
✓ Empty states
✓ Status filtering
✓ Auto-refresh dashboard

## Component Details

### CommonComponents
- `Button` - Primary, secondary, danger buttons
- `InputField` - Text input with validation
- `SelectField` - Dropdown select
- `Badge` - Status badges
- `Card` - Glass-morphism cards
- `Spinner` - Loading spinner
- `EmptyState` - Empty state display
- `NotificationCard` - Alert notifications

### FileUploadForm
- File validation (type & size)
- Preview support
- Print configuration options
- Price calculation
- Order submission

### ShopkeeperDashboard
- Order list with filtering
- Status management buttons
- File viewer
- Auto-refresh functionality
- Statistics cards

## API Integration

The frontend communicates with backend APIs:

```
POST /api/orders/upload          - Submit new order
GET /api/orders                  - Get all orders
GET /api/orders/:id              - Get single order
PATCH /api/orders/:id/status     - Update order status
DELETE /api/orders/:id           - Delete order
```

## Styling

Uses Tailwind CSS with custom configuration:
- Primary color: #667eea
- Secondary color: #764ba2
- Glassmorphism effects
- Responsive grid layouts
- Smooth transitions

## Deployment

Ready for deployment on:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service
