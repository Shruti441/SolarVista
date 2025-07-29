# Volttera RMS - Solar Plant Management System

## Setup Instructions for Local Development

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
Create a PostgreSQL database and set up the following environment variables:

Create a `.env` file in the root directory:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/volttera_rms
PGHOST=localhost
PGPORT=5432
PGDATABASE=volttera_rms
PGUSER=your_username
PGPASSWORD=your_password
PGUSER=your_username
NODE_ENV=development
```

### 3. Database Migration
```bash
npm run db:push
```

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### 5. Default Login Credentials

**Super Admin:**
- Email: `admin@volttera.in`
- Password: `admin123`

**Customer:**
- Email: `customer@volttera.in`
- Password: `customer123`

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