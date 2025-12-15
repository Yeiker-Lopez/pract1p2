# Proyecto de Microservicios en NestJS

Este proyecto es una implementación de microservicios utilizando NestJS, que incluye tres servicios: `espacios-service`, `reservas-service` y `gateway-service`. La arquitectura está diseñada para facilitar la comunicación entre los servicios y gestionar las reservas y espacios de manera eficiente.

## Estructura del Proyecto

La estructura del proyecto es la siguiente:

```
nestjs-microservices
├── docker-compose.yml
├── .env
├── .env.example
├── .gitignore
├── README.md
├── gateway-service
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env
│   ├── src
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── api
│   │   │   ├── controllers
│   │   │   │   └── gateway.controller.ts
│   │   │   └── routes
│   │   │       └── index.ts
│   │   ├── clients
│   │   │   ├── reservations.client.ts
│   │   │   └── spaces.client.ts
│   │   ├── common
│   │   │   ├── filters
│   │   │   │   └── http-exception.filter.ts
│   │   │   └── interceptors
│   │   │       └── logging.interceptor.ts
│   │   └── config
│   │       └── transport.config.ts
│   └── README.md
├── spaces-service
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env
│   ├── prisma
│   │   └── schema.prisma
│   ├── src
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── spaces
│   │   │   ├── spaces.module.ts
│   │   │   ├── spaces.controller.ts
│   │   │   ├── spaces.service.ts
│   │   │   ├── dto
│   │   │   │   └── create-space.dto.ts
│   │   │   └── entities
│   │   │       └── space.entity.ts
│   │   ├── events
│   │   │   └── publishers
│   │   │       └── space-events.publisher.ts
│   │   └── config
│   │       └── database.config.ts
│   └── README.md
├── reservations-service
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env
│   ├── prisma
│   │   └── schema.prisma
│   ├── src
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── reservations
│   │   │   ├── reservations.module.ts
│   │   │   ├── reservations.controller.ts
│   │   │   ├── reservations.service.ts
│   │   │   ├── dto
│   │   │   │   └── create-reservation.dto.ts
│   │   │   └── entities
│   │   │       └── reservation.entity.ts
│   │   ├── consumers
│   │   │   └── space-events.consumer.ts
│   │   └── config
│   │       └── database.config.ts
│   └── README.md
├── shared
│   ├── package.json
│   ├── tsconfig.json
│   └── src
│       ├── dtos
│       │   ├── space.dto.ts
│       │   └── reservation.dto.ts
│       ├── events
│       │   └── index.ts
│       └── utils
│           └── validation.ts
└── infra
    ├── docker
    │   ├── postgres
    │   │   └── init.sql
    │   └── rabbitmq
    │       └── definitions.json
    └── migrations
        ├── spaces
        │   └── README.md
        └── reservations
            └── README.md
```

## Requisitos

- **Docker**: Utilizado para contenerizar los servicios y facilitar su despliegue.
- **RabbitMQ**: Para la comunicación asíncrona entre microservicios.
- **PostgreSQL**: Base de datos utilizada por los microservicios para almacenar datos.
- **NestJS**: Framework utilizado para construir los microservicios.

## Instrucciones de Uso

1. Clona el repositorio.
2. Configura las variables de entorno en el archivo `.env`.
3. Ejecuta `docker-compose up` para iniciar todos los servicios.
4. Accede al gateway en `http://localhost:3000`.

## Demo: Idempotent Consumer (Redis) - pasos rápidos

1) Levantar infraestructura

```powershell
docker-compose up -d
```

2) Instalar dependencias y ejecutar servicios (separado por terminales)

```powershell
cd gateway-service
npm install
npm run start:dev

cd ../reservations-service
npm install
npm run start:dev

cd ../spaces-service
npm install
npm run start:dev
```

3) Prueba rápida con PowerShell script (envía dos peticiones con el mismo idempotency key)

```powershell
cd scripts
.\\duplicate-test.ps1 -Url 'http://localhost:3000/gateway/reservations' -Iterations 2
```

4) Postman
- Importa `postman/idempotency-collection.json`.
- Define variable `idempotency_key` y realiza las peticiones.

5) Métricas (simple)
- `GET http://localhost:3000/spaces/metrics` devuelve counters simples de idempotencia.

6) Notas sobre diseño y siguientes pasos
- `reservations-service` ahora persiste reservas en Postgres dentro de una transacción; la emisión del evento ocurre después de que se guarda la entidad (en el controller).
- `spaces-service` valida la clave de idempotencia en Redis con `SET NX EX` y acepta/ignora duplicados.
- DLX está configurado en la cola `spaces_queue` y el consumidor limita reintentos a 3 usando el header `x-death`.

## Cambios realizados (Idempotencia en `reservations-service`)

- Se añadió almacenamiento de keys de idempotencia en la BD del `reservations-service` (`idempotency_keys`).
- `reservations-service` ahora acepta idempotency key (vía header `x-idempotency-key` o payload) y:
    - Si la key ya existe devuelve la reserva ya creada (no crea duplicados).
    - Si no existe, crea la reserva dentro de la misma transacción y guarda el mapping key→reservationId.
- El `gateway-service` ahora envía peticiones de creación de reserva por RMQ usando el pattern `create_reservation` (request-response). El `reservations-service` escucha ese patrón, persiste y emite `reservation.created` a RabbitMQ.

## Configuración de RabbitMQ (qué y dónde)

- URL de conexión: variable de entorno `RABBITMQ_URL` (ej. `amqp://user:password@rabbitmq:5672`).
- Colas / patterns usadas:
    - `gateway_to_reservations_queue`: cola usada por el `gateway` para enviar requests RPC del pattern `create_reservation`.
    - `reservations_queue`: cola interna del `reservations-service` (emisión/events).
    - `spaces_queue`: cola escuchada por `spaces-service` para eventos `reservation.created`.
    - DLX configurado para `spaces_queue` (dead-letter-exchange) — mensajes con reintentos agotados van a DLX.

## Cómo probar el flujo RMQ + Idempotencia

1) Levanta infra y servicios:

```powershell
docker-compose up -d

# en tres terminales locales (opcional):
cd gateway-service; npm install; npm run start:dev
[9:42:37 a. m.] Starting compilation in watch mode...

[9:42:41 a. m.] Found 0 errors. Watching for file changes.

[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [NestFactory] Starting Nest application...
[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [InstanceLoader] AppModule dependencies initialized +27ms
[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [InstanceLoader] IdempotencyModule dependencies initialized +0ms
[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [InstanceLoader] ConfigHostModule dependencies initialized +1ms
[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [InstanceLoader] ConfigModule dependencies initialized +1ms
[Nest] 23800  - 15/12/2025, 9:42:43 a. m.     LOG [InstanceLoader] SpacesModule dependencies initialized +0ms
[Nest] 23800  - 15/12/2025, 9:42:46 a. m.   ERROR [Server] Connection to transport failed. Trying to reconnect...
[Nest] 23800  - 15/12/2025, 9:42:46 a. m.   ERROR [Server] Error: getaddrinfo ENOTFOUND rabbitmq
[Nest] 23800  - 15/12/2025, 9:42:53 a. m.   ERROR [Server] Connection to transport failed. Trying to reconnect...
[Nest] 23800  - 15/12/2025, 9:42:53 a. m.   ERROR [Server] Error: getaddrinfo ENOTFOUND rabbitmq
[Nest] 23800  - 15/12/2025, 9:43:01 a. m.   ERROR [Server] Connection to transport failed. Trying to reconnect...
[Nest] 23800  - 15/12/2025, 9:43:01 a. m.   ERROR [Server] Error: getaddrinfo ENOTFOUND rabbitmq
; npm install; npm run start:dev
