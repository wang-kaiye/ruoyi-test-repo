# 若依后台管理系统 测试实战

GitHub：https://github.com/wang-kaiye/ruoyi-test-repo  
Gitee 镜像：https://gitee.com/vVANgE888/test-ruoyii.git

基于 RuoYi-Vue 3.9.3（Spring Boot 3 / JDK17 / MySQL 8 / Redis）的完整测试实践项目。  
测试范围覆盖功能测试、接口自动化、UI 自动化、性能测试、缺陷管理，以及 VM 部署和 Jenkins CI。

> 项目总览：[docs/项目测试总结.md](docs/项目测试总结.md)  
> 文档导航：[docs/README.md](docs/README.md)

## 当前状态

- 8 个核心模块均已完成至少一轮功能执行；
- 功能、接口、UI、性能测试资产和报告摘要已归档；
- 接口自动化：253 条，231 通过、22 条对应已知缺陷失败；
- UI 自动化：100 条全部通过；
- 已部署到 CentOS 7 Jenkins VM，并完成一次 JMeter 轻量复测；
- Jenkins Pipeline 已能从 Gitee 拉取代码、执行 8 模块接口回归并归档 Allure。

> 当前 Pipeline 为 `UNSTABLE`，原因是已知缺陷用例断言失败，并非 Jenkins 或环境故障。  
> 缺陷保留为 active 状态作为测试发现证据；本项目不要求修复缺陷后关闭。

## 测试范围与结果

| 类型 | 范围/资产 | 结果 |
|---|---|---|
| 功能测试 | 用户、角色、部门、菜单、字典、通知公告、日志、定时任务；815 个 XMind 测试点、544 条功能用例 | 8 个模块均完成执行；禅道 26 个 active 缺陷，部门模块另整理 9 类缺陷 |
| 接口自动化 | pytest + requests + PyMySQL + openpyxl + Allure，Excel 数据驱动，8 个模块共 253 条 | 231 通过、22 条对应已知缺陷 |
| UI 自动化（KDT） | Selenium 关键字驱动，8 个模块 96 条、558 个步骤 | 96 通过 |
| UI 自动化（PO） | Selenium 页面对象，用户管理登录与主流程 4 条 | 4 通过 |
| 性能测试（本机） | 固定并发、高并发、高频率、阶梯加压、10 万条日志查询 | 用户列表约 950 TPS 吞吐平台；800 并发达到 Tomcat 线程上限；固定并发场景均 0 错误 |
| 性能测试（VM） | 50 线程 / Ramp-Up 10s / 60s，用户列表 | 31,410 样本、523.7 TPS、平均 87.64ms、P99 184ms、0 错误 |

## 目录结构

```text
ruoyi-repo/
├─ backend/                         RuoYi 后端源码
├─ frontend/                        RuoYi 前端源码
├─ deploy/                          Docker Compose 与后端 Dockerfile
├─ docs/
│  ├─ 项目测试总结.md                总体结果、缺陷与结论
│  ├─ README.md                     文档导航
│  ├─ 功能测试/{用户,角色,部门,菜单,字典,通知公告,日志,定时任务}/
│  ├─ 接口测试/
│  │  ├─ {用户,角色,部门,菜单,字典,通知公告,日志,定时任务}/
│  │  └─ api-automatic-frame-demo/  共享接口自动化框架
│  ├─ UI测试/
│  │  ├─ {用户,角色,部门,菜单,字典,通知公告,日志,定时任务}/
│  │  └─ web-auto-frame-demo-test/  共享 KDT 框架
│  ├─ 性能测试/                      JMX、造数 SQL、测试报告、监控数据、VM 复测结果
│  ├─ 测试用例汇总/                  功能/接口/UI 合并总表
│  └─ 工程化实践/VM部署与Jenkins.md  VM 部署、JMeter、Jenkins 复现记录
├─ api-automation/                  接口自动化模板
├─ ui-automation-kdt/               KDT UI 自动化模板
├─ ui-automation-po/                PO UI 自动化模板
├─ postman/                         接口集合
├─ scripts/                         Shell 练习脚本
├─ Jenkinsfile                      Jenkins Pipeline
└─ start-all.bat
```

## 文档导航

- [项目测试总结](docs/项目测试总结.md)：8 个模块的测试结果与结论
- [文档导航](docs/README.md)：按模块、专项整理了全部文档入口
- [功能测试目录](docs/功能测试)：测试计划、测试点、用例、执行结果、缺陷清单
- [接口测试说明](docs/接口测试/README.md)、[接口框架说明](docs/接口测试/api-automatic-frame-demo/README.md)
- [UI 测试说明](docs/UI测试/README.md)、[KDT 框架目录](docs/UI测试/web-auto-frame-demo-test/)
- [性能测试总结](docs/性能测试/性能测试总结.md)、[性能测试报告](docs/性能测试/测试报告.md)
- [测试用例汇总](docs/测试用例汇总/README.md)
- [VM 部署与 Jenkins 实践](docs/工程化实践/VM部署与Jenkins.md)

## 代表性缺陷

- **P1 垂直越权**：普通账号可通过 `PUT /system/user/authRole` 给任意用户分配超管角色；
- **P1 并发同名数据**：并发创建同名用户/角色时，两个请求都成功并写入重复记录；
- **旧 token 权限未失效**：停用用户/角色或移除菜单后，旧 token 仍能访问相关接口；
- **部门层级成环**：部门父子关系可被更新成环；
- **参数校验缺失**：排序值可为负数、状态字段可写入非法值、手机号和密码格式校验不足；
- **异常数据处理**：不存在的数据执行修改/删除仍返回成功，XSS 载荷被静默清洗等。

更多缺陷及复现证据见各模块 `缺陷清单.md` 和 `docs/接口测试/*/README.md`。

## 本地运行

### 后端

```powershell
cd backend
mvn -DskipTests package
# 使用 JDK17 启动
java -jar ruoyi-admin/target/ruoyi-admin.jar
```

前端：

```powershell
cd frontend
npm install
npm run dev -- --port 1024
```

默认端口：

- 前端：`http://127.0.0.1:1024`
- 后端：`http://127.0.0.1:8080`
- MySQL：`127.0.0.1:3306`，数据库 `ry-vue`
- Redis：`127.0.0.1:6379`

> 配置里的 `root/123456` 仅用于本地演示，公开仓库不要写真实密码或 token。

## 自动化执行

### 接口自动化

```powershell
cd docs/接口测试/api-automatic-frame-demo
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs --alluredir=./report/json_report --clean-alluredir
allure generate ./report/json_report -o ./report/html_report --clean
```

切换模块时设置 `EXCEL_FILE`，例如：

```powershell
$env:EXCEL_FILE = './data/用户管理接口用例.xlsx'
$env:BASE_URL = 'http://127.0.0.1:8080'
```

### UI 自动化

KDT：

```powershell
cd docs/UI测试/web-auto-frame-demo-test
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs
```

PO：

```powershell
cd ui-automation-po
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs
```

`driver/` 不入库，首次运行由 Selenium Manager 自动匹配浏览器驱动。

### Jenkins Pipeline

Gitee 上的 `Jenkinsfile` 会：

1. 拉取 `main` 分支；
2. 创建 Python venv 并安装依赖；
3. 依次执行 8 个模块的接口自动化；
4. 生成并归档 Allure 报告。

当前结果：`UNSTABLE`（22 条已知缺陷失败）。流水线未配置自动触发，可在 Jenkins 页面手动执行，或增加 Poll SCM / WebHook。

## 性能测试

- 工具：JMeter 5.6.3（CLI 非 GUI 模式）
- 本机脚本：`docs/性能测试/jmx/`
- 造数：`docs/性能测试/造数.sql`
- 本机报告：`docs/性能测试/测试报告.md`
- 总结：`docs/性能测试/性能测试总结.md`
- VM 轻量复测：`docs/工程化实践/VM部署与Jenkins.md`、`docs/性能测试/vm-statistics.json`
- JMX 中 `Authorization` 为占位符，运行前需替换为实际登录 token

## 已知限制

- 性能结果来自个人机/个人 VM，**不代表生产容量**；
- 岗位管理、参数设置不在本轮重点测试范围；
- 缺陷不要求修复关闭，保留 active 状态作为发现记录；
- 22 条接口失败为已知缺陷暴露，不是脚本错误；
- Jenkins 当前仅自动执行接口回归，UI 自动化、性能压测和自动部署尚未接入；
- 自动生成的 HTML 报告、JTL、日志不入库，可按文档命令重新生成。

## License

RuoYi 后端与前端遵循原项目 License；测试代码、测试数据和文档为本项目实践内容。
