import * as functions from 'firebase-functions';
import { createApp } from './app';

const app = createApp();

// Configuración optimizada para minimizar costos
export const api = functions
  .region('us-central1')  // Región más cercana y económica
  .runWith({
    memory: '128MB',      // Mínimo necesario
    timeoutSeconds: 60,   // Timeout de 1 minuto
    minInstances: 0,      // No mantener instancias activas (ahorra $$)
    maxInstances: 10      // Limitar escalado
  })
  .https.onRequest(app);