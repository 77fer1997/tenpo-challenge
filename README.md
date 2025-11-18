# Tenpo Challenge - React TypeScript App

Aplicación React con TypeScript que implementa autenticación fake y visualización de 2000 posts con virtualización.

## Requisitos Previos

- Node.js v16+
- npm o yarn

## Quick Start

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Abrir http://localhost:5173
```

**Credenciales de prueba**:

- Email: `admin@tenpo.com`
- Password: `Tenpo2024`

---

## Arquitectura

### **Patrón: Feature-Based (Vertical Slicing)**

```
src/
├── pages/
│   ├── public/Login/          # Feature: Autenticación
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── private/Home/
│       └── features/          # Features modulares
│           ├── header/        # Feature: Header + Logout
│           ├── posts/         # Feature: Lista de posts
│           └── stats/         # Feature: Estadísticas
├── shared/                    # Código compartido
│   ├── config/               # Axios, constantes
│   ├── hooks/                # Hooks reutilizables
│   └── models/               # Tipos compartidos
├── store/                     # Redux global
└── components/                # Guards de rutas
```

**Ventajas**:

- Cohesión alta: Todo lo relacionado está junto
- Bajo acoplamiento: Features independientes
- Escalabilidad: Agregar features sin afectar existentes
- Mantenibilidad: Cambios localizados

---

## Autenticación

### **Flujo**

```
Login → Token JWT fake (exp: 60min) → localStorage + Redux → Axios interceptor
```

### **Validación**

1. **App Load** (`authSlice`): Valida token al inicializar
2. **HTTP Requests** (`axios interceptor`): Valida antes de cada petición
3. **Route Guards** (`ProtectedRoute`): Valida acceso a rutas privadas

**Expiración**: 60 minutos  
**Storage**: localStorage + Redux (sincronizados)  
**Logout**: Limpia ambos + redirige a login

---

## Virtualización de la lista de posts

### **Problema**: Renderizar 2000 posts degrada performance

### **Solución**: Listas virtualizadas con tanstack virtual

## State Management

### **Redux Toolkit** (Global State)

- Se uso para almacenar información
- Persistencia en localStorage

### **React Query** (Server State)

- Fetching de posts
- Caché automático (5 min stale, 10 min gc)
- Retry automático (3 intentos)
- Optimistic updates

---

## HTTP Client

### **Axios con Interceptores**

**Request Interceptor**:

```typescript
// Agrega token automáticamente
config.headers.Authorization = `Bearer ${token}`;

// Valida expiración
if (isTokenExpired(token)) {
  logout();
}
```

**Response Interceptor**:

```typescript
// Maneja errores 401 (sesión expirada)
if (status === 401) {
  clearAuth();
  redirect("/login");
}
```

---

## Estilos

### **SCSS Modules + BEM**

```scss
// Scoped styles (no colisiones)
.post-card {
}
.post-card__header {
}
.post-card__title {
}
```

**Ventajas**:

- CSS Modules: Scope automático
- BEM: Nomenclatura clara
- SCSS: Variables, nesting, mixins

---

## 🚦 Routing

### **Lazy Loading**

```typescript
const Login = lazy(() => import("@pages/public/Login/Login"));
const Home = lazy(() => import("@pages/private/Home/Home"));
```

**Beneficio**: Code splitting automático (bundles separados)
**¿Porque?**: Un usuario si autenticación no entrará jamás al home, entonces ¿por qué debería tenerlo cargado?, esa es la razón por la que se utilizó en ese lado.

### **Route Guards**

- `PublicRoute`: Redirige a `/home` si autenticado
- `ProtectedRoute`: Redirige a `/login` si no autenticado

---

## 📦 Optimizaciones

### **1. Path Aliases**

```typescript
// Antes
import { useAuth } from "../../../../../../shared/hooks/useAuth";

// Después
import { useAuth } from "@shared/hooks/useAuth";
```

### **2. Memoización**

Se memoriza

```typescript
// PostCard memoizado (evita re-renders innecesarios)
export const PostCard = memo(({ post }: PostCardProps) => { ... });
```

### **3. Duplicación de filas**

A falta de filas de posts se pensó en multiplicar los post para que lleguen a las 2000 filas.

---

## 🛠️ Stack Tecnológico

| Categoría          | Tecnología                 | Propósito            |
| ------------------ | -------------------------- | -------------------- |
| **Core**           | React 19 + TypeScript      | UI + Type Safety     |
| **Build**          | Vite                       | Dev server + Bundler |
| **State**          | Redux Toolkit              | Global state         |
| **Server State**   | React Query                | API caching          |
| **Routing**        | React Router v7            | SPA routing          |
| **HTTP**           | Axios                      | API client           |
| **Virtualización** | TanStack Virtual           | Lista optimizada     |
| **Estilos**        | SCSS Modules               | Scoped CSS           |
| **Linting**        | ESLint + TypeScript ESLint | Code quality         |

---

## Documentación Técnica

- **[Optimización Backend](./docs/BACKEND_OPTIMIZATION_PROPOSAL.md)** - Propuestas de mejora (paginación, compresión, etc.)

---

## Comandos

```bash
npm run dev      # Desarrollo (http://localhost:5173)
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Linter
```

## 📄 Licencia

MIT
