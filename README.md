# ForoHub: 80s Cinema Edition 🎬🎞️

## 📌 Descripción del Proyecto

**ForoHub: 80s Edition** es una plataforma interactiva diseñada para la comunidad amante del cine clásico de la década de los 80. Este proyecto es el resultado del Challenge propuesto por **Alura One & Oracle Next Education (ONE)**, enfocado en el desarrollo de una API REST robusta y segura, complementada con una interfaz web de estética "Retrowave/Cyberpunk".

El objetivo principal es gestionar un foro donde los usuarios puedan publicar, editar y debatir sobre las "cintas" más icónicas de la época, aplicando principios de Clean Code, persistencia de datos y seguridad avanzada.

---

## 🚀 Características Principales (Features)

- **Acceso Híbrido:** Visualización pública de la cartelera de tópicos (Modo Invitado) y acceso restringido para interacciones.
- **Seguridad JWT:** Autenticación stateless mediante JSON Web Tokens.
- **Gestión Completa de Tópicos (CRUD):** Crear, leer, actualizar y eliminar reseñas con posters dinámicos.
- **Frontend Retro:** Interfaz diseñada con Vanilla JS/CSS inspirada en la estética de los 80.
- **Restricción por Roles:** Control de permisos para administradores y usuarios regulares.
- **Validación Automatizada:** Filtros de duplicidad de contenido y campos obligatorios.

---

## 🛠️ Stack Tecnológico

### Backend

- **Core:** Java 17 & Spring Boot 3
- **Seguridad:** Spring Security & Auth0 JWT
- **Persistencia:** Spring Data JPA & MySQL
- **Utilidades:** Lombok & Maven
- **Validaciones:** Hibernate Validator

### Frontend

- **Estructura:** HTML5 Semántico
- **Estilos:** CSS3 (Variables, Flexbox, Grids, Animations)
- **Lógica:** Vanilla JavaScript (ES6+)

---

## 📥 Instalación y Configuración

### Requisitos Previos

- JDK 17 o superior.
- MySQL Server.
- Maven.

### Pasos

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/tu-usuario/Challenge_Foro_Peliculas_de_los_80s.git
   ```

2. **Configurar la Base de Datos:**
   Actualiza las credenciales en `src/main/resources/application.properties` o usa variables de entorno:

   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/forohub_80s
   spring.datasource.username=root
   spring.datasource.password=${DB_PASSWORD}
   ```

3. **Ejecutar en VS Code:**
   He incluido una configuración preconfigurada en `.vscode/launch.json`. Solo necesitas definir tu contraseña en la variable de entorno dentro del archivo.

---

## 🔑 Autenticación y Acceso

### Usuario por Defecto (Seed)

Al iniciar, el sistema crea un administrador base:

- **Email:** `admin@forohub.com`
- **Password:** `admin123`

### Flujo de Acceso

1. **Login:** `POST /login` enviando JSON con credenciales.
2. **Token:** El servidor devuelve un `jwTtoken`.
3. **Uso:** Incluir el token en el header `Authorization: Bearer <TOKEN>` para peticiones de escritura.

---

## 🎬 Guía de Endpoints (API)

| Método   | Endpoint        | Descripción                           | Acceso     |
| :------- | :-------------- | :------------------------------------ | :--------- |
| `POST`   | `/login`        | Autenticación y obtención de token    | Público    |
| `POST`   | `/usuarios`     | Registro de nuevos usuarios           | Público    |
| `GET`    | `/topicos`      | Lista de todos los tópicos (Paginado) | Público    |
| `GET`    | `/topicos/{id}` | Detalle de una película específica    | Público    |
| `POST`   | `/topicos`      | Publicar nueva reseña                 | Registrado |
| `PUT`    | `/topicos/{id}` | Editar una reseña propia              | Registrado |
| `DELETE` | `/topicos/{id}` | Eliminar una reseña                   | Admin      |

---

## 📽️ Interfaz Visual

La interfaz se encuentra en la carpeta `docs/`. Destaca por sus efectos de scanlines, colores neon y diseño responsivo que simula una terminal de los años 80.

---

## ✒️ Autor

**Ruben Azocar D** - _Desarrollo y Estética Retro_

_Proyecto desarrollado para el Challenge ForoHub de Alura One & Oracle Next Education._
# Challenge_Foro_Peliculas_de_los_80s
