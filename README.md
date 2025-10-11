# 📝 Task Management System

> Full-stack task management application built with Angular 17 and Express/Firebase, implementing Hexagonal Architecture and SOLID principles.

## 🌐 Production URLs

- **Frontend (Hosting):** https://taskproject-e03aa.web.app
- **Backend (Cloud Functions):** https://us-central1-taskproject-e03aa.cloudfunctions.net/api
- **Firebase Console:** https://console.firebase.google.com/project/taskproject-e03aa/overview
- **Repository:** [Tu GitHub Repo]

---

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Design Patterns](#design-patterns)
- [Contributing](#contributing)

---

## ✨ Features

### Core Functionality
- ✅ User authentication (email-based)
- ✅ Create, Read, Update, Delete tasks
- ✅ Mark tasks as completed/pending
- ✅ Task categorization (general, work, personal, shopping)
- ✅ Priority levels (low, medium, high)
- ✅ Search and filter tasks
- ✅ Responsive design (mobile, tablet, desktop)

### User Experience
- 🎨 Material Design UI
- 🔄 Real-time updates
- ⚡ Loading states and animations
- 🚫 Error handling with user-friendly messages
- ✅ Confirmation dialogs for destructive actions
- ♿ Accessibility (ARIA labels, keyboard navigation)

### Advanced Features
- 🔍 Full-text search across title and description
- 🏷️ Filter by category, priority, and completion status
- 📅 Sort by creation date (newest first)
- 🎯 Clean and intuitive interface

---

## 🏗️ Architecture

### Hexagonal Architecture (Clean Architecture)

This project implements **Hexagonal Architecture** (also known as Ports and Adapters or Clean Architecture) to achieve:
- 🎯 **Separation of Concerns**: Business logic independent of frameworks
- 🔄 **Testability**: Each layer can be tested in isolation
- 🔌 **Flexibility**: Easy to swap implementations (e.g., change database)
- 📈 **Scalability**: Modular structure that grows with the project

#### Backend Architecture

```
task-api/src/
├── domain/                    # Core Business Logic (No dependencies)
│   ├── entities/             # Business objects (Task, User)
│   │   ├── Task.ts          # Task entity with business rules
│   │   └── User.ts          # User entity
│   └── repositories/         # Interfaces (Ports)
│       ├── TaskRepository.ts
│       └── UserRepository.ts
│
├── application/              # Application Business Rules
│   ├── dtos/                # Data Transfer Objects
│   │   ├── TaskDTO.ts
│   │   └── UserDTO.ts
│   └── use-cases/           # Application-specific business rules
│       ├── CreateTaskUseCase.ts
│       ├── GetAllTasksUseCase.ts
│       ├── UpdateTaskUseCase.ts
│       ├── DeleteTaskUseCase.ts
│       └── LoginUserUseCase.ts
│
└── infrastructure/           # External Interfaces (Adapters)
    ├── config/              # External configurations
    │   └── firebase.ts     # Firebase initialization
    ├── http/               # HTTP layer
    │   ├── controllers/    # Request/Response handlers
    │   ├── routes/        # Route definitions
    │   └── middlewares/   # Error handling, logging
    └── persistence/        # Data persistence implementations
        ├── FirestoreTaskRepository.ts
        └── FirestoreUserRepository.ts
```

**Dependency Flow:** Infrastructure → Application → Domain (Dependencies point inward)

#### Frontend Architecture

```
task-app/src/app/
├── core/                     # Core functionality
│   ├── models/              # Domain models
│   ├── services/            # Business services
│   └── guards/              # Route guards
│
├── features/                # Feature modules (Smart Components)
│   ├── auth/               # Authentication feature
│   │   └── login/
│   └── tasks/              # Tasks feature
│       ├── task-list/      # Main task list view
│       ├── task-item/      # Individual task component
│       └── task-form-dialog/ # Task creation/edit dialog
│
└── shared/                  # Shared resources (Dumb Components)
    └── components/          # Reusable UI components
        └── confirm-dialog/
```

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 18
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** Firebase Firestore (NoSQL)
- **Hosting:** Firebase Cloud Functions
- **Architecture:** Hexagonal/Clean Architecture

### Frontend
- **Framework:** Angular 17 (Standalone Components)
- **Language:** TypeScript
- **UI Library:** Angular Material
- **State Management:** RxJS Observables
- **Styling:** SCSS + Material Theming
- **Hosting:** Firebase Hosting

### DevOps & Tools
- **Version Control:** Git
- **Package Manager:** npm
- **Build Tool:** Angular CLI, TypeScript Compiler
- **Deployment:** Firebase CLI
- **Testing:** Jest (Backend), Jasmine/Karma (Frontend)

---

## 📁 Project Structure

```
proy/
├── task-api/                 # Backend application
│   ├── src/
│   │   ├── domain/          # Business entities and interfaces
│   │   ├── application/     # Use cases and DTOs
│   │   ├── infrastructure/  # Framework implementations
│   │   ├── app.ts          # Express app configuration
│   │   ├── server.ts       # Local server entry point
│   │   └── index.ts        # Firebase Functions entry point
│   ├── dist/               # Compiled JavaScript
│   ├── package.json
│   ├── tsconfig.json
│   ├── firebase.json
│   └── firestore.rules     # Security rules
│
├── task-app/                # Frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/       # Core services and models
│   │   │   ├── features/   # Feature modules
│   │   │   └── shared/     # Shared components
│   │   ├── environments/   # Environment configs
│   │   ├── styles.scss     # Global styles
│   │   └── index.html
│   ├── dist/               # Build output
│   ├── package.json
│   ├── angular.json
│   └── firebase.json
│
├── ARCHITECTURE_ANALYSIS.md      # Architecture evaluation
├── DEPLOYMENT_GUIDE.md           # Deployment instructions
├── PRE_DEPLOYMENT_CHECKLIST.md  # Pre-deploy checklist
├── PRODUCTION_OPTIMIZATION.md    # Optimization guide
├── QUICK_COMMANDS.md             # Quick reference
├── deploy-production.bat         # Automated deploy (Windows)
├── deploy-production.sh          # Automated deploy (Linux/Mac)
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites

```bash
# Node.js 18+
node --version

# npm
npm --version

# Firebase CLI
npm install -g firebase-tools

# Angular CLI
npm install -g @angular/cli
```

### Quick Start (Local Development)

1. **Clone the repository**
   ```bash
   git clone [YOUR-REPO-URL]
   cd proy
   ```

2. **Backend Setup**
   ```bash
   cd task-api
   npm install
   
   # Configure Firebase (download serviceAccountKey.json)
   # Place it in task-api/serviceAccountKey.json
   
   # Start development server
   npm run dev
   # API running on http://localhost:3000
   ```

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd task-app
   npm install
   
   # Update environment.ts with local API URL
   # apiUrl: 'http://localhost:3000'
   
   # Start development server
   npm start
   # App running on http://localhost:4200
   ```

4. **Open browser**
   - Navigate to `http://localhost:4200`
   - Enter any email to login
   - Start creating tasks!

---

## 🌐 Deployment

### Quick Deploy (Automated)

```bash
# Windows
deploy-production.bat

# Linux/Mac
chmod +x deploy-production.sh
./deploy-production.sh
```

### Manual Deployment

For detailed step-by-step instructions, see **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

**Summary:**

1. **Setup Firebase Project**
   ```bash
   firebase login
   # Create project in Firebase Console
   # Enable Firestore + Cloud Functions (Blaze Plan)
   ```

2. **Deploy Backend**
   ```bash
   cd task-api
   npm run build
   firebase deploy --only functions
   # Note the API URL
   ```

3. **Update Frontend Config**
   ```typescript
   // task-app/src/environments/environment.prod.ts
   export const environment = {
     production: true,
     apiUrl: 'YOUR_CLOUD_FUNCTION_URL'
   };
   ```

4. **Deploy Frontend**
   ```bash
   cd task-app
   ng build --configuration production
   firebase deploy --only hosting
   ```

---

## 📡 API Documentation

### Base URL
```
Development: http://localhost:3000
Production:  https://us-central1-PROJECT.cloudfunctions.net/api
```

### Endpoints

#### Authentication

**Login/Create User**
```http
POST /users/login
Content-Type: application/json

{
  "email": "user@example.com"
}

Response: 200 OK
{
  "id": "user_id",
  "email": "user@example.com",
  "createdAt": "2025-01-15T10:00:00Z"
}
```

#### Tasks

**Get All Tasks**
```http
GET /tasks?userId={userId}&category={category}&priority={priority}&completed={boolean}&search={text}

Response: 200 OK
[
  {
    "id": "task_id",
    "userId": "user_id",
    "title": "Task title",
    "description": "Task description",
    "completed": false,
    "category": "work",
    "priority": "high",
    "createdAt": "2025-01-15T10:00:00Z",
    "updatedAt": "2025-01-15T10:00:00Z"
  }
]
```

**Create Task**
```http
POST /tasks?userId={userId}
Content-Type: application/json

{
  "title": "New task",
  "description": "Task description",
  "category": "work",
  "priority": "medium"
}

Response: 201 Created
{
  "id": "new_task_id",
  ...
}
```

**Update Task**
```http
PUT /tasks/{taskId}?userId={userId}
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true,
  "priority": "low"
}

Response: 200 OK
{
  "id": "task_id",
  ...
}
```

**Delete Task**
```http
DELETE /tasks/{taskId}?userId={userId}

Response: 204 No Content
```

### Query Parameters

- `userId` (required): User identifier
- `category`: Filter by category (general, work, personal, shopping)
- `priority`: Filter by priority (low, medium, high)
- `completed`: Filter by completion status (true/false)
- `search`: Search in title and description (case-insensitive)

---

## 🎨 Design Patterns

### Backend Patterns

#### 1. Repository Pattern
Abstracts data persistence layer:
```typescript
// Domain - Interface (Port)
export interface TaskRepository {
  findAll(userId: string): Promise<Task[]>;
  create(data: CreateTaskData): Promise<Task>;
  // ...
}

// Infrastructure - Implementation (Adapter)
export class FirestoreTaskRepository implements TaskRepository {
  async findAll(userId: string): Promise<Task[]> {
    // Firestore-specific implementation
  }
}
```

#### 2. Dependency Injection
Inversion of control for testability:
```typescript
export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}
  
  async execute(data: CreateTaskData): Promise<Task> {
    return await this.taskRepository.create(data);
  }
}
```

#### 3. Data Transfer Objects (DTO)
Separate internal and external representations:
```typescript
export interface TaskResponseDTO {
  id: string;
  title: string;
  // ... exposed fields only
}
```

#### 4. Singleton Pattern
Single Firebase instance:
```typescript
export default class FirebaseService {
  private static instance: FirebaseService;
  
  static getInstance(): FirebaseService {
    if (!FirebaseService.instance) {
      FirebaseService.instance = new FirebaseService();
    }
    return FirebaseService.instance;
  }
}
```

### Frontend Patterns

#### 1. Service Layer Pattern
Centralized API communication:
```typescript
@Injectable({ providedIn: 'root' })
export class TaskApiService {
  getTasks(userId: string, filters?: TaskFilters): Observable<Task[]>
}
```

#### 2. Observable Pattern
Reactive data streams:
```typescript
tasks$ = this.taskApiService.getTasks(userId).pipe(
  map(tasks => tasks.filter(t => !t.completed)),
  shareReplay(1)
);
```

#### 3. Guard Pattern
Route protection:
```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated();
};
```

#### 4. Component Communication
Smart/Dumb component pattern:
- **Smart**: task-list (manages state, API calls)
- **Dumb**: task-item (presentational only)

### SOLID Principles Applied

✅ **S**ingle Responsibility: Each class has one reason to change
✅ **O**pen/Closed: Open for extension, closed for modification
✅ **L**iskov Substitution: Interfaces can be substituted
✅ **I**nterface Segregation: Specific, focused interfaces
✅ **D**ependency Inversion: Depend on abstractions, not concretions

---

## 🧪 Testing

### Backend Tests
```bash
cd task-api
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test -- --coverage
```

### Frontend Tests
```bash
cd task-app
npm test

# Headless mode
npm test -- --browsers=ChromeHeadless --watch=false
```

---

## 🔒 Security

- ✅ CORS configuration for specific domains
- ✅ Input validation on all endpoints
- ✅ User-specific data isolation (userId checks)
- ✅ Firestore security rules (production-ready)
- ✅ Environment-based configuration
- ✅ Service account key not in repository

---

## 📊 Performance Optimizations

- ⚡ Angular AOT compilation
- ⚡ Code splitting and lazy loading
- ⚡ Firebase CDN for static assets
- ⚡ Firestore indexed queries
- ⚡ HTTP caching headers
- ⚡ Optimized build size

---

## 🤝 Contributing

This is a technical challenge project. For questions or suggestions:

1. Check documentation files (DEPLOYMENT_GUIDE.md, etc.)
2. Review architecture diagrams
3. Follow established patterns

---

## 📄 License

MIT

---

## 👨‍💻 Author

Desarrollado como parte del challenge técnico de FullStack Developer para ATOM.

---

## 📚 Additional Documentation

- [ARCHITECTURE_ANALYSIS.md](./ARCHITECTURE_ANALYSIS.md) - Detailed architecture review
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Step-by-step deployment
- [PRE_DEPLOYMENT_CHECKLIST.md](./PRE_DEPLOYMENT_CHECKLIST.md) - Pre-deployment checklist
- [PRODUCTION_OPTIMIZATION.md](./PRODUCTION_OPTIMIZATION.md) - Production optimizations
- [QUICK_COMMANDS.md](./QUICK_COMMANDS.md) - Command reference

---

## 🎯 Challenge Compliance

✅ Angular 17 frontend
✅ Express + TypeScript backend
✅ Firebase Cloud Functions hosting
✅ Firebase Firestore database
✅ Hexagonal Architecture
✅ SOLID principles
✅ Multiple design patterns
✅ Responsive design
✅ Complete CRUD operations
✅ Authentication system
✅ Clean, documented code
✅ Production deployment ready

---

Made with ❤️ using Angular, Express, and Firebase
