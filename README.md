# E-Commerce Backend

A backend API for an e-commerce website built using Node.js, Express.js, and PostgreSQL.

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- Nodemailer
- dotenv

## Project Structure

backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── models/
│   │   └── user.models.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   └── services/
│       └── emailService.js
│
├── schema.sql
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md

## Installation

Clone the repository:

    git clone <repository-url>

Go to the backend directory:

    cd backend

Install dependencies:

    npm install

## Database Setup

Create the PostgreSQL database:

    CREATE DATABASE ecommerce;

Load the schema:

    psql -U postgres -d ecommerce -f schema.sql

## Environment Variables

Create a .env file in the backend root directory.

    DB_USER=postgres
    DB_HOST=localhost
    DB_NAME=ecommerce
    DB_PASSWORD=your_database_password
    DB_PORT=5432

    EMAIL_USER=your_email@gmail.com
    EMAIL_APP_PASSWORD=your_google_app_password

    PORT=5000

Never upload the .env file to GitHub.

## Authentication

Authentication is handled by the authentication controller.

Login flow:

    Email + Password
          ↓
    Find user by email
          ↓
    Check if user exists
          ↓
    Compare password using bcrypt
          ↓
    Login successful

Passwords are hashed using bcrypt and are never stored as plain text.

## Email OTP Verification

The application uses email OTP verification.

    User Registration
          ↓
    Generate OTP
          ↓
    Store OTP securely
          ↓
    Send OTP through Gmail
          ↓
    User enters OTP
          ↓
    Verify OTP
          ↓
    Email verified

## Main Features

### User

- User registration
- User login
- Password hashing
- Email verification
- User profile management

### Products

- Create products
- View products
- Update products
- Delete products
- Product categories
- Product images
- Product variants

### Cart

- Add products to cart
- Update quantity
- Remove products
- View cart

### Orders

- Create orders
- View orders
- Order status
- Payment status
- Shipping address

### Admin

- Admin authentication
- Product management
- Category management
- Order management
- User management

## Database

The project uses PostgreSQL.

Main tables:

- users
- categories
- products
- product_images
- product_variants
- cart
- cart_items
- orders
- order_items

Foreign keys are used to maintain relationships between tables.

## Running the Server

Start the development server:

    npm run dev

Or:

    node app.js

The server will run on:

    http://localhost:5000

## API Endpoints

### Authentication

    POST /api/auth/register
    POST /api/auth/login
    POST /api/auth/verify-email

### Users

    GET /api/users/profile
    PUT /api/users/profile

### Products

    GET /api/products
    POST /api/products
    PUT /api/products/:id
    DELETE /api/products/:id

### Cart

    GET /api/cart
    POST /api/cart
    PUT /api/cart/:id
    DELETE /api/cart/:id

### Orders

    POST /api/orders
    GET /api/orders
    GET /api/orders/:id

## Security

- Password hashing with bcrypt
- Environment variables for secrets
- Parameterized SQL queries
- Email OTP verification
- Input validation
- Authentication and authorization
- Generic server error responses
- .env excluded from Git

## Planned Improvements

- JWT authentication
- Refresh tokens
- Admin dashboard
- Payment gateway integration
- Product search and filtering
- Rate limiting
- Advanced validation
- Order tracking

## Author

Anjan Saklani

B.Tech CSE Student

## License

This project is created for educational and portfolio purposes.
