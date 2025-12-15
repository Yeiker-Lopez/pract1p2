# Documentación sobre las migraciones del microservicio de espacios

Este directorio contiene las migraciones necesarias para el microservicio de espacios. Las migraciones son fundamentales para mantener la integridad y la estructura de la base de datos a medida que el proyecto evoluciona.

## Estructura de las migraciones

Cada archivo de migración debe seguir una convención de nombres que incluya un timestamp y una breve descripción de la migración. Por ejemplo:

```
YYYYMMDDHHMMSS_create_spaces_table.sql
```

## Cómo aplicar migraciones

Para aplicar las migraciones, se recomienda utilizar un sistema de migración como Prisma Migrate. Asegúrate de tener configurado tu entorno de base de datos y ejecuta el siguiente comando:

```
npx prisma migrate deploy
```

## Cómo crear una nueva migración

Para crear una nueva migración, utiliza el siguiente comando:

```
npx prisma migrate dev --name <nombre_de_la_migracion>
```

Esto generará un nuevo archivo de migración en el directorio correspondiente.

## Notas

- Asegúrate de revisar y probar las migraciones en un entorno de desarrollo antes de aplicarlas en producción.
- Mantén un registro de las migraciones aplicadas para facilitar la gestión de la base de datos.