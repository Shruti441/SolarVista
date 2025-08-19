# Volttera RMS - Solar Plant Management System

## Complete Setup Guide for Local Environment

### Prerequisites
- **Node.js 18+** (Download from [nodejs.org](https://nodejs.org/))
- **PostgreSQL 13+** (Download from [postgresql.org](https://www.postgresql.org/download/))
- **Git** (for cloning the repository)
- **npm** or **yarn** package manager

### Step 1: Get the Project Files

If you have the project as a zip file:
```bash
# Extract the files and navigate to the directory
cd volttera-rms
```

If cloning from a repository:
```bash
git clone [repository-url]
cd volttera-rms
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required dependencies including React, Express.js, PostgreSQL drivers, and UI components.

### Step 3: Database Setup

#### Option A: Local PostgreSQL
1. **Install PostgreSQL** on your system
2. **Create a database**:
```sql
CREATE DATABASE volttera_rms;
CREATE USER volttera_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE volttera_rms TO volttera_user;
```

#### Option B: Cloud Database (Recommended)
Use a cloud PostgreSQL service like:
- **Neon** (Free tier available): [neon.tech](https://neon.tech)
- **Supabase** (Free tier): [supabase.com](https://supabase.com)
- **Railway** (Free tier): [railway.app](https://railway.app)

### Step 4: Environment Configuration

1. **Copy the example environment file**:
```bash
cp .env.example .env
```

2. **Edit the `.env` file** with your database credentials:
```env
# Required Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/volttera_rms
PGHOST=localhost
PGPORT=5432
PGDATABASE=volttera_rms
PGUSER=your_username
PGPASSWORD=your_password

# Application Settings
NODE_ENV=development
PORT=5000
JWT_SECRET=your_super_secure_jwt_secret_here_make_it_long_and_random
```

**Important**: Replace all placeholder values with your actual database credentials.

### Step 5: Database Migration
```bash
npm run db:push
```

This command will:
- Create all necessary database tables
- Set up the schema for users, plants, sensor data, alerts, etc.
- Prepare the database for the application

### Step 6: Start the Application
```bash
npm run dev
```

The application will start and be available at:
- **Frontend & Backend**: `http://localhost:5000`

### Step 7: Access the Application

**Default Login Credentials:**

**Super Admin (Full Access):**
- Email: `admin@volttera.in`
- Password: `password`

**Customer (Limited Access):**
- Email: `customer@volttera.in`
- Password: `password`

### Step 8: Verify Installation

1. **Open your browser** and go to `http://localhost:5000`
2. **Login** with the admin credentials
3. **Check the dashboard** - you should see:
   - Real-time solar plant data
   - Interactive charts and graphs
   - Navigation sidebar with all sections
   - Live data updates every 30 seconds

### Step 9: Customer Management (Optional)

As an admin, you can:
1. Navigate to **"Customer Management"** in the sidebar
2. **Create new customers** with plant assignments
3. **Test customer access** by logging in with customer credentials

## Project Structure

```
volttera-rms/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/               # Source code
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and helpers
│   │   └── pages/         # Page components
│   └── index.html
├── server/                # Backend Express server
│   ├── db.ts             # Database connection
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data storage layer
│   └── vite.ts           # Vite integration
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema definitions
├── components.json       # shadcn/ui configuration
├── package.json          # Dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite build configuration
```

## Features Implemented

### Dashboard Sections
- **Overview**: System-wide metrics and real-time data
- **Plants**: Solar plant management with List, Map, and Performance views
- **Real-time Monitoring**: Live Dashboard, Inverter Status, Performance Analytics
- **Weather & Environment**: Current conditions, forecast, historical data
- **Alerts & Notifications**: Active alerts, history, rules, settings
- **Energy Storage**: Battery overview, optimization, health monitoring
- **Maintenance**: Schedule, history, predictive maintenance
- **Financial Analysis**: Revenue analysis, cost tracking, ROI performance
- **Data Loggers**: Modbus configuration, connectivity, testing tools
- **Reports**: PDF and Excel report generation
- **Users**: User management (admin only)
- **Settings**: System configuration (admin only)

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Super Admin vs Customer)
- Secure session management

### Real-time Features
- WebSocket integration for live updates
- Automatic data refresh intervals
- Real-time performance monitoring

### Data Visualization
- Interactive charts using Recharts
- Real-time power generation tracking
- Performance comparison across plants
- Weather data correlation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run db:push` - Push database schema changes
- `npm run db:generate` - Generate database migrations

## Technology Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui component library
- Recharts for data visualization
- React Query for state management
- Wouter for routing

### Backend
- Express.js with TypeScript
- PostgreSQL with Drizzle ORM
- JWT authentication
- WebSocket support
- Neon serverless PostgreSQL

### Development Tools
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Drizzle Kit for database migrations

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Set production environment variables
3. Run database migrations:
```bash
npm run db:push
```

4. Start the production server:
```bash
npm start
```

## Support

For issues or questions, please refer to the project documentation or contact the development team.

---

**Volttera RMS** - Advanced Solar Plant Monitoring and Management System