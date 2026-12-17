FROM eclipse-temurin:17-jre
WORKDIR /app
COPY backend/ruoyi-admin/target/ruoyi-admin.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-Xmx384m", "-jar", "app.jar", \
  "--server.port=8081", \
  "--spring.datasource.druid.master.url=jdbc:mysql://mysql:3306/ry-vue?useUnicode=true&characterEncoding=utf8&zeroDateTimeBehavior=convertToNull&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=GMT%2B8", \
  "--spring.datasource.druid.master.username=root", \
  "--spring.datasource.druid.master.password=123456", \
  "--spring.data.redis.host=redis", \
  "--spring.data.redis.port=6379"]
