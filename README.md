# ResQeats

ResQeats is a full-stack prototype that combines a Flutter client with a Node.js and MongoDB backend. The product explores blog/content flows alongside food donation, inventory, supplier, beneficiary, complaint, and collection management features.

## Repository Structure

```text
frontend/   Flutter application for dashboard and blog-oriented product screens
backend/    Express and MongoDB API for blog, donation, product, supplier, beneficiary, and user flows
```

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

## Current Status

This is a prototype repository. It is useful as a portfolio sample for full-stack product breadth, Flutter UI work, REST API design, and MongoDB-backed CRUD flows. The next improvements should be endpoint validation, authentication hardening, automated tests, and screenshots of the main product flows.

## Notes

This monorepo replaces the older split repositories `Flutter-blogsApp` and `backend-BlogsApp` for recruiter-facing presentation.
