# Quick Start Guide

## Project Setup Complete ✅

Your production-ready ERP frontend is ready to use!

## Getting Started

### 1. Start Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### 2. Configure API URL
Edit `.env.local` and set your backend API URL:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

### 3. Login
- Navigate to `/login`
- Use demo credentials: `demo@example.com` / `password123`
- Dashboard will load after successful login

## Project Features

### 🔐 Authentication
- JWT token management with secure storage
- Automatic token refresh in headers
- Session validation on app load
- Logout with token cleanup

### 📊 Dashboard
- **KPI Cards**: Revenue, Orders, Customers, Conversion Rate
- **Sales Chart**: Monthly sales and revenue visualization
- **Transactions Table**: Recent transactions with status

### 🎨 UI Components
- **KPICard**: Displays metrics with growth indicators
- **SalesChart**: Bar chart visualization
- **TransactionsTable**: Data table with filters
- **ErrorFallback**: Error handling with retry
- **Sidebar**: Navigation menu
- **Header**: App header with toggle

### 🔌 API Integration
- Centralized Axios client (`src/services/api.ts`)
- Request interceptors for token injection
- Response interceptors for error handling
- Automatic 401 redirect to login

### 🪝 Custom Hooks
- `useAuth()`: Authentication state management
- `useDashboard()`: Dashboard data fetching

## File Structure Overview

```
src/
├── app/                    # Pages
│   ├── dashboard/         # Dashboard page
│   └── login/            # Login page
├── components/
│   ├── layout/           # Sidebar, Header, MainLayout
│   └── ui/               # KPICard, Charts, Tables
├── context/
│   └── auth.context.tsx  # Auth provider
├── hooks/
│   └── useDashboard.ts   # Dashboard hook
├── services/
│   ├── api.ts            # Axios instance
│   ├── auth.service.ts   # Auth functions
│   └── dashboard.service.ts  # Dashboard API
└── types/                # TypeScript types
```

## API Endpoints Expected

### Authentication
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Dashboard
- `GET /dashboard/summary` - KPI data
- `GET /dashboard/sales-chart` - Chart data
- `GET /dashboard/transactions` - Transactions list

## Common Tasks

### Add New Page
1. Create folder: `src/app/my-feature/`
2. Create page: `src/app/my-feature/page.tsx`
3. Add to sidebar navigation in `src/components/layout/Sidebar.tsx`

### Add API Endpoint
1. Create service: `src/services/my-feature.service.ts`
2. Use centralized API: `import api from './api'`
3. Create hook if needed: `src/hooks/useMyFeature.ts`

### Add UI Component
1. Create: `src/components/ui/MyComponent.tsx`
2. Add styles: `src/components/ui/MyComponent.module.css`
3. Export and reuse

## Production Build

```bash
npm run build
npm start
```

## Troubleshooting

### API Connection Error
1. Check `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
2. Verify backend server is running
3. Check browser console for CORS errors
4. Ensure backend CORS is configured for frontend URL

### Login Not Working
1. Verify backend `/auth/login` endpoint exists
2. Check credentials format in backend
3. Clear browser cache and cookies
4. Check network tab for API response

### Data Not Loading
1. Check backend API endpoints exist
2. Verify authentication token is valid
3. Check browser console for errors
4. Verify API response format matches expected

## Environment Variables

### Required
- `NEXT_PUBLIC_API_BASE_URL`: Backend API URL

### Optional
- `NEXT_PUBLIC_APP_NAME`: App name (default: "ERP System")
- `NODE_ENV`: Environment (development/production)

## Security Notes

✅ Implemented:
- JWT token management
- Secure token storage
- XSS protection via React
- CSRF tokens supported

⚠️ For Production:
- Use HTTPS only
- Implement httpOnly cookies
- Add rate limiting
- Enable CORS properly
- Use environment-specific configs
- Implement session timeout
- Add 2FA support

## Performance Tips

1. **Lazy Load Components**
   ```typescript
   const Component = dynamic(() => import('./Component'));
   ```

2. **Optimize Images**
   ```typescript
   import Image from 'next/image';
   ```

3. **Monitor Bundle Size**
   ```bash
   npm run build  # Shows size analysis
   ```

## Next Steps

1. Connect to your backend API
2. Customize dashboard KPIs
3. Add more pages/modules
4. Implement additional features
5. Configure for your environment
6. Set up deployment pipeline

## Support

For detailed documentation, see [README.md](../README.md)

---

**Happy building! 🚀**
