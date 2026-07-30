# bookmarker-api-spring-kubernetes
[Spring Boot + ReactJS (NextJS) UI + Docker Compose + Kubernetes Tutorial Playlist](https://www.youtube.com/watch?v=pGbBuwzyiV4&amp;list=PLuNxlOYbv61h66_QlcjCEkVAj6RdeplJJ)

## Create Docker image

```bash

mvnw jib:build (build and push to dockerhub)
mvn compile jib:dockerBuild (just build, need docker desktop)

docker run -p 8080:8080 chrystejon/bookmarker-api:<tag>
```

### After a change in code

```bash
docker compose down

docker compose build --no-cache
docker compose up

or combine

docker compose up --build
```

## Run multiple docker files

```bash
docker-compose -f docker-compose.yml -f docker-compose-app.yml up -d
```

## Find logs

```bash
docker-compose -f docker-compose.yml -f docker-compose-app.yml logs -f
```

## Running the run.sh script

```bash
chmod +x run.sh

./run.sh

./run.sh stop

./run.sh start_infra (start only infra components and not app) ...
```


## Check data inside the docker container

```bash
docker exec -it bookmarker-db psql -U postgres -d appdb

SELECT current_database();

\dt

SELECT COUNT(*) FROM bookmarks;

SELECT * FROM flyway_schema_history;
```

# React APP

## Create React App

### Our App specific instructions

```javascript
npx create-next-app bookmarker-ui-nextjs --ts

cd bookmarker-ui-nextjs

npm i bootstrap@5.3.8

npm run dev
```


### General react and next app intro

```javascript

npx create-react-app reactjs-demo --template typescript

// npx create-react-router@latest 

npm install react-router-dom@6

npm start

// NextJS

npx create-next-app nextjs-demo --ts

npm run dev

```
