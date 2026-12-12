# Store App API

A REST API built with Node.js, Express, Sequelize, and MySQL.

## Prerequisites

- Node.js 18 or newer
- npm
- MySQL

## Installation

1. Clone the repository and enter the project directory:

```bash
cd projek
```

2. Install the dependencies:

```bash
npm install
```

3. Create a MySQL database:

```sql
CREATE DATABASE your_database;
```

4. Create the environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt, use:

```cmd
copy .env.example .env
```

## Database Setup

The model is loaded when the application starts. For the first setup, enable automatic table creation by changing this line in `index.js`:

```js
// await sequelize.sync();
```

to:

```js
await sequelize.sync();
```

Start the app once, then you may keep or remove automatic synchronization. For development, `sequelize.sync({ alter: true })` can be used instead, but is not recommended for production.

## Running the Application

Start the server with Node.js:

```bash
node index.js
```

If Nodemon is installed globally, it can be used for automatic restarts:

```bash
nodemon index.js
```

## Troubleshooting

- **Database connection failed:** verify that MySQL is running and that `DATABASE_NAME`, `DATABASE_HOST`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD` are correct.
- **Unknown database:** create the database using the SQL command above.
- **Token verification failed:** make sure `JWT_KEY` is the same in every running environment and that the request uses `Bearer <jwt-token>`.
- **Table does not exist:** enable `sequelize.sync()` in `index.js` and start the server once.
