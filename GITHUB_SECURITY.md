# ⚠️ IMPORTANTE: Antes de Subir a GitHub

## 🔴 ARCHIVOS QUE NUNCA DEBES SUBIR

### 1. Credenciales de Firebase
```
❌ task-api/serviceAccountKey.json
❌ Cualquier archivo *-firebase-adminsdk-*.json
```

**¿Por qué?** Contiene credenciales privadas que dan acceso completo a tu proyecto Firebase.

**Verificar:**
```bash
# Asegúrate que el archivo esté en .gitignore
cat .gitignore | grep serviceAccountKey
```

---

## ✅ Verificación Antes de Push

### Paso 1: Revisar qué archivos se subirán
```bash
git status
```

### Paso 2: Verificar que NO aparezca
```
❌ serviceAccountKey.json
❌ .env
❌ node_modules/
❌ dist/
```

### Paso 3: Si accidentalmente agregaste credenciales
```bash
# Quitar del staging
git reset HEAD task-api/serviceAccountKey.json

# Agregar al .gitignore si no está
echo "serviceAccountKey.json" >> .gitignore
```

---

## 📦 Archivos Que SÍ Debes Subir

### Código Fuente
- ✅ task-api/src/
- ✅ task-app/src/
- ✅ package.json (ambos)
- ✅ tsconfig.json (ambos)
- ✅ angular.json

### Configuración Firebase
- ✅ firebase.json (ambos)
- ✅ .firebaserc (ambos)
- ✅ firestore.rules
- ✅ firestore.indexes.json

### Documentación
- ✅ README.md
- ✅ PROJECT_SUMMARY.md
- ✅ QUICK_COMMANDS.md
- ✅ .gitignore

---

## 🚀 Comandos para Subir a GitHub

### Primera vez (crear repositorio)
```bash
cd D:\proy

# Inicializar git
git init

# Agregar archivos (respetando .gitignore)
git add .

# Verificar qué se agregó (NO debe aparecer serviceAccountKey.json)
git status

# Commit
git commit -m "Initial commit - Task Management System"

# Conectar con GitHub (crea el repo en GitHub primero)
git remote add origin https://github.com/TU-USUARIO/task-management.git

# Subir
git push -u origin main
```

### Actualizaciones posteriores
```bash
cd D:\proy

# Ver cambios
git status

# Agregar cambios
git add .

# Commit
git commit -m "Descripción de cambios"

# Push
git push
```

---

## 🔍 Verificar Seguridad del Repositorio

### Después del primer push, verifica:

1. **Ve a tu repositorio en GitHub**
2. **Busca:** `serviceAccountKey.json`
   - ❌ Si aparece: **ELIMÍNALO INMEDIATAMENTE**
   - ✅ Si NO aparece: Todo correcto

3. **Verificar .gitignore funciona:**
```bash
# Debe retornar "true"
git check-ignore task-api/serviceAccountKey.json
```

---

## 🆘 Si Subiste Credenciales por Error

### ¡ACCIÓN INMEDIATA REQUERIDA!

1. **Ir a Firebase Console**
   https://console.firebase.google.com/project/taskproject-e03aa/settings/serviceaccounts

2. **Eliminar la service account comprometida**

3. **Generar nueva service account key**

4. **Actualizar localmente**
```bash
# Descargar nuevo serviceAccountKey.json
# Guardar en: D:\proy\task-api\serviceAccountKey.json
```

5. **Eliminar del historial de Git**
```bash
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch task-api/serviceAccountKey.json" \
  --prune-empty --tag-name-filter cat -- --all

git push origin --force --all
```

6. **Redeploy el backend con nuevas credenciales**
```bash
cd D:\proy\task-api
firebase deploy --only functions
```

---

## 📋 Checklist Final Antes de Push

- [ ] Revisar `git status`
- [ ] Verificar que NO aparezca `serviceAccountKey.json`
- [ ] Verificar que NO aparezca `.env`
- [ ] Verificar que NO aparezca `node_modules/`
- [ ] `.gitignore` está configurado correctamente
- [ ] README.md actualizado con URLs de producción
- [ ] Commit message es descriptivo

---

## ✅ Tu .gitignore Actual

El archivo `.gitignore` en la raíz ya está configurado para proteger archivos sensibles:

```gitignore
# Sensitive files
serviceAccountKey.json
*-firebase-adminsdk-*.json

# Environment variables
.env
.env.local

# Node modules
node_modules/

# Build files
dist/
build/
```

---

## 🎯 Resumen

**Antes de cada `git push`:**
1. Ejecuta `git status`
2. Verifica que NO aparezcan archivos sensibles
3. Si todo está bien, procede con el push
4. Verifica en GitHub que no se subieron credenciales

**Recuerda:** Es mejor prevenir que tener que regenerar credenciales.

---

¡Tu proyecto está listo para ser compartido en GitHub de forma segura! 🚀
