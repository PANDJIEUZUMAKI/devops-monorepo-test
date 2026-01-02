FROM postgres:15-alpine

ENV POSTGRES_DB=devops_db
ENV POSTGRES_USER=devops
ENV POSTGRES_PASSWORD=devops123

COPY init.sql /docker-entrypoint-initdb.d/

EXPOSE 5432
