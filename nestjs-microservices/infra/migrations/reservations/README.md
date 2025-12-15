# Documentación sobre las migraciones del microservicio de reservas

Este directorio contiene las migraciones necesarias para el microservicio de reservas. Las migraciones son fundamentales para mantener la integridad de la base de datos y asegurar que la estructura de datos se alinee con los cambios en el modelo de negocio.

## Estructura de las migraciones

Cada migración debe seguir un formato específico y debe incluir:

- **Nombre de la migración**: Debe ser descriptivo y reflejar el cambio realizado (por ejemplo, `create_reservations_table`).
- **Fecha y hora**: Se recomienda incluir la fecha y hora en el nombre del archivo para mantener un orden cronológico.
- **Descripción**: Un breve resumen de lo que hace la migración.

## Ejemplo de migración

Un ejemplo de archivo de migración podría ser:

```
2023_10_01_120000_create_reservations_table.sql
```

Este archivo podría contener el siguiente SQL:

```sql
CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    space_id INT NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Ejecución de migraciones

Para ejecutar las migraciones, se recomienda utilizar un sistema de migración como Prisma Migrate o cualquier otra herramienta que se adapte a las necesidades del proyecto. Asegúrese de revisar la documentación de la herramienta elegida para obtener instrucciones sobre cómo aplicar las migraciones a la base de datos.

## Contribuciones

Si desea agregar nuevas migraciones, asegúrese de seguir las convenciones establecidas y de probar las migraciones en un entorno de desarrollo antes de aplicarlas en producción.