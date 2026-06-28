# ResQeats Backend

Express API for ResQeats. The service combines blog/content features with donation, inventory, supplier, beneficiary, complaint, and collection flows.

## Features

- CRUD routes for blog posts and comments
- Product, supplier, donation, and order management endpoints
- Beneficiary and reclamation flows
- File upload support for blog images
- MongoDB-backed REST API for the Flutter client

## Tech Stack

- Node.js
- Express
- MongoDB and Mongoose
- Multer
- Morgan
- Docker and Docker Compose

## Project Structure

```text
controllers/
middlewares/
models/
public/
routes/
server.js
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` if you want local overrides:

```env
PORT=5000
DB_URL=mongodb://127.0.0.1:27017
```

### 3. Run locally

```bash
npm start
```

### 4. Run with Docker

```bash
docker compose up --build
```

## Main API Areas

- `/blogpost`
- `/donation`
- `/product`
- `/fournisseur`
- `/beneficiaire`
- `/commande`
- `/reclamation`
- `/autocollect`
- `/user`
