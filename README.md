# Control de Casilleros

Aplicación para el control de casilleros de la Línea 7.

## Tecnologías

- **Framework**: Next.js 15 (App Router)
- **Base de Datos**: SQLite
- **ORM**: Prisma
- **Estilos**: Tailwind CSS 4
- **Iconos**: Lucide React

## Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Inicializar base de datos:
   ```bash
   npx prisma migrate dev --name init
   ```

## Ejecución

Para correr el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000) (o 3001 si el 3000 está ocupado).

## Estructura

- **San Nicolás**: Casilleros 1 al 20.
- **Villa Constitución**: Casilleros 21 al 40.
