# Microservices test


## Installation

- Install Docker
- Copy `.env.example` to `.env` and fill variables for each service
- Run `npm ci`  for each service


## Setup/start/stop related commands

### 1 service (`docker-compose-1.yaml`)
```shell
docker compose -f docker-compose-1.yaml up -d
docker compose -f docker-compose-1.yaml stop
```

### 10 services (`docker-compose-10.yaml`)
```shell
docker compose -f docker-compose-10.yaml up -d
docker compose -f docker-compose-10.yaml stop
```

### 20 services (`docker-compose-20.yaml`)
```shell
docker compose -f docker-compose-20.yaml up -d
docker compose -f docker-compose-20.yaml stop
```

### 50 services (`docker-compose-50.yaml`)
```shell
docker compose -f docker-compose-50.yaml up -d
docker compose -f docker-compose-50.yaml stop
```

### 100 services (`docker-compose-100.yaml`)
```shell
docker compose -f docker-compose-100.yaml up -d
docker compose -f docker-compose-100.yaml stop
```

### Regenerate compose files
```shell
node scripts/generate-compose.mjs
```

## Other

Disable autostart containers:
```shell
docker update --restart=no $(docker ps -a -q)
```

Connect to the database (from `postgres` container):
```shell
psql -h 0.0.0.0 -p 5432 -U postgres -d db_1
```
