# Sweet Shop Management System - Frontend

## 🎨 Overview
A production-ready, elegant frontend for a Sweet Shop Management System built with React, featuring a premium design system with bold & vibrant colors.

## 🏗️ Architecture

### Tech Stack
- **React 19** - Modern UI library
- **React Router v7** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first styling
- **Shadcn/UI** - Premium component library
- **Context API** - State management
- **JWT** - Authentication (stored in localStorage)

### Design System
- **Color Palette**: Premium Jewel Tones
  - Primary: Deep Teal (HSL 200 75% 40%)
  - Accent: Vivid Magenta (HSL 330 80% 50%)
  - Secondary: Warm Gold (HSL 45 95% 55%)
- **Typography**: 
  - Headings: Playfair Display (elegant serif)
  - Body: Inter (clean sans-serif)
- **Effects**: Elegant shadows, smooth transitions, subtle animations

## 📁 Project Structure

```
frontend/src/
├── api/
│   └── axios.js              # Configured axios instance with JWT interceptor
├── auth/
│   ├── Login.js              # Login page with elegant design
│   └── Register.js           # Registration page with validation
├── sweets/
│   ├── SweetList.js          # Sweet collection display with search
│   ├── SweetCard.js          # Individual sweet card with images
│   └── SweetSearch.js        # Search functionality
├── admin/
│   ├── AdminDashboard.js     # Admin overview with stats
│   ├── AddSweet.js           # Add new sweet form
│   └── RestockSweet.js       # Restock existing items
├── components/
│   ├── Navbar.js             # Navigation with user info
│   ├── ProtectedRoute.js     # Auth guards (user & admin)
│   └── ui/                   # Shadcn components (43 components)
├── context/
│   └── AuthContext.js        # Authentication state management
├── utils/
│   └── auth.js               # JWT utilities
├── App.js                    # Main app with routing
├── index.css                 # Design system tokens
└── tailwind.config.js        # Tailwind configuration
```

## 🔐 Authentication Flow

1. **Login/Register** → JWT token received
2. **Token Storage** → Saved in localStorage
3. **Auto-injection** → Axios interceptor adds `Bearer` token to all requests
4. **Token Validation** → JWT decoded to check expiry and extract user data
5. **Protected Routes** → Redirect to login if unauthenticated
6. **Admin Routes** → Additional check for `isAdmin` flag in JWT

### JWT Payload Structure
```javascript
{
  userId: string,
  username: string,
  isAdmin: boolean,
  exp: number,
  iat: number
}
```

## 🎯 Features

### User Features
- ✅ Login & Registration with validation
- ✅ Browse sweet collection
- ✅ Search sweets by name
- ✅ Purchase items (with stock validation)
- ✅ Real-time stock updates
- ✅ Elegant product cards with images

### Admin Features (isAdmin = true)
- ✅ Dashboard with inventory statistics
- ✅ Add new sweets (name, category, price, quantity)
- ✅ Restock existing items
- ✅ Delete sweets
- ✅ Low stock alerts
- ✅ Inventory value calculation

## 🎨 Design Highlights

### Premium Components
- **Gradient Buttons**: Smooth hover effects with glow
- **Glass Cards**: Backdrop blur with elegant shadows
- **Animated Transitions**: Fade-in, slide-up, scale effects
- **Responsive Grid**: 1-4 columns based on screen size
- **Toast Notifications**: Sonner for elegant alerts

### Color Usage
- **Primary Gradient**: Login buttons, CTAs, shop items
- **Accent Gradient**: Registration, admin dashboard
- **Gold Accent**: Premium badges, admin indicators
- **Success/Destructive**: Stock status, validation

## 🔌 API Integration

### Backend API Contract
All API calls are made to: `process.env.REACT_APP_BACKEND_URL`

#### Authentication Endpoints
- `POST /api/auth/register` → Register new user
- `POST /api/auth/login` → Login and receive JWT

#### Sweet Management Endpoints
- `GET /api/sweets` → Get all sweets
- `GET /api/sweets/search?query=...` → Search sweets
- `POST /api/sweets` → Add sweet (Admin only)
- `DELETE /api/sweets/:id` → Delete sweet (Admin only)
- `POST /api/sweets/:id/purchase` → Purchase sweet
- `POST /api/sweets/:id/restock` → Restock sweet (Admin only)

### Sweet Schema
```javascript
{
  _id: string,
  name: string,
  category: string,
  price: number,
  quantity: number
}
```

## 🚀 Running the Application

### Development
```bash
cd /app/frontend
yarn start
```
Runs on: http://localhost:3000

### Build for Production
```bash
yarn build
```
Optimized build in `/build` folder

### Environment Variables
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 🧪 Testing

The frontend has been tested for:
- ✅ Form validation (empty fields, password mismatch)
- ✅ Navigation between pages
- ✅ Responsive design (mobile to desktop)
- ✅ Authentication flow
- ✅ Protected route behavior
- ✅ Admin-only features

## 📝 Code Quality

### Best Practices
- Clean component structure with separation of concerns
- Reusable components with proper prop handling
- Consistent error handling with toast notifications
- Proper loading states for async operations
- Accessible forms with labels and validation
- Mobile-first responsive design

### Styling Approach
- Token-based design system (no hardcoded colors)
- HSL color format for proper Tailwind integration
- Component variants using class-variance-authority
- Semantic naming for colors and effects

## 🎓 Interview-Ready Code

This codebase demonstrates:
- **React Hooks**: useState, useEffect, useContext, custom hooks
- **Context API**: Global auth state management
- **Protected Routes**: HOC pattern for route guards
- **Axios Interceptors**: Request/response middleware
- **JWT Handling**: Token storage, validation, expiry
- **Form Validation**: Client-side validation with feedback
- **Responsive Design**: Mobile-first approach with Tailwind
- **Component Library Integration**: Shadcn/UI best practices

## 🔒 Security Considerations

- JWT stored in localStorage (consider httpOnly cookies for production)
- Token expiry validation on app mount
- Automatic logout on 401 responses
- HTTPS recommended for production
- Environment variables for sensitive data

## 📦 Dependencies

### Core
- react, react-dom, react-router-dom
- axios, jwt-decode
- tailwindcss, @tailwindcss/animate

### UI Components (Shadcn)
- @radix-ui/* (43 primitive components)
- lucide-react (icons)
- sonner (toasts)
- class-variance-authority (variants)

### Development
- craco (config override)
- eslint, prettier
- autoprefixer, postcss

## 🎨 Design Tokens Reference

### Colors (HSL Format)
```css
--primary: 200 75% 40%      /* Deep Teal */
--accent: 330 80% 50%       /* Vivid Magenta */
--secondary: 45 95% 55%     /* Warm Gold */
--background: 210 10% 98%   /* Off-white */
--foreground: 210 12% 18%   /* Charcoal */
```

### Shadows
```css
--shadow-elegant: 0 10px 30px -10px hsl(200 75% 40% / 0.15)
--shadow-premium: 0 20px 40px -15px hsl(200 75% 40% / 0.2)
--shadow-glow: 0 0 40px hsl(330 80% 50% / 0.15)
```

### Border Radius
```css
--radius: 0.75rem
--radius-card: 1rem
--radius-button: 0.5rem
```

## 🌟 Key Features for Demo

1. **Premium Design**: Elegant, sophisticated UI with bold colors
2. **Smooth Animations**: Fade-in, slide-up, hover effects
3. **Responsive Layout**: Works on all screen sizes
4. **Form Validation**: Real-time feedback
5. **Admin Dashboard**: Complete inventory management
6. **Search Functionality**: Fast client-side search
7. **Stock Management**: Visual indicators for stock levels

## 📄 License
This is a frontend prototype for demonstration purposes.

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies**
