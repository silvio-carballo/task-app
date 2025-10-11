# ⚡ Comandos Rápidos - Quick Reference

## 🚀 Deployment Commands

### First Time Setup
```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize project (run in each directory)
cd task-api
firebase init

cd task-app
firebase init hosting
```

### Backend Deployment
```bash
cd task-api

# Build
npm run build

# Deploy Functions
firebase deploy --only functions

# Deploy Functions + Firestore Rules
firebase deploy --only functions,firestore:rules

# View logs
firebase functions:log --only api
```

### Frontend Deployment
```bash
cd task-app

# Build for production
ng build --configuration production

# Deploy to Hosting
firebase deploy --only hosting

# Preview before deploy
firebase hosting:channel:deploy preview
```

### Complete Deployment (Both)
```bash
# From root directory (D:\proy)
cd task-api && npm run build && firebase deploy --only functions && \
cd ../task-app && ng build --configuration production && firebase deploy --only hosting
```

---

## 🔍 Testing & Debugging

### Test Backend Locally
```bash
cd task-api

# Run dev server
npm run dev

# Test endpoint
curl http://localhost:3000/tasks?userId=test@example.com
```

### Test Frontend Locally
```bash
cd task-app

# Run dev server
ng serve

# Open browser
# http://localhost:4200
```

### Test Production Backend
```bash
# Get all tasks
curl "https://us-central1-PROJECT.cloudfunctions.net/api/tasks?userId=test@example.com"

# Create task
curl -X POST \
  "https://us-central1-PROJECT.cloudfunctions.net/api/tasks?userId=test@example.com" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "Testing production API",
    "category": "work",
    "priority": "high"
  }'

# Update task
curl -X PUT \
  "https://us-central1-PROJECT.cloudfunctions.net/api/tasks/TASK_ID?userId=test@example.com" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "completed": true
  }'

# Delete task
curl -X DELETE \
  "https://us-central1-PROJECT.cloudfunctions.net/api/tasks/TASK_ID?userId=test@example.com"
```

---

## 📊 Monitoring Commands

### View Logs
```bash
# Real-time logs
firebase functions:log --only api --follow

# Last 100 logs
firebase functions:log --only api --lines 100

# Filter errors only
firebase functions:log --only api | grep ERROR
```

### Function Stats
```bash
# List all functions
firebase functions:list

# Function config
firebase functions:config:get

# Set config
firebase functions:config:set app.env="production"
```

### Hosting Stats
```bash
# List hosting sites
firebase hosting:sites:list

# View current release
firebase hosting:channel:list
```

---

## 🛠️ Configuration Commands

### Firestore
```bash
# Deploy rules only
firebase deploy --only firestore:rules

# Deploy indexes only
firebase deploy --only firestore:indexes

# Deploy both
firebase deploy --only firestore
```

### Firebase Project
```bash
# List projects
firebase projects:list

# Switch project
firebase use PROJECT_ID

# View current project
firebase use

# Add project alias
firebase use --add
```

---

## 🔄 Update & Rollback

### Update Code
```bash
# Backend update
cd task-api
# Make changes...
npm run build
firebase deploy --only functions

# Frontend update
cd task-app
# Make changes...
ng build --configuration production
firebase deploy --only hosting
```

### Rollback
```bash
# Hosting rollback (not direct, need to redeploy previous version)
firebase hosting:channel:deploy previous

# Functions - deploy previous code from git
git checkout <previous-commit>
cd task-api
npm run build
firebase deploy --only functions
```

---

## 🧹 Cleanup Commands

### Local Cleanup
```bash
# Clean build artifacts
cd task-api
rm -rf dist/

cd task-app
rm -rf dist/

# Reinstall dependencies
cd task-api
rm -rf node_modules/
npm install

cd task-app
rm -rf node_modules/
npm install
```

### Firebase Cleanup
```bash
# Delete specific function
firebase functions:delete api

# Clear hosting cache
firebase hosting:channel:delete live
```

---

## 🔐 Security Commands

### Service Account
```bash
# Generate new service account key
# Go to: Firebase Console → Project Settings → Service Accounts
# Click "Generate new private key"
# Save as: task-api/serviceAccountKey.json
```

### Environment Variables
```bash
# Set secrets
firebase functions:config:set \
  app.secret="your-secret" \
  app.api_key="your-key"

# Get all config
firebase functions:config:get

# Clone config to another environment
firebase functions:config:clone --from=production
```

---

## 📦 Package Management

### Backend Dependencies
```bash
cd task-api

# Install dependency
npm install <package-name>

# Install dev dependency
npm install -D <package-name>

# Update dependencies
npm update

# Audit security
npm audit
npm audit fix
```

### Frontend Dependencies
```bash
cd task-app

# Install dependency
npm install <package-name>

# Update Angular
ng update @angular/cli @angular/core

# Update all packages
npm update
```

---

## 🎯 Quick Fixes

### Fix: CORS Error
```typescript
// task-api/src/app.ts
app.use(cors({
  origin: true, // Allow all (for testing)
  credentials: true
}));
```
Then: `npm run build && firebase deploy --only functions`

### Fix: Module Not Found
```bash
cd task-api
rm -rf node_modules/ package-lock.json
npm install
npm run build
firebase deploy --only functions
```

### Fix: Hosting 404 on Refresh
```json
// task-app/firebase.json
{
  "hosting": {
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```
Then: `firebase deploy --only hosting`

### Fix: Cold Start Slow
```typescript
// task-api/src/index.ts
export const api = functions
  .runWith({
    minInstances: 1 // Keep warm (costs ~$0.05/day)
  })
  .https.onRequest(app);
```
Then: `npm run build && firebase deploy --only functions`

---

## 🚨 Emergency Commands

### Stop All Functions
```bash
# Delete all functions
firebase functions:delete api --force

# Or disable in Firebase Console
# Functions → api → Click "..." → Delete
```

### Emergency Rollback
```bash
# Revert to previous git commit
git log --oneline
git checkout <commit-hash>

# Redeploy
cd task-api
npm run build
firebase deploy --only functions

cd task-app
ng build --configuration production
firebase deploy --only hosting
```

### Clear Everything and Start Fresh
```bash
# Backend
cd task-api
rm -rf dist/ node_modules/
npm install
npm run build

# Frontend  
cd task-app
rm -rf dist/ .angular/ node_modules/
npm install
ng build --configuration production

# Redeploy
cd task-api
firebase deploy --only functions

cd task-app
firebase deploy --only hosting
```

---

## 📱 Mobile Testing

### Test Responsive
```bash
# Run with custom host (for mobile testing)
cd task-app
ng serve --host 0.0.0.0

# Access from mobile on same network
http://YOUR-IP:4200
```

---

## 🎓 Useful Shortcuts

### One-liner Deploy
```bash
# Backend
cd task-api && npm run build && firebase deploy --only functions && cd ..

# Frontend
cd task-app && ng build --configuration production && firebase deploy --only hosting && cd ..

# Both
cd task-api && npm run build && firebase deploy --only functions && cd ../task-app && ng build --configuration production && firebase deploy --only hosting && cd ..
```

### Automated Script
```bash
# Windows
deploy-production.bat

# Linux/Mac
chmod +x deploy-production.sh
./deploy-production.sh
```

---

## 📚 Documentation Links

- Firebase CLI: https://firebase.google.com/docs/cli
- Cloud Functions: https://firebase.google.com/docs/functions
- Hosting: https://firebase.google.com/docs/hosting
- Firestore: https://firebase.google.com/docs/firestore
- Angular CLI: https://angular.io/cli

---

## 🔢 Status Codes Reference

### HTTP Status Codes Used
- `200` - OK (successful GET/PUT)
- `201` - Created (successful POST)
- `204` - No Content (successful DELETE)
- `400` - Bad Request (validation error)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error (server error)

---

## 💡 Pro Tips

### Faster Builds
```bash
# Backend: Use watch mode
cd task-api
npm run dev  # Auto-rebuilds on changes

# Frontend: Use watch mode
cd task-app
ng build --watch
```

### Debug Production Issues
```bash
# Enable source maps (temporary)
# angular.json
{
  "configurations": {
    "production": {
      "sourceMap": true  // Temporarily enable for debugging
    }
  }
}
```

### Test Production Build Locally
```bash
# Backend
cd task-api
npm run build
node dist/server.js

# Frontend
cd task-app
ng build --configuration production
npx http-server dist/task-app/browser -p 8080
```

---

⚡ **Keep this file handy for quick reference during deployment!**
