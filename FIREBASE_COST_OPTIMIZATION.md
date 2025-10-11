# 💰 Estrategias para Minimizar Costos en Firebase

## 🎯 Objetivo: Mantener Costos < $1/mes

---

## ✅ Estrategia 1: Configurar Presupuesto ($1-5)

### Paso 1: Habilitar Facturación con Límite

1. **Firebase Console** → Tu proyecto
2. **⚙️ Project Settings** → **Usage and billing**
3. Click **"Modify plan"** → **"Blaze Plan"**
4. **IMPORTANTE:** Configurar budget ANTES de deploy

### Paso 2: Configurar Budget en Google Cloud Console

```bash
1. Ve a: https://console.cloud.google.com/billing
2. Budgets & alerts → CREATE BUDGET
3. Configuración:

   Budget name: Firebase Demo Budget
   
   Budget amount: $5.00
   
   Alert thresholds:
   ✅ 50% ($2.50)
   ✅ 75% ($3.75)
   ✅ 90% ($4.50)
   ✅ 100% ($5.00)
   
   Email: tu-email@gmail.com
```

### Resultado:
- ✅ Recibirás emails cuando gastes $2.50, $3.75, $4.50, $5
- ✅ Puedes apagar servicios si llegas al límite
- ⚠️ Google NO corta automáticamente (pero puedes eliminar proyecto)

---

## ✅ Estrategia 2: Optimizar Cloud Functions (Reducir Costos)

### Configuración Económica en `task-api/src/index.ts`

```typescript
import * as functions from 'firebase-functions';
import { createApp } from './app';

const app = createApp();

// ⚡ CONFIGURACIÓN ECONÓMICA
export const api = functions
  .region('us-central1')  // Región más barata
  .runWith({
    memory: '128MB',      // Mínimo (suficiente para API REST)
    timeoutSeconds: 30,   // Timeout corto (30s en vez de 60s)
    minInstances: 0,      // ⭐ CLAVE: No mantener instancias activas
    maxInstances: 3       // Limitar escalado (protección)
  })
  .https.onRequest(app);
```

**Impacto:**
- ✅ `minInstances: 0` ahorra ~$0.40/día (sin instancias idle)
- ✅ `memory: 128MB` reduce costo por invocación
- ✅ `maxInstances: 3` previene escalado costoso inesperado

---

## ✅ Estrategia 3: Limitar Operaciones de Firestore

### Optimizar Queries en Repositorio

```typescript
// task-api/src/infrastructure/persistence/FirestoreTaskRepository.ts

async findAll(userId: string, filters?: TaskFilters): Promise<Task[]> {
  let query: FirebaseFirestore.Query = this.db
    .collection(this.collection)
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .limit(100);  // ⭐ LIMITAR resultados (evitar lecturas excesivas)

  // Resto del código...
}
```

### Frontend: Caché Local

```typescript
// task-app/src/app/core/services/task-api.service.ts

private tasksCache$ = new BehaviorSubject<Task[] | null>(null);

getTasks(userId: string, filters?: TaskFilters): Observable<Task[]> {
  // ⭐ Retornar caché si existe y no hay filtros
  if (!filters && this.tasksCache$.value) {
    return this.tasksCache$.asObservable().pipe(
      filter(tasks => tasks !== null),
      map(tasks => tasks!)
    );
  }

  return this.http.get<Task[]>(`${this.apiUrl}/tasks`, { 
    params: { userId, ...filters } 
  }).pipe(
    tap(tasks => {
      if (!filters) {
        this.tasksCache$.next(tasks);  // Guardar en caché
      }
    })
  );
}
```

---

## ✅ Estrategia 4: Monitorear Uso Diariamente

### Dashboard de Monitoreo

```bash
1. Firebase Console → Usage and billing
2. Revisar diariamente durante demo:
   
   Cloud Functions:
   - Invocations: Debe ser < 1,000/día para demo
   - Compute time: Debe ser < 10K GB-seconds/día
   
   Firestore:
   - Document reads: Debe ser < 5,000/día para demo
   - Document writes: Debe ser < 1,000/día
```

### Alertas Automáticas

```bash
# Firebase CLI - Ver uso
firebase projects:list
firebase functions:log --only api --lines 100

# Ver facturación
gcloud billing accounts list
gcloud billing budgets list
```

---

## ✅ Estrategia 5: Eliminar Proyecto Después de Evaluación

### Plan de Eliminación

```bash
DÍA 1-7: Challenge bajo evaluación
  → Proyecto activo
  → Costo estimado: $0.05-0.20

DÍA 8: Evaluación completada
  → Eliminar proyecto completo
  → Costo STOP: $0.00

Alternativa: Mantener para portfolio
  → Costo: $0.20-0.50/mes
```

### Cómo Eliminar Proyecto

```bash
1. Firebase Console → Project Settings
2. Scroll hasta abajo
3. "Delete project"
4. Confirmar con nombre del proyecto
5. Proyecto eliminado → Facturación STOP
```

---

## ✅ Estrategia 6: Usar Free Tier al Máximo

### Límites Gratuitos de Cloud Functions

```
GRATIS cada mes:
✅ 2,000,000 invocaciones
✅ 400,000 GB-segundos de compute
✅ 200,000 GHz-segundos de CPU
✅ 5 GB tráfico egress (salida)

Para tu demo:
📊 Invocaciones estimadas: 500-2,000/mes
📊 Compute time: 10-50 GB-segundos/mes
📊 CPU time: 5-25 GHz-segundos/mes

TODO DENTRO DEL FREE TIER ✅
```

### Límites Gratuitos de Firestore

```
GRATIS cada día:
✅ 50,000 document reads
✅ 20,000 document writes
✅ 20,000 document deletes
✅ 1 GB stored data

Para tu demo:
📊 Reads estimados: 100-500/día
📊 Writes estimados: 20-100/día
📊 Storage: < 1 MB

TODO DENTRO DEL FREE TIER ✅
```

---

## 💡 Estrategia 7: Cold Start Optimization (Reducir Compute)

### Optimizar app.ts para Inicio Rápido

```typescript
// task-api/src/app.ts

import express from 'express';
import cors from 'cors';
import { taskRoutes } from './infrastructure/http/routes/taskRoutes';
import { userRoutes } from './infrastructure/http/routes/userRoutes';

export function createApp() {
  const app = express();

  // ⚡ Middleware mínimo (más rápido = menos compute time)
  app.use(cors());
  app.use(express.json({ limit: '10kb' }));  // Limitar payload

  // Routes
  app.use('/api/tasks', taskRoutes);
  app.use('/api/users', userRoutes);

  // Health check simple
  app.get('/api/health', (req, res) => {
    res.json({ ok: 1 });  // Respuesta mínima
  });

  return app;
}
```

---

## 📊 Estrategia 8: Análisis de Costos Pre-Deploy

### Calculadora de Costos

```
Escenario: Challenge durante 7 días

Cloud Functions:
• 50 invocaciones/día × 7 días = 350 invocaciones
• Tiempo promedio: 200ms/invocación
• Compute: 350 × 0.2s × 128MB = 8.96 GB-segundos
• CPU: 350 × 0.2s × 1 GHz = 70 GHz-segundos

COSTO: $0.00 (dentro de free tier)

Firestore:
• 20 lecturas/día × 7 días = 140 lecturas
• 5 escrituras/día × 7 días = 35 escrituras
• Storage: 0.1 MB

COSTO: $0.00 (dentro de free tier)

Hosting:
• 1 GB tráfico total

COSTO: $0.00 (dentro de free tier)

TOTAL ESTIMADO: $0.00 - $0.10
```

---

## 🎯 Estrategia 9: Desarrollo Local Primero

### Workflow Económico

```bash
1. Desarrollar TODO localmente
   → npm run dev (gratis)
   → Probar con Firebase Emulators (gratis)

2. Deploy SOLO cuando esté 100% listo
   → Evita múltiples deploys (cada deploy consume recursos)

3. Probar rápidamente en producción
   → 5-10 minutos de testing

4. Si hay errores → Fix local → Redeploy
   → Minimiza tiempo en producción
```

### Usar Firebase Emulators (GRATIS)

```bash
# Instalar emulators
firebase init emulators

# Correr local (100% gratis)
firebase emulators:start

# URLs locales (sin costo):
# Firestore: http://localhost:8080
# Functions: http://localhost:5001
# Hosting:   http://localhost:5000
```

---

## ⚠️ Estrategia 10: Evitar Errores Costosos

### Errores Comunes que Aumentan Costos

❌ **Loop Infinito en Functions**
```typescript
// MAL - Loop infinito
export const api = functions.https.onRequest(async (req, res) => {
  while(true) {  // ❌ NUNCA HACER ESTO
    // código
  }
});
```

❌ **Queries Sin Límite**
```typescript
// MAL - Leer TODA la colección
const snapshot = await db.collection('tasks').get();  // ❌

// BIEN - Limitar resultados
const snapshot = await db.collection('tasks').limit(100).get();  // ✅
```

❌ **Memory Leak**
```typescript
// MAL - Acumula memoria
let cache = [];
export const api = functions.https.onRequest((req, res) => {
  cache.push(req.body);  // ❌ Crece infinitamente
});
```

---

## 📈 Monitoreo en Tiempo Real

### Dashboard Personalizado

```bash
# Ver invocaciones en vivo
firebase functions:log --only api --follow

# Ver uso de Firestore
Firebase Console → Firestore → Usage tab

# Alertas de costo
Google Cloud Console → Billing → Budgets & alerts
```

---

## 🎓 Resumen de Estrategias

```
┌───────────────────────────────────────────────────┐
│ ESTRATEGIA                    │ AHORRO ESTIMADO   │
├───────────────────────────────────────────────────┤
│ 1. Budget alerts              │ Prevención        │
│ 2. minInstances: 0            │ $0.40/día         │
│ 3. memory: 128MB              │ 50% compute       │
│ 4. Limitar queries            │ 90% reads         │
│ 5. Caché frontend             │ 80% invocaciones  │
│ 6. Eliminar después           │ $0/mes después    │
│ 7. Cold start optimization    │ 30% compute       │
│ 8. Desarrollo local           │ $0 development    │
│ 9. Firebase emulators         │ $0 testing        │
│ 10. Evitar errores costosos   │ Prevención        │
└───────────────────────────────────────────────────┘

RESULTADO: $0.00 - $0.20 para el challenge
```

---

## ✅ Checklist de Configuración Económica

Antes de deploy:
- [ ] Budget configurado en $5
- [ ] Email alerts habilitados
- [ ] `minInstances: 0` en functions config
- [ ] `memory: 128MB` configurado
- [ ] Queries con `.limit()` implementados
- [ ] Caché frontend implementado
- [ ] Probado localmente con emulators
- [ ] Plan de eliminación definido (post-evaluación)

---

## 🎯 Costo Final Esperado

```
CASO OPTIMISTA (Todo en free tier):
$0.00

CASO REALISTA (Pequeño exceso):
$0.05 - $0.20

CASO PESIMISTA (Varios deploys/pruebas):
$0.50 - $1.00

MÁXIMO CON BUDGET:
$5.00 (corte automático con alertas)
```

---

## 💡 Alternativa: Si Aún Así Prefieres $0.00

Si incluso $0.20-0.50 es mucho:

**→ USA RENDER.COM (100% gratis)**

Ver archivo: `RENDER_DEPLOYMENT_FREE.md`

Firebase es mejor técnicamente, pero Render es 100% gratis.

---

¿Prefieres continuar con Firebase o cambiar a Render? Ambas opciones están documentadas.
