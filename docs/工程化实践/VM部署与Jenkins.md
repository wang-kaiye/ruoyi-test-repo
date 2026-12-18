# VM 部署与 Jenkins 实践

本文记录若依测试项目在 Jenkins 虚拟机上的部署、接口回归和轻量性能复测过程，作为 Docker、Linux/Shell 与 Jenkins Pipeline 的实践说明。

## 环境

| 项 | 内容 |
|---|---|
| 虚拟机 | CentOS 7，4 vCPU，约 3.7GB 内存 + 4GB swap |
| 原有服务 | Jenkins 8080；WMS 容器占用 80 / 9281 / 3306 / 6379 |
| JDK17 | `/opt/jdk17`（Jenkins 2.460 需要） |
| Jenkins | `/opt/jenkins.war`，`http://192.168.10.171:8080` |
| Docker | 26.1.4，Docker Compose v2.27.1 |
| JMeter | 5.6.3，`/opt/apache-jmeter-5.6.3` |
| 若依 | `http://127.0.0.1:8081` |

> 为避免影响原 WMS，若依使用独立端口：后端 8081、MySQL 3307、Redis 6380；Jenkins 仍用 8080。原 WMS 容器未停机、未修改。

## 1. 部署文件

仓库中新增：

```text
deploy/
├─ docker-compose.yml
└─ backend/
   └─ Dockerfile
Jenkinsfile
docs/性能测试/jmx/user-list-vm.jmx
docs/性能测试/vm-statistics.json
```

`deploy/docker-compose.yml` 定义三个服务：

```text
mysql     mysql:8.0  3307→3306  初始化 backend/sql/*.sql
redis     redis:7    6380→6379
backend   deploy-backend:latest  8081→8081
```

三个服务都带 `restart: unless-stopped`；Docker 服务已 `enabled`，所以 VM 重启后若依容器会自动启动（手动 `docker compose down` 后则不会）。

## 2. 构建后端 jar

仓库不提交 `target/`。在本机（或装有 Maven 的构建机）执行：

```powershell
cd backend
mvn -B -DskipTests package
```

生成：

```text
backend/ruoyi-admin/target/ruoyi-admin.jar
```

本实践把该 jar 上传到 VM 的：

```text
/opt/ruoyi/backend/ruoyi-admin/target/ruoyi-admin.jar
```

再把 `deploy/`、`backend/sql/` 放到 `/opt/ruoyi/` 对应目录。

## 3. 启动和验证

```bash
cd /opt/ruoyi
docker compose -f deploy/docker-compose.yml up -d --build
docker ps
curl -i http://127.0.0.1:8081/getInfo
```

看到后端返回认证失败/401 说明服务已启动；未带 token 无法访问业务接口。

### 关闭验证码并刷新缓存

VM 数据库初始化后，数据字典配置 `sys.account.captchaEnabled` 仍可能是开启状态；接口自动化直接登录会得到“验证码已失效”。

```bash
docker exec -i ruoyi-mysql mysql -uroot -p123456 ry-vue <<'SQL'
update sys_config set config_value='false'
where config_key='sys.account.captchaEnabled';
SQL

docker exec ruoyi-redis redis-cli FLUSHALL
docker restart ruoyi-backend
```

登录验证：

```bash
curl -s -X POST http://127.0.0.1:8081/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"admin123"}'
```

## 4. Jenkins Pipeline

Jenkins 中创建 Pipeline Job：

```text
名称：ruoyi-pipeline
Definition：Pipeline script from SCM
SCM：Git
URL：https://gitee.com/vVANgE888/test-ruoyii.git
分支：*/main
Script Path：Jenkinsfile
```

`Jenkinsfile` 当前阶段：

```text
Checkout Gitee
→ 创建 venv 并安装 requirements
→ 依次执行 8 个模块的接口自动化
→ Allure 生成并归档
```

实现要点：

- 使用 `DB_PORT=3307` 连接 VM MySQL；`BASE_URL=http://127.0.0.1:8081`；
- CentOS 7 自带 OpenSSL 1.0.2，`urllib3 v2` 会报错，因此额外安装 `urllib3<2`；
- API 用例中有已知缺陷，Pipeline 对 pytest 命令使用 `|| true`，让 Allure 步骤继续执行；Allure 发布阶段会把构建标记为 `UNSTABLE`。

最近一次构建（#6）：

```text
结果：UNSTABLE
原因：22 条已知缺陷用例断言失败，不是环境/脚本错误
```

补充：

- Jenkins 的 systemd 服务已修正为使用 `/opt/jdk17`，并 `enable` 开机启动；
- 当前未配置定时/WebHook 触发，Pipeline 需手动 Build Now；需要自动触发可加 Poll SCM、WebHook 或 Build periodically；
- 当前只接入接口自动化；UI 自动化需要 VM 的 Chrome/前端，性能压测适合单独定时执行。

## 5. VM 上的 JMeter 轻量复测

复制 JMeter 到 `/opt/apache-jmeter-5.6.3`，登录获取 token 后，把 `user-list-vm.jmx` 中的 `Bearer YOUR_TOKEN_HERE` 替换掉，再执行：

```bash
cd /opt/apache-jmeter-5.6.3/bin
JAVA_HOME=/opt/jdk17 bash ./jmeter \
  -n -t /opt/user-list-vm.jmx \
  -l /opt/result-vm.jtl \
  -e -o /opt/report-vm
```

场景：用户列表查询，50 线程，Ramp-Up 10 秒，持续 60 秒。

统计（`docs/性能测试/vm-statistics.json`）：

| 指标 | 结果 |
|---|---:|
| 样本数 | 31,410 |
| TPS | 523.74 |
| 平均响应 | 87.64 ms |
| P90 | 114.9 ms |
| P95 | 135 ms |
| P99 | 184 ms |
| 错误率 | 0.00% |

这是一次 VM 轻量复测，VM 同时运行 Jenkins、WMS、MySQL、Redis，资源和端口远不如本机压测环境，不能与本机 816/866 TPS 直接对比。

## 6. 复现顺序小结

```text
1. 准备 JDK17、Docker、Docker Compose、Jenkins
2. 构建 backend/ruoyi-admin/target/ruoyi-admin.jar
3. 将 deploy/ 和 SQL 放到 /opt/ruoyi
4. docker compose -f deploy/docker-compose.yml up -d --build
5. 关闭验证码、清 Redis 缓存、重启 backend
6. Jenkins 新建 Pipeline，指向 Gitee main + Jenkinsfile，执行 Build Now
7. 登录取 token，替换 user-list-vm.jmx，使用 JMeter CLI 跑 50 线程 60 秒
```

## 7. 常见问题

| 现象 | 原因 | 处理 |
|---|---|---|
| Jenkins 启动报 `UnsupportedClassVersionError` | 默认 Java 8 | 设置 `JAVA_HOME=/opt/jdk17`，用 `/opt/jdk17/bin/java` |
| 接口大量 401 | 验证码仍生效或 token 未取到 | 关闭 captchaEnabled、`FLUSHALL`、重启 backend |
| Pipeline 报 `urllib3 v2 only supports OpenSSL 1.1.1+` | CentOS 7 OpenSSL 旧 | `pip install urllib3<2` |
| 构建 UNSTABLE | 22 条已知缺陷断言失败 | 属于预期；可按需改 xfail 或拆冒烟任务 |
| 端口冲突 | WMS 占 80/9281/3306/6379 | 若依使用 8081/3307/6380 |
