# Volttera RMS - Solar Plant Management System

## Overview

Volttera RMS is a comprehensive solar plant monitoring and management system built with React and Express.js. The application provides real-time monitoring, data visualization, and management capabilities for solar power installations. It features a modern dashboard interface for tracking solar plant performance, weather conditions, alerts, system administration, and comprehensive PDF/Excel reporting capabilities with compatibility for industrial solar data loggers and weather sensors.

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
- **Reports**: PDF and Excel report generation for both admin and customer roles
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

## Recent Changes (August 1, 2025)

### Plant Management System & Universal Integration Implementation
- ✓ Created comprehensive Plant Management component for Super Admin plant onboarding and customer account creation
- ✓ Implemented universal data logger compatibility (Modbus TCP/RTU, SunSpec, IEC 61850, MQTT, HTTP API)
- ✓ Added SCADA system integration capabilities for enterprise compatibility
- ✓ Built secure customer account creation with auto-generated credentials and role-based access
- ✓ Created global accessibility framework for anywhere access to dashboard
- ✓ Fixed login page UI overlap issues with responsive design improvements
- ✓ Added comprehensive plant configuration forms with location mapping and equipment selection
- ✓ Integrated backend API endpoints for plant management with proper Super Admin authentication
- ✓ Added detailed integration guide and protocol compatibility documentation
- ✓ Enhanced navigation system with Plant Management section for Super Admin users

### Energy Storage System Implementation
- ✓ Created comprehensive Battery Overview component with real-time monitoring and system metrics
- ✓ Implemented Battery Optimization with AI-powered strategies for peak shaving and load shifting
- ✓ Added Battery Health Monitoring with predictive diagnostics and maintenance recommendations
- ✓ Integrated detailed battery system cards with health scoring and status indicators
- ✓ Created advanced charting for power flow, state of charge trends, and efficiency monitoring
- ✓ Added optimization strategy management with cost savings calculations and performance impact
- ✓ Implemented health alerts system with severity classification and recommendation engine
- ✓ Created comprehensive tabbed interfaces for all energy storage subsections
- ✓ Added backend API endpoints for battery data, optimization strategies, and health monitoring
- ✓ Integrated gradient styling consistent with dashboard theme and real-time data capabilities

### Advanced Machine Learning for Predictive Maintenance Implementation
- ✓ Created comprehensive ML-powered predictive maintenance system with equipment health monitoring
- ✓ Implemented anomaly detection algorithms with confidence scoring and severity classification
- ✓ Added equipment failure prediction with estimated failure dates and maintenance recommendations
- ✓ Integrated equipment health scoring system with visual health distribution analytics
- ✓ Created maintenance scheduling system with AI-generated recommendations and cost estimates
- ✓ Added ML performance metrics tracking including prediction accuracy and false positive rates
- ✓ Implemented real-time anomaly trend analysis with interactive charts and visualizations
- ✓ Added comprehensive tabbed interface for Equipment Health, Anomaly Detection, Maintenance Schedule, and ML Insights
- ✓ Created detailed equipment information panels with recommended actions and performance trends
- ✓ Integrated gradient styling consistent with dashboard theme and real-time data refresh capabilities

### Live Interactive Map View Implementation
- ✓ Created comprehensive Live Map View component with real-time plant locations and status indicators
- ✓ Implemented interactive map with user location detection and GPS coordinates display
- ✓ Added enhanced plant markers with live power output indicators and status pulse animations
- ✓ Integrated zoom controls, map type switching (satellite/roadmap), and fullscreen mode
- ✓ Created detailed plant info cards with real-time data overlay on map markers
- ✓ Added live statistics panel, map legend, and coordinate tracking system
- ✓ Implemented gradient styling consistent with dashboard theme (blue, green, orange gradients)
- ✓ Added plant selection functionality with detailed sidebar information panel
- ✓ Integrated map controls with zoom, rotation, and navigation features
- ✓ Created responsive design supporting both Super Admin and Customer portal access

### Enhanced Login Page Design
- ✓ Redesigned login page with modern, tech-focused aesthetic
- ✓ Added solar monitoring background patterns and floating tech icons
- ✓ Integrated company logo prominently in split-screen design
- ✓ Enhanced branding with gradient effects and backdrop blur
- ✓ Improved mobile responsiveness with adaptive layout
- ✓ Added feature highlights showcasing platform capabilities
- ✓ Modernized demo credential buttons with role-specific styling

### Third-Party Weather API Integration
- ✓ Integrated multiple weather API providers (OpenWeatherMap, Solcast, Visual Crossing, Meteomatics)
- ✓ Enhanced weather forecasting with real-time data from external sources
- ✓ Solar-specific weather calculations including irradiance, solar score, and power estimates
- ✓ Multi-provider consensus forecasting for improved accuracy
- ✓ Rate limiting and API key management system
- ✓ Weather provider status monitoring and fallback mechanisms
- ✓ Enhanced weather dashboard with 7-day forecast, hourly trends, and solar production estimates

### Advanced Analytics Dashboard Implementation
- ✓ Created comprehensive advanced analytics component with multiple visualization types
- ✓ Implemented tabbed interface for Performance, Forecast, Energy Flow, and Health monitoring
- ✓ Added advanced KPI cards with gradient backgrounds and detailed metrics
- ✓ Integrated comprehensive charts including area charts, bar charts, line charts, and pie charts
- ✓ Created realistic data generation with solar-specific patterns and time-based calculations
- ✓ Added server-side API endpoint for comprehensive analytics data
- ✓ Enhanced dashboard routing to include advanced analytics section for Super Admin users
- ✓ Implemented component health monitoring and maintenance scheduling features
- ✓ Added energy distribution visualization and performance ratio tracking

### Dashboard Visual Enhancement & Color Improvements
- ✓ Enhanced CSS with comprehensive dashboard color scheme and utility classes
- ✓ Implemented gradient card designs for all dashboard components (blue, green, orange, purple, emerald)
- ✓ Added colorful status indicators with animated pulse effects for real-time monitoring
- ✓ Enhanced KPI cards in Overview with gradient backgrounds and color-coded metrics
- ✓ Improved Advanced Analytics component with sophisticated gradient styling
- ✓ Enhanced header with gradient text effects and backdrop blur styling
- ✓ Upgraded sidebar navigation with gradient hover effects and improved visual hierarchy
- ✓ Applied colorful theming to Plants component with blue gradient cards and enhanced typography
- ✓ Added custom utility classes for consistent gradient styling across all components
- ✓ Implemented visual status pulses and icon containers with color-coded backgrounds

## Previous Changes (July 28, 2025)

### Fixed Authentication Issues
- ✓ Fixed login button visibility issue by adding proper text color class
- ✓ Implemented automatic page redirect after successful login
- ✓ Enhanced token handling for smoother user experience

### Updated Branding & Logo Integration
- ✓ Integrated company logo throughout the application
- ✓ Updated login page with company branding
- ✓ Applied logo to sidebar and header components
- ✓ Modernized design with improved visual hierarchy

### Added Comprehensive Reports System
- ✓ PDF report generation with detailed performance metrics
- ✓ Excel export functionality with multiple data sheets
- ✓ Both admin and customer roles can generate reports
- ✓ Multiple report types: Performance, Financial, Technical, Environmental
- ✓ Configurable time periods: Week, Month, Quarter, Year

### Enhanced Industrial Compatibility & Role-Based System
- ✓ Implemented comprehensive role-based access control (Super Admin vs Customer)
- ✓ Added support for Modbus RTU (RS485) and Modbus TCP protocols
- ✓ Integrated SunSpec standard for solar equipment compatibility
- ✓ Added IEC 61850 protocol support for electrical substation automation
- ✓ Weather sensor integration with multiple APIs (Solcast, Forecast.Solar, OpenWeatherMap)
- ✓ Compatible with major inverter brands: ABB, SMA, Fronius, Huawei, Sungrow, GoodWe, Growatt, Sofar Solar
- ✓ Created comprehensive data logger testing guide for actual hardware integration
- ✓ Enhanced database schema with inverters, maintenance, energy storage, and financial tracking
- ✓ Developed hierarchical navigation system with role-based access restrictions

The application is designed to be scalable and maintainable, with clear separation of concerns between frontend and backend, comprehensive type safety, modern development practices throughout the stack, and enterprise-grade compatibility with industrial solar monitoring equipment.