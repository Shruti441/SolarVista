# Volttera RMS - Solar Plant Management System

## Overview

Volttera RMS is a comprehensive solar plant monitoring and management system built with React and Express.js. The application provides real-time monitoring, data visualization, and management capabilities for solar power installations. It features a modern dashboard interface for tracking solar plant performance, weather conditions, alerts, and system administration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture:
- **Framework**: React 18 with TypeScript
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for Volttera branding
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Charts**: Recharts for data visualization
- **Build Tool**: Vite for development and bundling

### Backend Architecture
The backend follows a RESTful API design with Express.js:
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **Real-time Communication**: WebSocket support for live data updates
- **Database Provider**: Neon serverless PostgreSQL

### Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Comprehensive schema covering users, plants, sensor data, weather data, alerts, and historical records
- **Migrations**: Drizzle Kit for database schema migrations

## Key Components

### Authentication System
- JWT-based authentication with secure token storage
- Role-based access control (admin/customer roles)
- Protected routes and API endpoints
- Session management and token refresh capabilities

### Dashboard Components
- **Overview**: System-wide metrics and real-time data
- **Plants**: Solar plant management and monitoring
- **Monitoring**: Live performance tracking with charts
- **Weather**: Environmental data from weather sensors
- **Alerts**: Smart alerting system for anomalies
- **Users**: User management (admin only)
- **Settings**: System configuration (admin only)

### Data Visualization
- Real-time power generation charts
- Solar irradiance correlation analysis
- Weather data visualization
- Weekly energy production reports
- Performance ratio tracking

### Real-time Features
- WebSocket integration for live data updates
- Automatic data refresh intervals
- Real-time alert notifications
- Live performance monitoring

## Data Flow

1. **Data Collection**: Sensor data from solar plants and weather stations
2. **Data Processing**: Server processes and stores data in PostgreSQL
3. **Real-time Updates**: WebSocket broadcasts updates to connected clients
4. **Data Visualization**: Frontend renders charts and metrics using processed data
5. **Alert Generation**: System monitors thresholds and generates alerts
6. **Historical Analysis**: Data aggregation for trend analysis and reporting

## External Dependencies

### UI and Styling
- Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling
- Lucide React for consistent iconography
- Class Variance Authority for component variants

### Data and State Management
- TanStack React Query for server state
- Recharts for data visualization
- React Hook Form with Zod validation

### Backend Services
- Neon PostgreSQL for database hosting
- WebSocket server for real-time communication
- Bcrypt for secure password handling
- JSON Web Tokens for authentication

### Development Tools
- TypeScript for type safety
- Vite for fast development and building
- Drizzle Kit for database migrations
- ESBuild for server bundling

## Deployment Strategy

### Development Environment
- Vite dev server for frontend hot module replacement
- Express server with TypeScript compilation via tsx
- Environment-based configuration
- Database migrations via Drizzle Kit

### Production Build
- Vite builds optimized frontend bundle
- ESBuild compiles and bundles server code
- Static assets served from dist/public
- Database schema pushed via Drizzle migrations

### Environment Configuration
- Database URL configuration for Neon PostgreSQL
- JWT secret for token signing
- Development/production environment detection
- Replit-specific configurations and plugins

### Security Considerations
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control
- Secure database connections
- Input validation with Zod schemas

The application is designed to be scalable and maintainable, with clear separation of concerns between frontend and backend, comprehensive type safety, and modern development practices throughout the stack.