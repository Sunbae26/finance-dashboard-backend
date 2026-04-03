# Finance Dashboard Backend API

A RESTful backend for a finance dashboard system with role-based access control (RBAC), financial records management, and summary analytics built with **Node.js, Express, and MongoDB**.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens) + bcrypt
- **Validation:** Joi
- **Documentation:** Swagger/OpenAPI 3.0
- **Security:** Helmet, CORS, Rate Limiting

## Architecture

The project follows a **layered architecture** pattern with clear separation of concerns:

```
src/
├── config/          # Database connection, environment config
├── controllers/     # Request handling — thin layer, delegates to services
├── services/        # Business logic — core application logic lives here
├── models/          # Mongoose schemas and data models
├── middlewares/      # Auth, validation, error handling, rate limiting
├── routes/          # Route definitions with Swagger documentation
├── validations/     # Joi validation schemas
├── utils/           # Shared utilities (ApiError, ApiResponse, constants)
├── docs/            # Swagger configuration
├── seed.js          # Database seeder with demo data
├── app.js           # Express app setup and middleware wiring
└── server.js        # Entry point — connects DB and starts server
```

**Data Flow:** `Route → Middleware (auth/validate) → Controller → Service → Model → Database`

## Quick Start

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas cloud)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd finance-dashboard-backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### Seed Demo Data

```bash
npm run seed
```

This creates 4 demo users and 33 financial records:

| Role     | Email                  | Password     |
|----------|------------------------|--------------|
| Admin    | admin@example.com      | password123  |
| Analyst  | analyst@example.com    | password123  |
| Viewer   | viewer@example.com     | password123  |
| Inactive | inactive@example.com   | password123  |

### Run the Server

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

### API Documentation

Once the server is running, open **Swagger UI** in your browser:

```
http://localhost:5000/api-docs
```

## API Endpoints

### Auth
| Method | Endpoint           | Access  | Description                |
|--------|--------------------|---------|----------------------------|
| POST   | /api/auth/register | Public  | Register a new user        |
| POST   | /api/auth/login    | Public  | Login and get JWT token    |
| GET    | /api/auth/me       | Private | Get current user profile   |

### Users (Admin Only)
| Method | Endpoint                | Description               |
|--------|-------------------------|---------------------------|
| GET    | /api/users              | List all users (paginated)|
| GET    | /api/users/:id          | Get user by ID            |
| PUT    | /api/users/:id/role     | Update user role          |
| PATCH  | /api/users/:id/status   | Activate/deactivate user  |

### Financial Records
| Method | Endpoint           | Access         | Description                        |
|--------|--------------------|----------------|------------------------------------|
| POST   | /api/records       | Admin          | Create a financial record          |
| GET    | /api/records       | Admin, Analyst | List records (filter/search/page)  |
| GET    | /api/records/:id   | Admin, Analyst | Get a single record                |
| PUT    | /api/records/:id   | Admin          | Update a record                    |
| DELETE | /api/records/:id   | Admin          | Soft delete a record               |

### Dashboard Analytics
| Method | Endpoint                          | Access                  | Description                  |
|--------|-----------------------------------|-------------------------|------------------------------|
| GET    | /api/dashboard/summary            | Admin, Analyst, Viewer  | Total income/expenses/balance|
| GET    | /api/dashboard/category-breakdown | Admin, Analyst          | Category-wise totals         |
| GET    | /api/dashboard/trends/monthly     | Admin, Analyst          | Monthly trends (12 months)   |
| GET    | /api/dashboard/trends/weekly      | Admin, Analyst          | Weekly trends (8 weeks)      |
| GET    | /api/dashboard/recent-activity    | Admin, Analyst, Viewer  | Recent financial activity    |

## Role-Based Access Control

| Action                        | Viewer | Analyst | Admin |
|-------------------------------|--------|---------|-------|
| View dashboard summary        | ✅     | ✅      | ✅    |
| View recent activity          | ✅     | ✅      | ✅    |
| View financial records        | ❌     | ✅      | ✅    |
| Access analytics & trends     | ❌     | ✅      | ✅    |
| Create/Update/Delete records  | ❌     | ❌      | ✅    |
| Manage users                  | ❌     | ❌      | ✅    |

## Key Design Decisions & Assumptions

1. **Layered Architecture:** Routes → Controllers → Services → Models ensures each layer has a single responsibility. Controllers are thin (handle HTTP), services contain business logic, models handle data.

2. **Soft Delete:** Financial records use a `deletedAt` timestamp instead of permanent deletion. This preserves audit trail and allows recovery. All queries automatically exclude soft-deleted records.

3. **Centralized Error Handling:** A custom `ApiError` class with factory methods ensures consistent error responses across the entire API. The global error handler catches Mongoose, JWT, and validation errors.

4. **Consistent Response Format:** All API responses follow the same structure: `{ success, message, data, meta }` making it predictable for frontend consumers.

5. **JWT Authentication:** Stateless token-based auth. Tokens include user ID and role. The protect middleware verifies tokens and checks user status (active/inactive).

6. **Input Validation:** Joi schemas validate and sanitize all inputs before they reach the service layer. Unknown fields are automatically stripped.

7. **MongoDB Aggregation:** Dashboard analytics use MongoDB aggregation pipelines for server-side computation (totals, grouping, trends) rather than fetching all records and processing in Node.js.

8. **Rate Limiting:** Configured at 100 requests per 15 minutes per IP to prevent API abuse.

9. **Role Registration:** For simplicity, users can self-assign roles during registration. In a production system, only admins would assign roles.

10. **Categories:** A predefined set of income and expense categories is used (defined in constants) rather than free-form text, ensuring data consistency.

## Tradeoffs

- **No refresh tokens:** Kept auth simple with a single JWT. Production would benefit from access + refresh token rotation.
- **No file uploads:** Receipt/document attachment was out of scope but could be added with multer + cloud storage.
- **Single admin creates records:** All financial records track `createdBy`. In a multi-tenant system, records would be scoped to organizations.
- **No unit tests:** Prioritized complete feature coverage and documentation within the time constraint. Test framework (Jest) can be easily integrated.

## Error Handling

The API uses standard HTTP status codes:

| Code | Meaning                    |
|------|----------------------------|
| 200  | Success                    |
| 201  | Resource created           |
| 400  | Bad request / validation   |
| 401  | Unauthorized (no/bad token)|
| 403  | Forbidden (role restricted) |
| 404  | Resource not found         |
| 409  | Conflict (duplicate)       |
| 429  | Too many requests          |
| 500  | Internal server error      |

## Environment Variables

| Variable              | Description                    | Default                              |
|-----------------------|--------------------------------|--------------------------------------|
| NODE_ENV              | Environment mode               | development                          |
| PORT                  | Server port                    | 5000                                 |
| MONGO_URI             | MongoDB connection string      | mongodb://localhost:27017/finance-dashboard |
| JWT_SECRET            | JWT signing secret             | (required)                           |
| JWT_EXPIRE            | Token expiration               | 7d                                   |
| RATE_LIMIT_WINDOW_MS  | Rate limit window (ms)         | 900000 (15 min)                      |
| RATE_LIMIT_MAX        | Max requests per window        | 100                                  |
