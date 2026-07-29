# bookmarker-api-spring-kubernetes
[Spring Boot + ReactJS (NextJS) UI + Docker Compose + Kubernetes Tutorial Playlist](https://www.youtube.com/watch?v=pGbBuwzyiV4&amp;list=PLuNxlOYbv61h66_QlcjCEkVAj6RdeplJJ)

## Create Docker image
```bash

mvnw jib:build (build and push to dockerhub)
mvn compile jib:dockerBuild (just build, need docker desktop)

docker run -p 8080:8080 chrystejon/bookmarker-api:<tag>
```
