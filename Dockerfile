FROM maven:3.9.11-ibm-semeru-17-noble AS builder

WORKDIR /atu

COPY . .

RUN mvn clean package -DskipTests

FROM tomcat:jdk25
RUN rm -rf /usr/local/tomcat/webapps/*
COPY --from=builder /atu/target/personal_web-1.0-SNAPSHOT.war/usr/local/tomcat/webapps/ROOT.war
EXPOSE 8080
CMD [ "catalina.sh", "run" ]