# ResQeats

ResQeats is a full-stack Flutter and Node.js application for food donation, inventory, supplier, beneficiary, complaint, collection, and content-management flows.

## Repository Structure

```text
frontend/   Flutter application for dashboard and content-management screens
backend/    Express and MongoDB API for blog, donation, product, supplier, beneficiary, and user flows
```

## Features

- Blog post, comment, and vote flows
- Product, supplier, donation, and order management APIs
- Beneficiary, reclamation, and collection endpoints
- File upload support for content images
- Flutter dashboard and content screens
- Docker Compose setup for local backend development

## Tech Stack

- Flutter and Dart
- Node.js and Express
- MongoDB and Mongoose
- Multer file uploads
- Docker and Docker Compose
- Charting and dashboard UI components

## Run Locally

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

Default API URL: `http://127.0.0.1:5000`

### Frontend

```bash
cd frontend
flutter pub get
flutter run --dart-define=RESQEATS_API_BASE_URL=http://127.0.0.1:5000
```
