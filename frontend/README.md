# Flutter-blogsApp

Flutter client for the `ResQeats` prototype. The app mixes dashboard-style UI, blog browsing, and content management flows backed by the Node API in `backend-BlogsApp`.

## What It Does

- displays a responsive dashboard layout
- fetches and manages blog posts from the backend API
- supports post creation, updates, comments, and vote actions
- includes mobile, desktop, and web Flutter targets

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

## Current Status

This repository is a functional prototype and a good UI learning sample. To become portfolio-grade, it still needs:

- screenshots of the main flows
- a cleaner domain story in the UI
- widget tests around blog and dashboard screens
- better separation between demo dashboard widgets and product-specific features

## Related Repository

- `backend-BlogsApp` provides the REST API used by this application.
