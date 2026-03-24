<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

<h1 align="center">⚡ TaskFlow Microservices</h1>

<p align="center">
  <b>Sistema de Gestión de Tareas basado en Arquitectura de Microservicios</b><br/>
  <sub>Un proyecto moderno que replica patrones de desarrollo utilizados en startups tecnológicas y sistemas distribuidos de gran escala.</sub>
</p>

---

## 📋 Descripción

**TaskFlow** es una aplicación web completa para la gestión de tareas personales (To-Do App), diseñada bajo una **arquitectura de microservicios**. A diferencia de un enfoque monolítico, el sistema está desacoplado en múltiples servicios independientes que se comunican entre sí a través de APIs REST.

### ¿Por qué microservicios?

- ✅ **Separación de responsabilidades** — cada servicio gestiona una sola funcionalidad
- ✅ **Escalabilidad independiente** — escalar solo lo que se necesita
- ✅ **Despliegue autónomo** — actualizar un servicio sin afectar los demás
- ✅ **Simulación de entornos reales** — patrones usados en la industria tech

---

## 🏗️ Arquitectura del Sistema

```mermaid
graph TD
    FE["🖥️ Frontend<br/>Next.js :3000"]
    US["👤 User Service<br/>Express.js :4001"]
    TS["📋 Task Service<br/>Express.js :4002"]
    NS["🔔 Notification Service<br/>Express.js :4003"]
    DB[("🗄️ Supabase<br/>PostgreSQL")]

    FE -->|REST API| US
    FE -->|REST API| TS
    FE -->|REST API| NS
    TS -->|HTTP POST| NS
    US --> DB
    TS --> DB
    NS --> DB

    style FE fill:#6366f1,stroke:#4f46e5,color:#fff
    style US fill:#22d3ee,stroke:#06b6d4,color:#000
    style TS fill:#34d399,stroke:#10b981,color:#000
    style NS fill:#fbbf24,stroke:#f59e0b,color:#000
    style DB fill:#3FCF8E,stroke:#2ea97b,color:#000
```

| Servicio | Puerto | Tecnología | Responsabilidad |
|----------|--------|------------|-----------------|
| **Frontend** | `:3000` | Next.js + Tailwind CSS | Interfaz de usuario |
| **User Service** | `:4001` | Express.js | Autenticación y registro |
| **Task Service** | `:4002` | Express.js | CRUD de tareas |
| **Notification Service** | `:4003` | Express.js | Registro de eventos |

---

## 🧩 Microservicios

### 👤 User Service (Puerto 4001)
Gestiona la autenticación y control de acceso al sistema.

| Método | Ruta | Auth | Descripción |
|--------|------|:----:|-------------|
| `POST` | `/api/auth/register` | ❌ | Registro de nuevo usuario |
| `POST` | `/api/auth/login` | ❌ | Inicio de sesión → JWT |
| `GET` | `/api/auth/me` | ✅ | Obtener perfil del usuario |

### 📋 Task Service (Puerto 4002)
Administra todas las operaciones CRUD relacionadas con las tareas.

| Método | Ruta | Auth | Descripción |
|--------|------|:----:|-------------|
| `GET` | `/api/tasks` | ✅ | Listar tareas del usuario |
| `POST` | `/api/tasks` | ✅ | Crear nueva tarea |
| `PATCH` | `/api/tasks/:id` | ✅ | Actualizar tarea |
| `DELETE` | `/api/tasks/:id` | ✅ | Eliminar tarea |

### 🔔 Notification Service (Puerto 4003)
Gestiona eventos del sistema y notificaciones internas.

| Método | Ruta | Auth | Descripción |
|--------|------|:----:|-------------|
| `POST` | `/api/notifications` | ❌ | Registrar evento (interno) |
| `GET` | `/api/notifications` | ✅ | Listar notificaciones |
| `PATCH` | `/api/notifications/:id/read` | ✅ | Marcar como leída |

---

## 📂 Estructura del Proyecto

```
taskflow-microservices/
├── 📁 shared/                          # Utilidades compartidas
│   ├── supabase.js                     # Cliente Supabase (singleton)
│   ├── auth-middleware.js              # Middleware JWT
│   └── notify.js                       # Helper HTTP → Notification Service
│
├── 📁 services/
│   ├── 📁 user-service/                # Microservicio de usuarios
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── index.js
│   │   │   ├── routes/auth.routes.js
│   │   │   └── controllers/auth.controller.js
│   │   └── package.json
│   │
│   ├── 📁 task-service/                # Microservicio de tareas
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── index.js
│   │   │   ├── routes/task.routes.js
│   │   │   └── controllers/task.controller.js
│   │   └── package.json
│   │
│   └── 📁 notification-service/        # Microservicio de notificaciones
│       ├── Dockerfile
│       ├── src/
│       │   ├── index.js
│       │   ├── routes/notification.routes.js
│       │   └── controllers/notification.controller.js
│       └── package.json
│
├── 📁 frontend/                        # Cliente web
│   ├── Dockerfile
│   ├── src/
│   │   ├── lib/api.ts                  # Cliente API centralizado
│   │   └── app/
│   │       ├── page.tsx                # Landing page
│   │       ├── login/page.tsx          # Inicio de sesión
│   │       ├── register/page.tsx       # Registro
│   │       └── dashboard/
│   │           ├── page.tsx            # Dashboard de tareas
│   │           └── notifications/page.tsx
│   └── package.json
│
├── 📁 database/
│   └── schema.sql                      # Esquema de base de datos
│
├── docker-compose.yml                  # Orquestación Docker
├── .env                                # Variables de entorno
└── README.md
```

---

## ⚙️ Instalación y Configuración

### Prerrequisitos

- [Node.js](https://nodejs.org/) v22+
- [Docker](https://www.docker.com/) y Docker Compose (opcional)
- Cuenta en [Supabase](https://supabase.com/)

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/taskflow-microservices.git
cd taskflow-microservices
```

### 2. Configurar la base de datos

1. Crear un proyecto en [Supabase](https://supabase.com)
2. Ir al **SQL Editor** y ejecutar el contenido de `database/schema.sql`
3. Copiar las credenciales de **Project Settings → API**

### 3. Variables de entorno

Crear un archivo `.env` en cada servicio (copiar de `.env.example`):

```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_KEY=tu-service-role-key
JWT_SECRET=tu-clave-secreta
```

> ⚠️ El `JWT_SECRET` debe ser **idéntico** en los 3 servicios.

---

## 🚀 Ejecución

### Opción A: Sin Docker (desarrollo)

Instalar dependencias y ejecutar cada servicio en una terminal separada:

```bash
# Terminal 1 — User Service
cd services/user-service && npm install && npm run dev

# Terminal 2 — Task Service
cd services/task-service && npm install && npm run dev

# Terminal 3 — Notification Service
cd services/notification-service && npm install && npm run dev

# Terminal 4 — Frontend
cd frontend && npm install && npm run dev
```

### Opción B: Con Docker Compose

```bash
docker-compose up --build
```

Esto levanta los 4 contenedores en una red bridge compartida.

### 4. Abrir la aplicación

Navegar a `http://localhost:3000` 🎉

---

## 🔄 Flujo de Uso

```mermaid
sequenceDiagram
    actor U as Usuario
    participant FE as Frontend
    participant US as User Service
    participant TS as Task Service
    participant NS as Notification Service
    participant DB as Supabase

    U->>FE: Registro / Login
    FE->>US: POST /api/auth/register
    US->>DB: INSERT usuario
    US-->>FE: JWT Token

    U->>FE: Crear tarea
    FE->>TS: POST /api/tasks
    TS->>DB: INSERT tarea
    TS->>NS: POST /api/notifications
    NS->>DB: INSERT notificación
    TS-->>FE: Tarea creada

    U->>FE: Ver notificaciones
    FE->>NS: GET /api/notifications
    NS->>DB: SELECT notificaciones
    NS-->>FE: Lista de eventos
```

---

## 🗄️ Base de Datos

El sistema utiliza **Supabase** (PostgreSQL) con las siguientes entidades:

| Tabla | Campos principales | Descripción |
|-------|-------------------|-------------|
| `users` | id, name, email, password | Información de usuarios |
| `tasks` | id, user_id, title, description, status | Tareas del usuario |
| `notifications` | id, user_id, type, message, read | Registro de eventos |

---

## 🛠️ Tecnologías Utilizadas

| Categoría | Tecnología |
|-----------|-----------|
| **Frontend** | Next.js 16, React 19, Tailwind CSS 4, TypeScript |
| **Backend** | Express.js 4, Node.js 22 |
| **Base de Datos** | Supabase (PostgreSQL) |
| **Autenticación** | JWT (JSON Web Tokens), bcryptjs |
| **Contenedores** | Docker, Docker Compose |
| **Comunicación** | REST APIs (HTTP/JSON) |

---

## 🧠 Justificación Arquitectónica

Aunque la funcionalidad del sistema es simple, su valor radica en la **estructura arquitectónica**:

1. **Desacoplamiento** — Cada servicio puede evolucionar, desplegarse y escalar de forma independiente
2. **Comunicación inter-servicios** — Task Service notifica al Notification Service vía HTTP, simulando event-driven architecture
3. **Código compartido** — El directorio `shared/` contiene utilidades reutilizables (Supabase client, JWT middleware)
4. **Containerización** — Docker Compose orquesta todos los servicios como en producción

---

## 👤 Autor

Desarrollado como proyecto académico para demostrar competencias en:

- Arquitectura de microservicios
- Desarrollo backend con Node.js/Express
- Desarrollo frontend con Next.js/React
- Bases de datos con PostgreSQL/Supabase
- Containerización con Docker

---

<p align="center">
  <sub>Hecho con ❤️ usando arquitectura de microservicios</sub>
</p>
