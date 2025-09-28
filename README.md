
# Reto Técnico: Plataforma de Gestión de Vuelos

## Información del Desarrollador

**Nombre:** Matías Padrón  
**Contacto:** matiaspadron2@gmail.com | 0995328992 | in/matiaspadron28/

Aplicación full-stack para gestionar pedidos de vuelo, desarrollada con Django y React. Permite a los usuarios solicitar vuelos y a los operadores gestionar y aprobar dichas solicitudes.

-----

## ✨ Características Implementadas

### Backend (Django)

  - [x] API RESTful con Django REST Framework para gestionar destinos y solicitudes.
  - [x] Autenticación por Tokens con `dj-rest-auth` y `django-allauth`.
  - [x] Lógica de roles para **Usuarios Normales** y **Operadores** (`is_staff`).
  - [x] Endpoint personalizado para que operadores marquen solicitudes como "Reservadas".
  - [x] Panel de Administración de Django para gestionar Destinos.
  - [x] Base de datos **PostgreSQL**.
  - [x] Caché externo con **Redis** para el endpoint de destinos.
  - [x] Tareas asíncronas con **Celery** para enviar notificaciones por correo 2 días antes del vuelo.
  - [x] Suite de **pruebas automáticas** con `pytest` cubriendo permisos y lógica de negocio.

### Frontend (React)

  - [x] Interfaz de usuario construida con **React 19** y **Vite**, con un diseño profesional y responsivo.
  - [x] Gestión de estado de autenticación global con React Context.
  - [x] Formularios para registro e inicio de sesión.
  - [x] Dashboard de usuario para crear y ver solicitudes de vuelo.
  - [x] Dashboard de operador para ver todas las solicitudes y aprobarlas.

### Infraestructura

  - [x] Proyecto 100% **contenerizado con Docker y Docker Compose**.
  - [x] Entorno de desarrollo consistente y fácil de levantar.

-----

## 🛠️ Stack Tecnológico

  * **Backend:** Python, Django 5, Django REST Framework
  * **Frontend:** React 19, Vite, Axios
  * **Base de Datos:** PostgreSQL
  * **Caché y Tareas:** Redis, Celery
  * **Testing:** Pytest, pytest-django
  * **Contenerización:** Docker

-----

## 🚀 Cómo Empezar

### Prerrequisitos

  * Tener [Docker](https://www.docker.com/products/docker-desktop/) y Docker Compose instalados.

### Instalación y Configuración

1.  **Clona el repositorio:**

    ```bash
    git clone https://github.com/mspadron28/flight-booking-challenge.git
    ```

2.  **Configuración de Email para Pruebas:**
    Para facilitar la verificación del envío de correos, el archivo `docker-compose.yml` incluye las credenciales de un correo temporal de Gmail y una **contraseña de aplicación**.

    ```yaml
    # Dentro de los servicios backend, worker y beat:
    environment:
      - EMAIL_HOST_USER=amerilokeyge@gmail.com
      - EMAIL_HOST_PASSWORD=axko ghks nbhc lpdj
    ```

    Esto permite probar la funcionalidad en un entorno realista sin configuración adicional. En un entorno de producción, estas credenciales se gestionarían de forma segura a través de variables de entorno o un sistema de secretos.

3.  **Construye y levanta los contenedores:**
    Este comando pondrá en marcha la aplicación completa.

    ```bash
    docker-compose up --build
    ```

    La primera vez puede tardar unos minutos en construir las imágenes.

### Uso y Configuración Inicial

1.  **Crea un Superusuario / Operador:**
    Para poder gestionar el sistema, abre una **nueva terminal** y ejecuta:

    ```bash
    docker-compose exec backend python manage.py createsuperuser
    ```

2.  **Accede a la Aplicación:**

      * **Frontend:** `http://localhost:5173` (Puedes registrar usuarios normales aquí).
      * **Admin de Django:** `http://localhost:8000/admin/` (Inicia sesión con tu superusuario).

3.  **Configura el Rol de Operador:**
    ↕ Usualmente por defecto ya viene marcada.
    Caso contrario, en el Admin, ve a "Users", selecciona tu superusuario y marca la casilla **"Staff status"** para darle permisos de operador y acceder a su panel en el frontend. 

4.  **Activa las Notificaciones Automáticas (Tarea Programada):**
    Para que el sistema envíe los recordatorios de vuelo, es **fundamental** activar el planificador:

      * Ve al Admin de Django: `http://localhost:8000/admin/`.
      * Busca la sección **PERIODIC TASKS** y haz clic en "Periodic tasks".
      * Haz clic en **"Add periodic task"** y configúrala así:
          * **Name:** `Recordatorios de Vuelo Diarios`
          * **Task (registered):** Selecciona `api.tasks.schedule_daily_reminders` del menú.
          * **Interval:** Haz clic en el `+` para crear un nuevo intervalo de **Every 1 Days**.
      * Guarda todo. Con esto, el sistema revisará y enviará recordatorios automáticamente cada día.

-----

## 🔬 Verificación de Funcionalidades Clave

### Notificaciones por Correo

Para verificar el envío de correos de forma inmediata:

1.  Asegúrate de haber registrado un usuario normal con un email real.
2.  Desde el Admin, crea una solicitud de vuelo para ese usuario, con estado **"RESERVED"** y una fecha de viaje de **dos días en el futuro**.
3.  Cambia temporalmente el **Intervalo** de la tarea periódica a **"Every 30 Seconds"**. Para probar el envio del correo.
4.  Observa los logs del contenedor `worker` (`docker-compose logs -f worker`). El correo llegará a la bandeja de entrada del usuario. No olvides restaurar el intervalo a "1 Day" después de la prueba.

### Caché con Redis

El endpoint que lista los destinos (`/api/v1/destinations/`) está cacheado. La primera vez que se accede, los logs del `backend` mostrarán un `CACHE MISS`. Las peticiones subsecuentes durante **1 hora (3600 segundos)** mostrarán un `CACHE HIT`, sirviendo los datos desde Redis.

-----

## ✅ Ejecutar la Suite de Pruebas Completa

Para correr todas las pruebas automáticas del backend y verificar la lógica de negocio y los permisos, ejecuta:

```bash
docker-compose exec backend pytest
```

-----

## 🤖 Apoyo de IA

Se utilizó IA (Gemini, Copilot y Grok) para planificar la arquitectura, generar código base, depurar problemas (CORS, zonas horarias de Celery), redactar pruebas y documentación. La lógica de negocio y soluciones finales fueron implementadas por el desarrollador.

### Estrategia de Desarrollo

- **Fase 0: Cimientos** - Configuración del entorno de desarrollo.
- **Fase 1: Backend** - Creación de la API y lógica con Django.
- **Fase 2: Frontend** - Desarrollo de la interfaz con React.
- **Fase 3: Finalización** - Integración de Redis y Celery, pruebas y entrega.