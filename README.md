# Disbursement System

Internal reimbursement and disbursement management system built with FastAPI and Next.js.

## Project Overview

This project implements a complete disbursement workflow system that replaces the manual paper-based process with a digital solution. The system supports:

- **Request Management**: Employees can create, edit, and submit disbursement requests
- **Approval Workflow**: Multi-level approval process with manager and finance approvals
- **Audit Trail**: Complete immutable audit log of all actions
- **Notifications**: Email and in-app notifications for approval requests
- **Reporting**: CSV export for payment processing

## Architecture

- **Backend**: FastAPI (Python 3.12) with async PostgreSQL
- **Frontend**: Next.js 14 (React 18 + TypeScript + Tailwind CSS)
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Containerization**: Docker & Docker Compose

## Project Structure

```
disbursement-assignment/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints (health, auth, requests, admin)
│   │   ├── core/           # Configuration, security, dependencies
│   │   ├── db/             # Database session and migrations
│   │   ├── models/         # SQLAlchemy models (User, Request, etc.)
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   └── services/       # Business logic layer
│   ├── tests/              # pytest test suite
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js app router (pages)
│   │   ├── components/    # Reusable React components
│   │   ├── lib/           # API client, utilities
│   │   └── types/         # TypeScript type definitions
│   ├── Dockerfile
│   └── package.json
├── docs/                   # Project documentation
│   ├── SRS.md             # Software Requirements Specification
│   ├── ADR.md             # Architecture Decision Records
│   ├── ER-DIAGRAM.md      # Entity-Relationship diagram
│   └── IMPLEMENTATION-PLAN.md
├── docker-compose.yml      # Service orchestration
├── Makefile               # Development commands
└── README.md
```

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Git

### Using Docker Compose (Recommended)

1. **Clone and start services:**
   ```bash
   git clone <repository-url>
   cd disbursement-assignment
   make dev
   ```

2. **Access the applications:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs
   - Health Check: http://localhost:8000/api/v1/health

3. **View logs:**
   ```bash
   make logs              # All services
   make logs-backend      # Backend only
   make logs-frontend     # Frontend only
   ```

4. **Stop services:**
   ```bash
   make down
   ```

### Local Development (Without Docker)

#### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env with your settings

# Run database migrations (when implemented)
# alembic upgrade head

# Start development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local

# Start development server
npm run dev
```

## Development Commands

All common commands are available via Makefile:

```bash
make help              # Show all available commands
make dev               # Start development environment
make test              # Run all tests
make lint              # Lint all code
make db-shell          # Open PostgreSQL shell
make redis-cli         # Open Redis CLI
```

### Backend Commands

```bash
cd backend
pytest -v                      # Run tests
pytest --cov=app               # Run tests with coverage
black app tests                # Format code
ruff check app tests           # Lint code
mypy app                       # Type checking
```

### Frontend Commands

```bash
cd frontend
npm test                       # Run tests
npm run test:coverage          # Run tests with coverage
npm run lint                   # Lint code
npm run build                  # Build for production
```

## API Endpoints

### Health & Status

- `GET /api/v1/health` - Service health status
- `GET /api/v1/health/ready` - Readiness check (database, Redis connectivity)

### Authentication (S1.3)

- `POST /api/v1/auth/login` - User login (email + password)
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user info

### Disbursement Requests (S2.x)

- `GET /api/v1/requests` - List user's requests
- `POST /api/v1/requests` - Create new request
- `GET /api/v1/requests/{id}` - Get request details
- `PUT /api/v1/requests/{id}` - Update draft request
- `POST /api/v1/requests/{id}/submit` - Submit for approval
- `POST /api/v1/requests/{id}/cancel` - Cancel request

### Approval Workflow (S3.x)

- `POST /api/v1/requests/{id}/approve` - Approve request (manager/finance)
- `POST /api/v1/requests/{id}/reject` - Reject request with reason

### Administration (S9.x)

- `GET /api/v1/admin/users` - List all users (admin only)
- `POST /api/v1/admin/users` - Create user (admin only)
- `PUT /api/v1/admin/settings/threshold` - Update approval threshold

## Environment Variables

### Backend (.env)

```env
# Application
DEBUG=true
PROJECT_NAME=Disbursement System
VERSION=0.1.0

# Database
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/disbursement

# Redis
REDIS_URL=redis://localhost:6379/0

# Authentication
SECRET_KEY=change-this-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Testing

### Run All Tests

```bash
make test
```

### Backend Tests

```bash
cd backend
pytest -v
pytest --cov=app --cov-report=html
```

### Frontend Tests

```bash
cd frontend
npm test
npm run test:coverage
```

## Database Migrations

The system uses Alembic for database migrations:

```bash
cd backend

# Create a new migration
alembic revision --autogenerate -m "description of changes"

# Apply migrations
alembic upgrade head

# Rollback one migration
alembic downgrade -1

# View migration history
alembic history
```

## Implementation Status

### Completed

- ✅ **S1.1**: Project scaffold (FastAPI + Next.js + Docker)
- ✅ Health check endpoints
- ✅ Basic API structure
- ✅ Frontend with health check page

### In Progress

- 🔄 **S1.2**: Database schema & migrations
- 🔄 **S1.3**: Authentication (email + password + sessions)
- 🔄 **S1.4**: Role-based access control (RBAC)
- 🔄 **S1.5**: Seed data (default admin + threshold)

### Planned

- ⏳ **S2.x**: Request management (create, edit, submit)
- ⏳ **S3.x**: Approval workflow (manager + finance approvals)
- ⏳ **S4.x**: Payment processing
- ⏳ **S5.x**: Cancellation & duplication
- ⏳ **S6.x**: Audit trail
- ⏳ **S7.x**: Notifications (email + in-app)
- ⏳ **S8.x**: Reporting & CSV export
- ⏳ **S9.x**: Administration

## Documentation

- [Software Requirements Specification](docs/SRS.md)
- [Architecture Decision Records](docs/ADR.md)
- [Entity-Relationship Diagram](docs/ER-DIAGRAM.md)
- [Implementation Plan](docs/IMPLEMENTATION-PLAN.md)
- [JIRA Backlog](docs/JIRA-BACKLOG.md)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Write tests for new functionality
4. Ensure all tests pass: `make test`
5. Lint your code: `make lint`
6. Commit with a descriptive message
7. Push and create a pull request

## Deployment

### Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Run production stack
docker-compose -f docker-compose.prod.yml up -d
```

### Environment-Specific Configuration

Create environment-specific compose files:
- `docker-compose.dev.yml` - Development
- `docker-compose.staging.yml` - Staging
- `docker-compose.prod.yml` - Production

## Troubleshooting

### Backend won't start

```bash
# Check logs
make logs-backend

# Restart backend
make restart-backend

# Rebuild backend image
make build-backend
```

### Database connection issues

```bash
# Check PostgreSQL is running
docker-compose ps postgres

# Open database shell
make db-shell

# Reset database (WARNING: deletes all data)
docker-compose down -v
docker-compose up -d postgres
```

### Frontend won't start

```bash
# Check logs
make logs-frontend

# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## License

Internal use only - TechZ Company

## Support

For issues or questions:
- Check the [documentation](docs/)
- Review [JIRA backlog](https://techzdev.atlassian.net/browse/TEST)
- Contact the development team
