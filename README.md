📌 Lab 07 – Despliegue de Microservicios usando Docker, Docker Compose y NGINX

Este proyecto implementa tres microservicios Spring Boot (Clientes, Productos y Proveedores), todos conectados a una sola base de datos PostgreSQL, expuestos mediante un balanceador NGINX, y acompañados de interfaces HTML + JavaScript para realizar operaciones CRUD completas desde el navegador.

🚀 Arquitectura General
┌────────────────┐
│    Usuario     │
└───────┬────────┘
│ http://localhost:9000
┌───────▼────────┐
│     NGINX      │  ← Balanceador / Reverse Proxy
└─┬─────┬─────┬──┘
/clientes/  │     │     │  /productos/
│     │     │
┌──────────────▼┐ ┌──▼──────────────┐ ┌──────────────▼┐
│ clientes-app   │ │ productos-app   │ │ proveedores-app│
└──────┬─────────┘ └───────┬────────┘ └────────┬───────┘
│                   │                    │
└──────────┬────────┴───────────┬────────┘
│ PostgreSQL (lab7db)│
└────────────────────┘

📦 Componentes del Proyecto
1. Base de Datos (PostgreSQL)

BD única: lab7db

Contiene 3 tablas:

clientes

productos

proveedores

Se inicializa automáticamente desde db/init.sql
(incluye creación de tablas + 20 registros de ejemplo por tabla).

2. Microservicios Spring Boot

Cada microservicio contiene:

✔ API REST CRUD en /api/...
✔ Entidad + Repositorio JPA
✔ Controlador REST
✔ Frontend propio (HTML + JS) para manejo CRUD
✔ Dockerfile específico
✔ Configuración conectada a PostgreSQL

Microservicios:

clientes-app

productos-app

proveedores-app

3. NGINX – Balanceador / Reverse Proxy

Exponiendo:

Ruta	Descripción
/	Página de inicio
/clientes/	CRUD de clientes
/productos/	CRUD de productos
/proveedores/	CRUD de proveedores

Archivo usado: balanceador/nginx.conf

🛠️ Estructura del Proyecto
lab7/
│
├── docker-compose.yml
├── README.md
│
├── db/
│   └── init.sql
│
├── balanceador/
│   ├── index.html
│   └── nginx.conf
│
├── clientes-app/
│   ├── pom.xml
│   ├── Dockerfile
│   ├── src/main/java/com/lab7/clientes/
│   └── src/main/resources/static/
│
├── productos-app/
│   ├── pom.xml
│   ├── Dockerfile
│   ├── src/main/java/com/lab7/productos/
│   └── src/main/resources/static/
│
└── proveedores-app/
├── pom.xml
├── Dockerfile
├── src/main/java/com/lab7/proveedores/
└── src/main/resources/static/

▶️ Cómo Ejecutar el Proyecto
1. Compilar los microservicios
   mvn -f clientes-app/pom.xml clean package -DskipTests
   mvn -f productos-app/pom.xml clean package -DskipTests
   mvn -f proveedores-app/pom.xml clean package -DskipTests

2. Levantar la infraestructura completa

Desde la raíz del proyecto:

docker-compose up -d --build

3. Verificar que los contenedores están arriba
   docker ps


Debes ver:

clientes-container (8081 → 8080)

productos-container (8082 → 8080)

proveedores-container (8083 → 8080)

lab7-balanceador (9000 → 80)

lab7-postgres (5432)

🌐 Uso de la Aplicación
Acceder al portal principal

👉 http://localhost:9000/

Interfaz CRUDs
Servicio	URL
Clientes	http://localhost:9000/clientes/

Productos	http://localhost:9000/productos/

Proveedores	http://localhost:9000/proveedores/

Cada interfaz permite:

Listar registros

Crear nuevos

Editar existentes

Eliminar registros

🧪 APIs REST (para pruebas con Postman)
Clientes
GET    /api/clientes
GET    /api/clientes/{id}
POST   /api/clientes
PUT    /api/clientes/{id}
DELETE /api/clientes/{id}

Productos
GET    /api/productos
GET    /api/productos/{id}
POST   /api/productos
PUT    /api/productos/{id}
DELETE /api/productos/{id}

Proveedores
GET    /api/proveedores
GET    /api/proveedores/{id}
POST   /api/proveedores
PUT    /api/proveedores/{id}
DELETE /api/proveedores/{id}

🧹 Cómo detener todo
docker-compose down

✔️ Conclusiones

Se implementó una arquitectura de microservicios totalmente funcional.

Los servicios comparten una única base de datos PostgreSQL.

El balanceo y acceso se gestionan mediante NGINX.

Cada microservicio incluye su propio frontend CRUD.

Todo corre de forma desacoplada mediante contenedores Docker.