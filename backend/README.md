# backend-BlogsApp

Backend service for the `ResQeats` prototype. The API combines blog features with donation, inventory, supplier, beneficiary, complaint, and collection flows.

## What It Does

- CRUD for blog posts and comments
- Product, supplier, donation, and order management endpoints
- Beneficiary and reclamation flows
- File upload support for blog images
- MongoDB-backed REST API for the Flutter client

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- Multer
- Morgan
- Docker / Docker Compose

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

## Current Status

This repository is a working prototype. The API surface is broad, but the next improvements should be:

- route validation
- test coverage
- endpoint documentation
- environment configuration cleanup
- tighter module naming consistency

## Related Repository

- `Flutter-blogsApp` is the client application that consumes this API.
