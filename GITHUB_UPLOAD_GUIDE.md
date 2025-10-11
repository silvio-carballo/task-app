# 🚀 Guía para Subir a GitHub - Challenge ATOM

## ✅ Pre-requisitos Cumplidos

- [x] Código funcional
- [x] Desplegado en Firebase
- [x] README.md completo
- [x] .gitignore configurado
- [x] Archivos sensibles protegidos

---

## 📋 Pasos para Subir a GitHub

### 1. Crear Repositorio en GitHub

1. **Ve a:** https://github.com/new
2. **Repository name:** `task-management-challenge` (o el nombre que prefieras)
3. **Description:** "Task Management System - FullStack Challenge (Angular 17 + Express + Firebase)"
4. **Visibility:** ✅ **PUBLIC** (requerido por el challenge)
5. **NO marques:** Initialize repository with README (ya lo tienes)
6. **Click:** "Create repository"

---

### 2. Preparar el Proyecto Localmente

Abre PowerShell en la raíz del proyecto:

```powershell
cd D:\proy
```

---

### 3. Inicializar Git (si no está inicializado)

```powershell
git init
```

---

### 4. Verificar qué se subirá

```powershell
# Ver archivos que se subirán
git status

# IMPORTANTE: Verifica que NO aparezca:
# ❌ serviceAccountKey.json
# ❌ node_modules/
# ❌ dist/
```

**Si aparece `serviceAccountKey.json`:**
```powershell
git rm --cached task-api/serviceAccountKey.json
```

---

### 5. Agregar archivos al staging

```powershell
# Agregar todos los archivos (respetando .gitignore)
git add .

# Verificar nuevamente
git status
```

---

### 6. Crear el primer commit

```powershell
git commit -m "Initial commit: Task Management System with Hexagonal Architecture

- Angular 17 frontend with Material Design
- Express + TypeScript backend with Clean Architecture
- Firebase Cloud Functions deployment
- Firebase Firestore database
- SOLID principles and design patterns implemented
- Responsive design
- Complete CRUD operations"
```

---

### 7. Conectar con GitHub

Después de crear el repo en GitHub, copia la URL que te muestra (ejemplo):
```
https://github.com/TU-USUARIO/task-management-challenge.git
```

Luego ejecuta:

```powershell
# Agregar remote
git remote add origin https://github.com/TU-USUARIO/task-management-challenge.git

# Verificar
git remote -v
```

---

### 8. Crear rama main (si es necesario)

```powershell
# Si estás en master, renombrar a main
git branch -M main
```

---

### 9. Subir a GitHub

```powershell
# Push inicial
git push -u origin main
```

**Si te pide credenciales:**
- Username: tu usuario de GitHub
- Password: usar **Personal Access Token** (no la contraseña normal)

**Para crear un token:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Seleccionar: `repo` (todo)
4. Copiar el token y usarlo como password

---

### 10. Verificar en GitHub

1. **Refresca tu repositorio en GitHub**
2. **Verifica que aparezcan:**
   - ✅ README.md
   - ✅ task-api/
   - ✅ task-app/
   - ✅ Archivos de documentación
3. **Verifica que NO aparezcan:**
   - ❌ serviceAccountKey.json
   - ❌ node_modules/
   - ❌ dist/

---

## 🔒 Verificación de Seguridad

### Después del push, busca en GitHub:

```
# En el buscador del repo, busca:
serviceAccountKey.json

# Debe decir: "No results found"
```

**Si aparece el archivo:**
1. Ve inmediatamente a `GITHUB_SECURITY.md`
2. Sigue los pasos de "Si Subiste Credenciales por Error"
3. Regenera las credenciales en Firebase Console

---

## 📝 Actualizar README con URL del Repo

Después de subir, actualiza el README:

```markdown
## 🌐 Production URLs

- **Frontend:** https://taskproject-e03aa.web.app
- **Backend:** https://us-central1-taskproject-e03aa.cloudfunctions.net/api
- **Repository:** https://github.com/TU-USUARIO/task-management-challenge
```

Luego commit y push:

```powershell
git add README.md
git commit -m "docs: add repository URL to README"
git push
```

---

## 🎯 URLs para Entregar el Challenge

Una vez completado, proporciona estas 3 URLs:

```
1. Frontend:    https://taskproject-e03aa.web.app
2. Backend:     https://us-central1-taskproject-e03aa.cloudfunctions.net/api
3. Repository:  https://github.com/TU-USUARIO/task-management-challenge
```

---

## 🆘 Troubleshooting

### Error: "fatal: not a git repository"
```powershell
git init
```

### Error: "rejected - fetch first"
```powershell
git pull origin main --allow-unrelated-histories
git push origin main
```

### Error: Authentication failed
- Usar Personal Access Token en lugar de password
- O configurar SSH keys

### Verificar configuración de Git
```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@example.com"
```

---

## ✅ Checklist Final

Antes de entregar el challenge:

- [ ] Código subido a GitHub (público)
- [ ] README.md actualizado con URL del repo
- [ ] No hay archivos sensibles en el repo
- [ ] Frontend funcionando en producción
- [ ] Backend funcionando en producción
- [ ] CRUD completo operativo
- [ ] Todas las URLs proporcionadas funcionan

---

## 🎉 ¡Listo para Entregar!

Una vez completados todos los pasos, tu challenge estará listo para ser evaluado.

**Documentos que demuestran calidad:**
- README.md profesional
- Arquitectura hexagonal documentada
- Patrones de diseño explicados
- URLs de producción funcionales
- Código limpio y organizado
