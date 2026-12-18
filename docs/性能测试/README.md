# JMeter 性能测试

## 最终总结

所有性能测试场景的汇总见：`docs/性能测试/性能测试总结.md`

在 Jenkins VM 上部署后的 50 线程轻量复测见：[VM性能测试.md](VM性能测试.md)；部署与 Jenkins 步骤见：[VM部署与Jenkins](../工程化实践/VM部署与Jenkins.md)。

## 工具

使用 Apache JMeter 5.6.3（Java 8+），本仓库的脚本在 `jmx/` 目录。

GUI 用来编计划，正式压测用命令行：

## 第一轮压哪个模块

建议：**用户管理-查询列表**

```
GET /system/user/list?pageNum=1&pageSize=10
```

原因：读多写少、可重复、不会污染数据，能压到 MySQL 连接池和分页 SQL。

第二个可以压 **登录**：

```
POST /login
```

BCrypt 比较吃 CPU，但会写 `sys_logininfor`，压完要清理。

不建议第一轮压新增/删除，写操作有唯一索引竞争和脏数据。

## 基础 Test Plan

1. Test Plan
2. 添加 **setUp Thread Group**：登录一次，提取 token
   - HTTP Request：`POST http://127.0.0.1:8080/login`
   - Body Data：`{"username":"admin","password":"admin123"}`
   - JSON Extractor：变量名 `token`，JSON Path `$.token`
3. 添加 **Thread Group**：压查询
   - 线程数 50，Ramp-up 30，循环 10
   - HTTP Request Defaults：协议 `http`，服务器 `127.0.0.1`，端口 `8080`
   - HTTP Header Manager：`Authorization: Bearer ${token}`
   - HTTP Request：`GET /system/user/list`，参数 `pageNum=1`、`pageSize=10`
4. 断言
   - Response Assertion：响应码 200
   - JSON Assertion：`$.code` 等于 200
5. 监听器
   - View Results Tree：调试时用，正式压测关掉
   - Aggregate Report
   - Summary Report

调试时线程数先 1、循环 1，跑通再上 50/100。

## 命令行压测

GUI 只用来编计划，正式跑用 CLI：

```powershell
cd <jmeter>/bin
.\jmeter.bat -n -t <repo>\docs\性能测试\jmx\user-list-200.jmx -l result.jtl -e -o report
```

- `-n` 非 GUI
- `-t` 计划文件
- `-l` 结果 jtl
- `-e -o` 生成 HTML 报告

> JMX 里的 `Authorization` 是占位符 `Bearer YOUR_TOKEN_HERE`，运行前先登录取得 token 并替换。

## 压测前造数据

现在库里只有几个用户，分页压测没意义。先造 1 万条用户：

- 用 SQL 存储过程批量插入；或
- 用 Excel 导入 1000 条 × 10 次。

用户名字段用 `perf_000001` 这种，避免和 `at_%` 测试数据冲突。

## 指标看什么

- 平均响应时间、90% 响应时间、最大响应时间；
- TPS / 吞吐量；
- 错误率；
- 服务器 CPU、内存、MySQL 连接数。

第一轮目标可以定：50 并发下列表查询 90% RT < 500ms，错误率 0%。

## 后续

仓库里已经提供 `jmx/user-list-100.jmx`、`user-list-200.jmx`、`login-20.jmx`，改地址和 token 就能跑。

## 三类性能场景

高并发、高频率、阶梯式加压的完整测试步骤见：

- `docs/性能测试/三类性能场景测试步骤.md`

如果需要补齐这三类场景，按该文档执行并回填结果即可。
