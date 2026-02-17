# Smart Product Dashboard

Angular 16 application demonstrating production-ready architecture with RxJS, lazy loading, and performance optimizations.

## Features

- ✅ Core Module with Interceptors
- ✅ Shared Module with Reusable Components
- ✅ Lazy Loaded Feature Modules
- ✅ RxJS State Management
- ✅ OnPush Change Detection Strategy
- ✅ Memory Leak Prevention
- ✅ Auto-refresh with Interval
- ✅ Comprehensive Testing Setup

## Installation

```bash
npm install
```

## Development server

```bash
npm start
```

Navigate to `http://localhost:4200/`

## Build

```bash
npm run build
```

## Running tests

```bash
npm test
```

## Running tests with coverage

```bash
npm run test:coverage
```

Coverage report will be available in `coverage/index.html`

## Architecture Highlights

### Core Module
- HTTP Interceptors (Auth)
- Singleton Services (Logger)

### Shared Module
- Reusable Components (LoadingSpinner)
- Common Pipes

### Products Feature Module (Lazy Loaded)
- Product List with trackBy optimization
- Product Detail with OnPush
- Search Bar with RxJS operators (debounceTime, distinctUntilChanged, switchMap)
- Product Service with shareReplay
- Product State Service with BehaviorSubject

### Dashboard Component
- forkJoin for parallel HTTP calls
- Auto-refresh with interval
- OnPush change detection

## Key Concepts Demonstrated

1. **RxJS Operators**: debounceTime, distinctUntilChanged, switchMap, shareReplay, takeUntil
2. **Performance**: OnPush, trackBy, lazy loading
3. **State Management**: BehaviorSubject pattern
4. **Memory Management**: async pipe, takeUntil pattern
5. **Testing**: Unit tests with TestBed, HttpClientTestingModule

## Project Structure

```
src/app/
├── core/                    # Singleton services and interceptors
├── shared/                  # Reusable components
├── features/products/       # Lazy loaded feature module
├── dashboard/              # Dashboard component
└── app-routing.module.ts   # Root routing
```
