# 🚀 Task Management System - Proyecto Desplegado

## 🌐 URLs de Producción

- **Frontend:** https://taskproject-e03aa.web.app
- **Backend API:** https://us-central1-taskproject-e03aa.cloudfunctions.net/api
- **Firebase Console:** https://console.firebase.google.com/project/taskproject-e03aa/overview

---

## 📁 Estructura del Proyecto

```
proy/
├── task-api/              # Backend (Express + TypeScript + Firebase)
│   ├── src/
│   │   ├── domain/       # Entidades y repositorios (interfaces)
│   │   ├── application/  # Casos de uso y DTOs
│   │   └── infrastructure/ # Implementaciones (Firestore, HTTP)
│   ├── dist/             # Código compilado
│   ├── firebase.json     # Configuración Firebase Functions
│   ├── .firebaserc       # Proyecto Firebase
│   └── package.json
│
├── task-app/             # Frontend (Angular 17)
│   ├── src/
│   │   └── app/
│   │       ├── core/     # Servicios y modelos
│   │       ├── features/ # Componentes principales
│   │       └── shared/   # Componentes compartidos
│   ├── dist/             # Build de producción
│   ├── firebase.json     # Configuración Firebase Hosting
│   └── package.json
│
├── README.md             # Documentación principal
├── QUICK_COMMANDS.md     # Comandos útiles
└── FIREBASE_COST_OPTIMIZATION.md # Optimización de costos
```

---

## 🔄 Actualizar Después de Cambios

### Backend
```bash
cd D:\proy\task-api
npm run build
firebase deploy --only functions
```

### Frontend
```bash
cd D:\proy\task-app
ng build --configuration production
firebase deploy --only hosting
```

### Ambos (Script rápido)
```bash
# Backend
cd D:\proy\task-api
npm run build
firebase deploy --only functions

# Frontend
cd D:\proy\task-app
ng build --configuration production
firebase deploy --only hosting
```

---

## 🔑 Archivos Sensibles (NO SUBIR A GITHUB)

⚠️ **IMPORTANTE:** Estos archivos NO deben subirse al repositorio:

```
task-api/serviceAccountKey.json          ← Credenciales de Firebase
task-api/node_modules/                   ← Dependencias
task-app/node_modules/                   ← Dependencias
task-api/dist/                           ← Build temporal
task-app/dist/                           ← Build temporal
.firebase/                               ← Caché de Firebase
```

El archivo `.gitignore` en la raíz ya está configurado para ignorar estos archivos.

---

## 📊 Endpoints de la API

### Usuarios
- `POST /users/login` - Login o crear usuario

### Tareas
- `GET /tasks?userId={id}` - Obtener todas las tareas
- `POST /tasks?userId={id}` - Crear tarea
- `PUT /tasks/:id?userId={id}` - Actualizar tarea
- `DELETE /tasks/:id?userId={id}` - Eliminar tarea

### Health Check
- `GET /health` - Verificar estado del servidor

---

## 💰 Costos Actuales

**Firebase Blaze Plan (Pay-as-you-go):**
- Hosting: $0.00 (dentro de free tier)
- Firestore: $0.00 (dentro de free tier)
- Cloud Functions: ~$0.20-0.50/mes

**Configuración actual optimizada:**
- `minInstances: 0` (no mantiene instancias activas)
- `memory: 128MB` (mínimo necesario)
- `maxInstances: 10` (límite de escalado)

---

## 🛡️ Seguridad

### Firestore Rules (Actual)
```javascript
// Permitir acceso completo para demo
// En producción real, validar userId
match /tasks/{taskId} {
  allow read, write: if true;
}
```

### CORS
```typescript
// Configurado para permitir todos los orígenes
origin: '*'
```

---

## 🎯 Arquitectura Implementada

### Hexagonal Architecture (Backend)
```
Domain (Núcleo)
  ↓
Application (Casos de Uso)
  ↓
Infrastructure (Adaptadores)
```

### Feature-Based (Frontend)
```
Core (Servicios compartidos)
  ↓
Features (Smart Components)
  ↓
Shared (Dumb Components)
```

---

## ✅ Checklist de Producción

- [x] Backend desplegado en Cloud Functions
- [x] Frontend desplegado en Firebase Hosting
- [x] Firestore Database habilitado
- [x] Firestore Rules configuradas
- [x] CORS configurado
- [x] Environment variables actualizadas
- [x] Build optimizado para producción
- [x] URLs documentadas
- [x] Archivos innecesarios eliminados
- [x] .gitignore configurado

---

## 📚 Documentación Disponible

1. **README.md** - Documentación completa del proyecto
2. **QUICK_COMMANDS.md** - Comandos rápidos de referencia
3. **FIREBASE_COST_OPTIMIZATION.md** - Estrategias para minimizar costos

---

## 🔧 Stack Tecnológico

**Backend:**
- Node.js 18
- Express.js
- TypeScript
- Firebase Cloud Functions
- Firebase Firestore

**Frontend:**
- Angular 17
- TypeScript
- Angular Material
- SCSS
- RxJS

**DevOps:**
- Firebase CLI
- Firebase Hosting
- Git

---

## 🎓 Patrones y Principios

### Patrones Implementados
- ✅ Repository Pattern
- ✅ Dependency Injection
- ✅ Singleton Pattern
- ✅ DTO Pattern
- ✅ Guard Pattern

### Principios SOLID
- ✅ Single Responsibility
- ✅ Open/Closed
- ✅ Liskov Substitution
- ✅ Interface Segregation
- ✅ Dependency Inversion

---

## 📞 Contacto y Soporte

Para cualquier duda sobre el proyecto:
- Firebase Console: https://console.firebase.google.com/project/taskproject-e03aa
- Documentación Firebase: https://firebase.google.com/docs

---

## ⚡ Comandos Rápidos

```bash
# Ver logs de Cloud Functions
firebase functions:log --only api

# Ver uso y costos
# Firebase Console → Usage and billing

# Eliminar proyecto (después de evaluación)
# Firebase Console → Project Settings → Delete project
```

---

## 🎉 Estado: PRODUCCIÓN ✅

Aplicación funcionando correctamente en:
- Frontend: https://taskproject-e03aa.web.app
- Backend: https://us-central1-taskproject-e03aa.cloudfunctions.net/api

Última actualización: 11 de octubre de 2025
