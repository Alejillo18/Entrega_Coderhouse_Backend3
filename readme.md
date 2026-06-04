# Adoptme Backend - Módulo de Adopciones, Testing Funcional y Dockerización

---

## Enlaces del Proyecto

* **Repositorio de GitHub:** [https://github.com/alejillo18/Entrega_Coderhouse_Backend3](https://github.com/alejillo18/Entrega_Coderhouse_Backend3)
* **Imagen Pública en DockerHub:** [https://hub.docker.com/r/alejillo18/adoptme-backend](https://hub.docker.com/r/alejillo18/adoptme-backend)

---

## Requisitos Previos

Antes de proceder con la instalación o ejecución, asegúrese de contar con las siguientes herramientas instaladas en su máquina local:
* **Node.js** (v18.0.0 o superior)
* **Docker Desktop** activo
* Archivo `.env` en la raíz del proyecto configurado con las variables de entorno necesarias (ej. `MONGO_URL`).

---

## Instrucciones de Ejecución Local y Testing

descargar el código fuente e interactuar con el entorno de desarrollo local, pasos:

### 1. Instalación de dependencias
Clone el repositorio, diríjase a la carpeta raíz y ejecute:

#### clonar repo:

```
git clone https://github.com/Alejillo18/Entrega_Coderhouse_Backend3.git
```
#### instalar dependencias:
```
npm install
```

### 2. Ejecución de los Tests Funcionales (Mocha + Chai + Supertest)
Para correr las pruebas automatizadas y aisladas que validan los endpoints del router adoption.router.js (GET /api/adoptions, POST /api/adoptions/:uid/:pid, GET /api/adoptions/:aid), ejecute:

```
npm run test
```


## Instrucciones de Ejecución con Docker

### 1. Descargar la imagen desde DockerHub
Se Puede descargar la imagen pública oficial corriendo:

```
docker pull alejillo18/adoptme-backend:1.0.0
```

### 2. Construcción local de la imagen
Se puede compilar la imagen a partir del Dockerfile y el archivo .dockerignore locales, ejecutando:

```
docker build -t alejillo18/adoptme-backend:1.0.0 .
```

### 3. Ejecución del Contenedor
Para instanciar el contenedor de forma aislada, ejecutamos:

```
docker run -d -p 8080:8080 --env-file .env --name backend-adoptme alejillo18/adoptme-backend:1.0.0
```


-----------------------------------------------------------------------------------------------------------------------------
## Ejecucion de los tests:

_npm run test_

```
> plantilladocumentacion@1.0.0 test
> mocha test/**/*.test.js --timeout 10000

◇ injected env (1) from .env // tip: ◈ secrets for agents [www.dotenvx.com]
(node:18556) [MONGOOSE] DeprecationWarning: Mongoose: the `strictQuery` option will be switched back to `false` by default in Mongoose 7. Use `mongoose.set('strictQuery', false);` if you want to prepare for this change. Or use `mongoose.set('strictQuery', true);` to suppress this warning.
(Use `node --trace-deprecation ...` to show where the warning was created)
Listening on 8080

  Módulo de Pruebas Funcionales: Adopciones
    GET /api/adoptions
      √ Debería retornar un caso de éxito (200) con la lista completa de adopciones
    POST /api/adoptions/:uid/:pid
      √ Debería crear una adopción exitosamente (1043ms)
      √ Debería fallar con status 404 si el usuario no existe en el sistema
      √ Debería fallar con status 400 si la mascota ya se encuentra adoptada
    GET /api/adoptions/:aid
      √ Debería retornar exitosamente los detalles de una adopción por su ID
      √ Debería retornar un error 404 si el ID de la adopción no existe


  6 passing (1s)

```

-----------------------------------------------------------------------------------------


## Logs de Inicio Exitoso del Contenedor Docker

_docker logs backend-adoptme_
```
◇ injected env (0) from .env // tip: ⌁ auth for agents [www.vestauth.com]
(node:1) [MONGOOSE] DeprecationWarning: Mongoose: the `strictQuery` option will be switched back to `false` by default in Mongoose 7. Use `mongoose.set('strictQuery', false);` if you want to prepare for this change. Or use `mongoose.set('strictQuery', true);` to suppress this warning.
(Use `node --trace-deprecation ...` to show where the warning was created)

Listening on 8080
```
