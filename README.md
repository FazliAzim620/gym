# GymForce - Gym Management System

A comprehensive gym management system built with Next.js frontend and FastAPI backend, featuring member portal, admin dashboard, and payment integration.

## Features

### Public Website
- **Homepage** with hero section and key benefits
- **Membership Plans** with pricing and features comparison
- **Class Schedule** with public view of available classes
- **Trainer Profiles** showcasing gym staff
- **Contact Page** with form and gym information
- **Responsive Design** for desktop, tablet, and mobile

### Member Portal
- **Secure Authentication** with JWT tokens
- **Dashboard** with quick stats and recent activity
- **Class Booking** system for fitness classes
- **Personal Training** session booking
- **Membership Management** with renewal options
- **Payment History** and billing information
- **Profile Management** with personal details

### Admin Dashboard
- **Member Management** with full CRUD operations
- **Class Management** with scheduling and capacity control
- **Payment Processing** with Stripe integration
- **Check-in System** for member tracking
- **Reports & Analytics** with revenue and attendance data
- **Staff Management** with role-based permissions

### Backend API
- **RESTful API** built with FastAPI
- **PostgreSQL Database** with SQLAlchemy ORM
- **JWT Authentication** with secure password hashing
- **Stripe Integration** for payment processing
- **Role-based Access Control** (Admin, Manager, Staff, Member)
- **Comprehensive Reporting** with CSV export

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Query** for data fetching
- **React Hook Form** for form handling
- **Heroicons** for icons
- **Framer Motion** for animations

### Backend
- **FastAPI** for high-performance API
- **PostgreSQL** for database
- **SQLAlchemy** for ORM
- **Alembic** for database migrations
- **Pydantic** for data validation
- **Stripe** for payment processing
- **JWT** for authentication

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- PostgreSQL 12+
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gymforce
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp backend/env.example backend/.env
   
   # Edit the .env file with your configuration
   DATABASE_URL=postgresql://username:password@localhost:5432/gymforce
   SECRET_KEY=your-secret-key-here
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   ```

5. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb gymforce
   
   # Run database migrations
   cd backend
   alembic upgrade head
   ```

6. **Start the development servers**
   ```bash
   # Terminal 1: Start backend
   cd backend
   python main.py
   
   # Terminal 2: Start frontend
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## Project Structure

```
gymforce/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Member dashboard
│   ├── admin/            # Admin portal
│   ├── login/            # Authentication pages
│   ├── register/
│   └── globals.css       # Global styles
├── components/           # React components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Homepage hero section
│   ├── Features.tsx      # Features section
│   ├── MembershipPlans.tsx
│   ├── ClassSchedule.tsx
│   ├── Trainers.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── dashboard/        # Dashboard components
├── backend/              # FastAPI backend
│   ├── main.py          # FastAPI application
│   ├── database.py      # Database configuration
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   ├── auth.py          # Authentication utilities
│   └── routers/         # API route handlers
│       ├── auth.py      # Authentication routes
│       ├── members.py   # Member management
│       ├── payments.py  # Payment processing
│       ├── classes.py   # Class management
│       ├── admin.py     # Admin functions
│       └── reports.py   # Reporting
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Members
- `GET /api/members/` - List all members
- `GET /api/members/{id}` - Get member details
- `POST /api/members/` - Create new member
- `PUT /api/members/{id}` - Update member
- `GET /api/members/plans/` - Get membership plans

### Classes
- `GET /api/classes/` - List fitness classes
- `POST /api/classes/` - Create new class
- `GET /api/classes/schedules/` - Get class schedules
- `POST /api/classes/bookings/` - Book a class
- `PUT /api/classes/bookings/{id}/cancel` - Cancel booking

### Payments
- `GET /api/payments/` - List payments
- `POST /api/payments/` - Create payment
- `POST /api/payments/stripe/create-payment-intent` - Create Stripe payment
- `POST /api/payments/stripe/webhook` - Stripe webhook

### Admin
- `GET /api/admin/staff/` - List staff members
- `POST /api/admin/staff/` - Create staff member
- `POST /api/admin/check-in/` - Member check-in
- `GET /api/admin/check-ins/` - List check-ins

### Reports
- `GET /api/reports/membership-growth` - Membership growth report
- `GET /api/reports/revenue` - Revenue report
- `GET /api/reports/attendance` - Attendance report
- `GET /api/reports/peak-hours` - Peak hours analysis
- `GET /api/reports/export/csv` - Export data to CSV

## Database Schema

### Core Tables
- **users** - User accounts and authentication
- **members** - Member profiles and membership details
- **staff** - Staff members and employee information
- **membership_plans** - Available membership tiers
- **payments** - Payment transactions and billing
- **fitness_classes** - Class definitions and details
- **class_schedules** - Scheduled class instances
- **class_bookings** - Member class reservations
- **check_ins** - Member gym check-in records

## Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** using bcrypt
- **Role-based Access Control** with granular permissions
- **HTTPS Enforcement** for all communications
- **Input Validation** with Pydantic schemas
- **SQL Injection Protection** with SQLAlchemy ORM
- **CORS Configuration** for cross-origin requests

## Payment Integration

- **Stripe Integration** for secure payment processing
- **Recurring Billing** for membership subscriptions
- **Payment Webhooks** for real-time status updates
- **PCI Compliance** with Stripe's secure infrastructure
- **Multiple Payment Methods** support

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway/Heroku)
1. Create a new project on Railway or Heroku
2. Connect your GitHub repository
3. Set environment variables
4. Deploy the backend service

### Database (Supabase/Neon)
1. Create a PostgreSQL database
2. Update DATABASE_URL in environment variables
3. Run database migrations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@gymforce.com or create an issue in the GitHub repository.
