# Sistema de Registro de Eventos Tecnológicos 🚀
### UTN - Programación IV | Trabajo Práctico N° 2

Este proyecto es una aplicación web moderna desarrollada con **React**, **TypeScript** y **Vite**, diseñada para gestionar la inscripción de participantes a eventos tecnológicos. La aplicación está completamente "dockerizada" para garantizar un entorno de desarrollo consistente.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React 18 + TypeScript.
* **Estilos:** Tailwind CSS (Grid & Flexbox).
* **Animaciones:** Framer Motion (para transiciones suaves en la lista).
* **Entorno:** Vite (Bundler de alta velocidad).
* **Contenedores:** Docker & Docker Compose.
* **Persistencia:** LocalStorage (Nativo del navegador).

## 📂 Estructura del Proyecto

El código se organiza siguiendo principios de **Arquitectura Modular**:

* `/src/components`: Piezas reutilizables de la interfaz (Formulario, Lista).
* `/src/types`: Definición de interfaces y tipos de TypeScript (Contratos de datos).
* `/src/App.tsx`: Componente principal que gestiona el estado y la lógica de filtrado.
* `docker-compose.yml`: Configuración del contenedor de Node.js.

## 🚀 Proceso de Configuración (Paso a Paso)

Todo el desarrollo se realizó dentro de un entorno **Docker**, siguiendo este flujo:

1.  **Entorno Docker:** Se configuró un contenedor basado en `node:20-alpine` para aislar las dependencias.
2.  **Scaffolding:** Se generó la base del proyecto con Vite ejecutando comandos internos en el contenedor:
    ```bash
    docker compose exec app npm create vite@latest . -- --template react-ts
    ```
3.  **Instalación de Dependencias:** Se añadieron Tailwind CSS y Framer Motion:
    ```bash
    docker compose exec app npm install tailwindcss @tailwindcss/vite framer-motion
    ```
4.  **Desarrollo:** Se implementó la lógica de componentes utilizando **Hooks** (`useState`, `useEffect`, `useMemo`).

## ⚙️ Cómo Correr el Proyecto

Para levantar la aplicación en cualquier computadora (requiere Docker instalado):

1.  Clonar o descargar el repositorio.
2.  Abrir una terminal en la raíz del proyecto.
3.  Ejecutar el comando:
    ```bash
    docker compose up
    ```
4.  Acceder en el navegador a: `http://localhost:5173`

## ✨ Funcionalidades Destacadas

* **Diseño Responsive:** Adaptación automática a Celular (1 col), Tablet (2 cols) y Desktop (3 cols).
* **Filtros Inteligentes:** Búsqueda por nombre y filtros combinados por Modalidad y Nivel.
* **Persistencia Local:** Los datos no se pierden al recargar la página (LocalStorage).
* **Exportación:** Botón para descargar el listado de participantes en formato **JSON**.
* **Confirmación de Seguridad:** Diálogo de confirmación animado antes de eliminar un registro.
* **Feedback Visual:** Colores de tarjetas dinámicos según el nivel de experiencia (Verde/Amarillo/Rojo).

---
### Integrantes: Martina Molina, Juan Ignacio Juarez, Mariano Videla y Ailen Carretero