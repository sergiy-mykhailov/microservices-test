# Microservices test


## Installation

- Install Docker
- Copy `.env.example` to `.env` and fill variables for each service
- Run `npm ci`  for each service


## Setup/start/stop related commands

Start all
```shell
docker-compose up -d
```

Stop all
```shell
docker-compose stop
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
