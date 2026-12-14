# 若依后台管理系统 测试实战

仓库地址：https://github.com/wang-kaiye/ruoyi-test-repo

基于 RuoYi-Vue 3.9.3（Spring Boot 3 / JDK 17 / MySQL 8 / Redis）的完整测试练习项目，覆盖功能测试、接口自动化、UI 自动化、性能测试和缺陷管理。

## 测试范围

| 类型 | 内容 | 结果 |
|---|---|---|
| 功能测试 | 用户管理 165 个测试点，XMind + 测试计划 + 用例 + 缺陷 | 发现 13 个缺陷，2 个 P1 |
| 接口自动化 | pytest + Excel 数据驱动，34 条用户管理接口用例 | 27 通过，7 条断言失败（已知缺陷） |
| UI 自动化（KDT） | Selenium + 关键字驱动，13 条用户管理 UI 用例 | 13 通过 |
| UI 自动化（PO） | Selenium + Page Object，登录 + 用户 CRUD 流程 | 4 通过 |
| 性能测试 | JMeter 用户列表 100/200 并发 + 登录接口 | 200 并发 866 TPS / 219ms / 0 错误 |

## 目录

```text
ruoyi-repo/
├─ backend/                 RuoYi 后端源码
├─ frontend/                RuoYi 前端源码
├─ docs/
│  ├─ 功能测试/
│  │  ├─ 用户管理/           测试计划、测试点、XMind、执行结果、导入导出
│  │  ├─ 角色管理/
│  │  ├─ 部门管理/
│  │  └─ 菜单管理/
│  ├─ 接口测试/
│  │  ├─ 用户管理/           34 条用例 + 执行结果
│  │  ├─ 角色管理/
│  │  ├─ 部门管理/
│  │  ├─ 菜单管理/
│  │  └─ api-automatic-frame-demo/   共享接口框架
│  ├─ UI测试/
│  │  ├─ 用户管理/           13 条 KDT 用例 + 执行结果
│  │  ├─ 角色管理/
│  │  ├─ 部门管理/
│  │  ├─ 菜单管理/
│  │  └─ web-auto-frame-demo-test/   共享 KDT 框架
│  └─ 性能测试/              JMeter 脚本、造数 SQL、性能报告、监控数据
├─ api-automation/          通用接口自动化模板（Excel 驱动）
├─ ui-automation-kdt/       通用 KDT UI 模板
└─ ui-automation-po/        通用 PO UI 模板
```

## 文档入口

- 功能测试：[用户管理测试计划](docs/功能测试/用户管理/测试计划.md)、[测试点评审](docs/功能测试/用户管理/测试点评审.md)、[测试点说明](docs/功能测试/用户管理/测试点梳理说明.md)
- 接口测试：[框架说明](docs/接口测试/api-automatic-frame-demo/README.md)、[用户管理执行结果](docs/接口测试/用户管理/README.md)
- UI 测试：[KDT 框架说明](docs/UI测试/README.md)、[用户管理执行结果](docs/UI测试/用户管理/README.md)
- 性能测试：[测试报告](docs/性能测试/测试报告.md)、[JMeter 说明](docs/性能测试/README.md)

## 缺陷摘要

13 条缺陷中，比较有代表性的：

1. **P1** 普通账号可通过 `PUT /system/user/authRole` 给任意用户分配超级管理员角色，存在垂直越权；
2. **P1** 并发创建同名用户时两个请求都成功，数据库出现两条同名记录；
3. **P2** 停用用户后旧 token 未失效，仍可访问接口；
4. **P2** 取消角色后旧 token 权限未刷新；
5. **P2** 新增/重置密码未校验长度，能创建永远登录不了的密码；
6. **P2** 手机号只校验长度，不校验格式；
7. **P2** 用户名没有字符白名单，特殊字符、中文、SQL 注入字符串都能创建；
8. **P2** 用户名称长度前后端不一致（前端 2~20，后端 1~30）。

## 本地启动

后端：

```powershell
cd backend
mvn -DskipTests package
# 用 JDK 17 启动
java -jar ruoyi-admin/target/ruoyi-admin.jar
```

前端：

```powershell
cd frontend
npm install
npm run dev -- --port 1024
```

默认地址：

- 前端：`http://127.0.0.1:1024`
- 后端：`http://127.0.0.1:8080`
- 数据库：`ry-vue`

> 配置文件里是本地默认的 `root/123456`，仅用于演示。提交公开仓库前建议改成自己的本地配置或环境变量。

## 自动化执行

### 接口

```powershell
cd docs/接口测试/api-automatic-frame-demo
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs --alluredir=./report/json_report --clean-alluredir
allure generate ./report/json_report -o ./report/html_report --clean
```

### UI（KDT）

```powershell
cd docs/UI测试/web-auto-frame-demo-test
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs
```

`driver/` 不入库，首次运行由 Selenium Manager 自动匹配驱动；也可以自己放 `driver/chromedriver.exe`。

### UI（PO）

```powershell
cd ui-automation-po
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs
```

## 性能测试

- 工具：JMeter 5.6.3
- 脚本：`docs/性能测试/jmx/`
- 造数：`docs/性能测试/造数.sql`，生成 10,000 条 `perf_%` 用户
- 报告：`docs/性能测试/测试报告.md`
- JMX 里的 `Authorization` 是占位符 `Bearer YOUR_TOKEN_HERE`，运行前需要替换成登录 token

## 说明

- 性能结果是**单机环境**（8 核 16 线程 / 16GB / SSD，JMeter 与后端、MySQL 同机）的相对对比，不代表生产容量；
- 接口用例中的 7 条失败是负向用例期望 500、实际 200，用于暴露已知缺陷，不是脚本错误；
- 仓库不包含 `node_modules`、`target`、浏览器驱动、Allure/JMeter 生成的 HTML 报告，这些都可以按上面的命令重新生成。

## License

RuoYi 后端与前端遵循原项目 License，测试代码与文档为本项目练习内容。

