FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
COPY cultivos.json .
COPY src ./src

RUN mvn -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar
COPY --from=build /app/cultivos.json cultivos.json

EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
