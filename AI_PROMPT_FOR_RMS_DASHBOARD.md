# AI Prompt for Creating Volttera RMS - Solar Plant Management System

## System Overview
Create a comprehensive Solar Plant Management System (RMS) for monitoring and managing solar power installations. This system should be production-ready with advanced features for both administrators and customers.

## Core Architecture Requirements

### Technology Stack
- **Frontend**: React 18 with TypeScript, Vite build system
- **UI Framework**: Tailwind CSS with shadcn/ui components for modern, responsive design
- **Backend**: Node.js with Express.js and TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Real-time**: WebSocket integration for live data updates
- **Authentication**: JWT-based with bcrypt password hashing
- **State Management**: TanStack React Query for server state
- **Charts**: Recharts for interactive data visualizations
- **Routing**: Direct path-based navigation (avoid complex routing libraries)

### Database Schema
Design comprehensive PostgreSQL schema with these tables:
- **users**: Authentication, roles (admin/customer), profile information
- **plants**: Solar installations with capacity, location, status
- **user_plants**: Many-to-many relationship for customer plant access
- **plant_data**: Real-time performance metrics (power, energy, efficiency)
- **weather_data**: Environmental conditions (irradiance, temperature, humidity)
- **alerts**: System notifications with severity levels and status
- **historical_data**: Long-term performance analytics
- **inverters**: Equipment monitoring and status tracking
- **maintenance_records**: Service history and scheduling
- **financial_data**: Revenue tracking and ROI calculations

## Core Dashboard Features

### 1. Authentication & Access Control
- JWT-based login system with secure password hashing
- Role-based access: Super Admin (full access) vs Customer (plant-specific)
- Session management with automatic token refresh
- Password strength requirements and secure generation

### 2. Overview Dashboard
- **Real-time KPIs**: Total power generation, daily energy, performance ratio
- **Live Charts**: Power generation curves, efficiency trends
- **System Status**: Plant availability, active alerts, weather conditions
- **Financial Summary**: Revenue tracking, cost savings, ROI metrics
- **Quick Actions**: Access to frequently used features

### 3. Plant Management System
- **Plant List View**: Tabular display with sortable columns, search/filter
- **Interactive Map**: Geolocation-based plant visualization with status indicators
- **Plant Details**: Comprehensive information including capacity, location, equipment
- **Performance Comparison**: Side-by-side plant analytics
- **Plant Configuration**: Admin tools for adding/editing installations

### 4. Real-time Monitoring Dashboard
- **Live Data Visualization**: Current power output, voltage, current readings
- **Inverter Status Monitoring**: Individual inverter health and performance
- **String-level Analysis**: Detailed DC string monitoring
- **Grid Connection Status**: AC grid parameters and synchronization
- **Performance Analytics**: PR calculations, availability metrics
- **Alarm Integration**: Real-time fault detection and notifications

### 5. Weather & Environmental Monitoring
- **Current Conditions**: Live weather data with solar irradiance
- **Weather Forecasting**: 7-day forecast with solar production estimates
- **Historical Weather**: Correlation analysis with plant performance
- **Environmental Impact**: Temperature effects on module efficiency
- **Weather API Integration**: Multiple provider support (OpenWeatherMap, Visual Crossing)

### 6. Advanced Alert Management
- **Multi-level Alerts**: Critical, High, Medium, Low severity classification
- **Smart Notifications**: Email, SMS, in-app notifications
- **Alert Rules Engine**: Customizable thresholds and conditions
- **Escalation Procedures**: Automatic escalation for unresolved alerts
- **Alert History**: Comprehensive logging and trend analysis
- **Maintenance Integration**: Link alerts to maintenance schedules

### 7. Energy Storage Management (BESS)
- **Battery Overview**: SOC, health status, cycle count monitoring
- **AI-Powered Optimization**: Peak shaving, load shifting algorithms
- **Health Monitoring**: Predictive maintenance for battery systems
- **Financial Optimization**: Cost savings through intelligent charging/discharging
- **Safety Monitoring**: Temperature, voltage, current safety parameters

### 8. Predictive Maintenance AI
- **ML-Based Health Scoring**: Equipment condition assessment
- **Failure Prediction**: Proactive maintenance recommendations
- **Maintenance Scheduling**: Optimized service planning
- **Cost Optimization**: Preventive vs corrective maintenance analysis
- **Equipment Lifecycle**: Performance degradation tracking
- **Maintenance History**: Service records and parts replacement tracking

### 9. Financial Analysis & ROI
- **Revenue Tracking**: Energy sales, feed-in tariff calculations
- **Cost Analysis**: O&M costs, insurance, financing expenses
- **ROI Calculations**: Payback period, NPV, IRR analysis
- **Performance-based Incentives**: SLA compliance tracking
- **Budget Planning**: Maintenance and operational cost forecasting
- **Tax Benefits**: Depreciation and incentive tracking

### 10. Comprehensive Reporting System
- **PDF Report Generation**: Automated monthly/quarterly reports
- **Excel Export**: Raw data exports for further analysis
- **Custom Report Builder**: Flexible reporting with date ranges
- **Stakeholder Reports**: Different report types for different audiences
- **Scheduled Reports**: Automated email delivery
- **Performance Benchmarking**: Industry standard comparisons

## Enhanced Features

### 11. Customer Management System (Admin Only)
- **Customer Onboarding**: Complete workflow for new customer setup
- **Plant Assignment**: Granular control over customer plant access
- **Secure Password Generation**: 12+ character passwords with symbols
- **Customer Portal**: Dedicated interface showing only assigned plants
- **Account Management**: Enable/disable customer access, profile updates
- **Communication Tools**: Customer notification system

### 12. Mobile Field Technician App
- **Responsive Design**: Mobile-optimized interface for tablets/phones
- **Work Order Management**: Digital work orders with status tracking
- **Photo Documentation**: GPS-tagged photos with descriptions
- **Offline Functionality**: Local data storage with sync capability
- **QR Code Scanner**: Equipment identification and data entry
- **Environmental Tools**: Built-in tools for field measurements
- **GPS Integration**: Location tracking and navigation

### 13. Data Logger Integration
- **Modbus TCP/RTU Configuration**: Industrial protocol support
- **SunSpec Compatibility**: Solar industry standard compliance
- **Multi-brand Support**: ABB, Huawei, Fronius, SMA inverter compatibility
- **Communication Diagnostics**: Connection health monitoring
- **Data Validation**: Automatic data quality checks
- **Manual Testing Tools**: Register testing and diagnostics

### 14. Advanced Analytics Dashboard
- **Performance Forecasting**: ML-based production predictions
- **Comparative Analysis**: Plant-to-plant and period-to-period comparisons
- **Energy Flow Visualization**: Sankey diagrams for energy distribution
- **Heat Maps**: Performance visualization across time periods
- **Correlation Analysis**: Weather vs performance relationships
- **Custom Dashboards**: User-configurable widget layouts

## Technical Implementation Requirements

### Security Features
- **Data Encryption**: At-rest and in-transit encryption
- **Input Validation**: Zod schema validation for all API endpoints
- **SQL Injection Prevention**: Parameterized queries with Drizzle ORM
- **Rate Limiting**: API endpoint protection against abuse
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Environment Variables**: Secure configuration management

### Performance Optimization
- **Database Indexing**: Optimized queries for large datasets
- **Caching Strategy**: Redis integration for frequently accessed data
- **Image Optimization**: Compressed images with lazy loading
- **Bundle Optimization**: Code splitting and tree shaking
- **CDN Integration**: Static asset delivery optimization
- **WebSocket Optimization**: Efficient real-time data streaming

### Data Management
- **Data Retention Policies**: Automatic cleanup of old data
- **Backup Strategies**: Automated database backups
- **Data Migration Tools**: Version control for schema changes
- **Export Functionality**: Complete data portability
- **Data Compression**: Efficient storage for historical data

### Monitoring & Observability
- **Application Logging**: Comprehensive error and access logging
- **Performance Monitoring**: Response time and resource usage tracking
- **Health Check Endpoints**: System status monitoring
- **Error Tracking**: Automated error reporting and alerting
- **Uptime Monitoring**: Service availability tracking

## User Experience Enhancements

### Design System
- **Consistent Color Palette**: Blue, green, orange gradient themes
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: WCAG 2.1 compliance with keyboard navigation
- **Dark Mode**: Optional dark theme support
- **Loading States**: Skeleton screens and progress indicators
- **Error Boundaries**: Graceful error handling and recovery

### Interactive Features
- **Drag-and-Drop**: Dashboard customization capabilities
- **Context Menus**: Right-click functionality for power users
- **Keyboard Shortcuts**: Efficiency features for frequent actions
- **Search Functionality**: Global search across all data
- **Bookmarks**: Save frequently accessed views
- **Tour Guidance**: Interactive onboarding for new users

### Data Visualization
- **Interactive Charts**: Zoom, pan, crossfilter capabilities
- **Real-time Updates**: Live chart data with smooth animations
- **Multi-axis Charts**: Complex data relationships visualization
- **Drill-down Capability**: Click to explore detailed data
- **Export Options**: Chart export as PNG, PDF, or data
- **Custom Chart Builder**: User-configurable visualizations

## Integration Capabilities

### Third-party Integrations
- **Weather APIs**: Multiple provider support with failover
- **Email Services**: SMTP integration for notifications
- **SMS Services**: Twilio integration for alerts
- **File Storage**: AWS S3 or similar for document storage
- **Mapping Services**: Google Maps or OpenStreetMap integration
- **Calendar Integration**: Maintenance scheduling with external calendars

### API Architecture
- **RESTful API**: Comprehensive API for third-party integrations
- **GraphQL Support**: Flexible data querying capabilities
- **Webhook Support**: Real-time event notifications
- **API Documentation**: Comprehensive API documentation with examples
- **Rate Limiting**: API usage controls and monitoring
- **Version Management**: API versioning strategy

## Development & Deployment

### Development Environment
- **Hot Reload**: Instant development feedback
- **TypeScript**: Full type safety across frontend and backend
- **ESLint/Prettier**: Code quality and formatting standards
- **Testing Suite**: Unit, integration, and e2e testing
- **Git Hooks**: Pre-commit code quality checks
- **Development Tools**: Debugging and profiling capabilities

### Deployment Options
- **Docker Support**: Containerized deployment ready
- **Cloud Deployment**: AWS, Google Cloud, Azure compatibility
- **CI/CD Pipeline**: Automated testing and deployment
- **Environment Management**: Development, staging, production configs
- **Scaling Strategy**: Horizontal scaling support
- **Monitoring Integration**: Production monitoring setup

## Sample Data & Testing

### Realistic Demo Data
- **Multiple Plants**: 5+ solar installations with varied characteristics
- **Historical Data**: 12+ months of simulated performance data
- **Diverse Scenarios**: Different weather conditions, equipment failures
- **Customer Accounts**: Multiple customer profiles with different access levels
- **Maintenance Records**: Comprehensive service history examples
- **Financial Data**: Revenue and cost examples across different plants

### Testing Requirements
- **User Acceptance Testing**: Complete user journey testing
- **Performance Testing**: Load testing for concurrent users
- **Security Testing**: Vulnerability scanning and penetration testing
- **Mobile Testing**: Cross-device compatibility verification
- **Browser Testing**: Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- **API Testing**: Comprehensive endpoint testing with various scenarios

## Success Metrics

### Technical Metrics
- **Page Load Time**: < 3 seconds for all major pages
- **API Response Time**: < 500ms for standard queries
- **Uptime**: 99.9% availability target
- **Mobile Performance**: Lighthouse score > 90
- **Accessibility**: WCAG 2.1 AA compliance
- **Security**: Zero critical vulnerabilities

### User Experience Metrics
- **User Adoption**: Successful onboarding completion rate
- **Feature Usage**: Analytics on most-used dashboard features
- **Customer Satisfaction**: User feedback and support ticket analysis
- **Mobile Usage**: Mobile vs desktop usage patterns
- **Performance Impact**: Business process improvement measurement

## Final Deliverables

### Code Deliverables
- **Complete Source Code**: Well-documented, production-ready codebase
- **Database Schema**: Complete PostgreSQL schema with sample data
- **API Documentation**: Comprehensive API reference with examples
- **Deployment Guide**: Step-by-step deployment instructions
- **User Manual**: Complete user documentation with screenshots

### Additional Documentation
- **Architecture Documentation**: System design and component interactions
- **Security Audit**: Security best practices implementation
- **Performance Report**: Load testing results and optimization recommendations
- **Maintenance Guide**: Ongoing maintenance and update procedures
- **Training Materials**: User training videos and documentation

This comprehensive prompt ensures the creation of a production-ready, feature-rich solar plant management system that serves both technical and business requirements while providing an exceptional user experience.