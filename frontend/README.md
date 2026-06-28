# ResQeats Frontend

Flutter client for ResQeats. The app includes dashboard screens, blog browsing, content management, and API-backed product flows.

## Features

- Responsive dashboard layout
- Blog post browsing and management
- Post creation, updates, comments, and vote actions
- API base URL configuration through `RESQEATS_API_BASE_URL`
- Mobile, desktop, and web Flutter targets

## Tech Stack

- Flutter
- Dart
- HTTP
- Flutter SVG
- FL Chart

## Getting Started

### 1. Install dependencies

```bash
flutter pub get
```

### 2. Run with a backend URL

The app defaults to `http://localhost:5000`, but you can override it:

```bash
flutter run --dart-define=RESQEATS_API_BASE_URL=http://127.0.0.1:5000
```
