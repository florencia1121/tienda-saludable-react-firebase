# Tienda Saludable - E-commerce con React y Firebase

Web App de e-commerce desarrollada con React, implementando patrones modernos como hooks, Context API, y React Router. Integra Firebase/Firestore para gestionar productos y órdenes de compra.

## Características

- **Catálogo de productos dinámico**: carga desde Firestore (con fallback a datos locales).
- **Carrito de compras**: gestión de estado con Context API, persistencia en localStorage.
- **Checkout y órdenes**: formulario que crea documentos en Firestore.
- **Navegación SPA**: React Router sin recargas.
- **Responsive**: diseño adaptable.

## Instalación

1. Clona el repositorio y navega a la carpeta:
```bash
git clone <tu-repo-url>
cd Tienda-saludable
npm install
```

2. Copia `.env.example` a `.env` y completa con tus credenciales de Firebase:
```bash
cp .env.example .env
```

3. Inicia el servidor:
```bash
npm run dev
```

## Configuración de Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com).
2. Registra una app Web y copia las credenciales en `.env`.
3. Crea una colección `products` en Firestore con documentos que tengan: `title`, `price`, `category`, `description`, `image`, `stock`.
4. La colección `orders` se crea automáticamente al hacer una compra.

## Scripts

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run lint` - Ejecutar ESLint

## Notas

- `.env` NO se sube a Git (está en `.gitignore`).
- Las órdenes se guardan en Firestore o generan ID local si no está configurado.
- El carrito persiste en localStorage.

## Entrega

1. Asegurate de que el repo sea público.
2. NO incluyas `.env` (solo `.env.example`).
3. Prueba clonando en otra carpeta e instalando desde cero.
