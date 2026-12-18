# 文档导航

本目录沉淀了若依后台管理系统 8 个核心模块的测试设计、执行结果、缺陷记录、自动化报告摘要和工程化实践。

## 快速入口

| 文档 | 用途 |
|---|---|
| [项目测试总结](项目测试总结.md) | 总体测试数据、缺陷结论、限制与完成情况 |
| [功能测试](功能测试/) | 8 个模块的测试计划、XMind、用例、执行结果和缺陷 |
| [接口测试](接口测试/) | 8 个模块接口用例、执行结果；[共享框架](接口测试/api-automatic-frame-demo/README.md) |
| [UI 测试](UI测试/) | KDT 96 条 + PO 4 条；[UI 测试说明](UI测试/README.md)、[PO 框架](../ui-automation-po/README.md) |
| [性能测试](性能测试/) | JMeter 脚本、造数、本机报告与 [性能总结](性能测试/性能测试总结.md) |
| [测试用例汇总](测试用例汇总/README.md) | 功能、接口、UI 合并总表 |
| [VM 部署与 Jenkins](工程化实践/VM部署与Jenkins.md) | Docker 部署、VM JMeter 复测、Jenkins CI 复现步骤 |
| [仓库首页](../README.md) | 项目总览、运行方式和已知限制 |

## 按模块查文档

| 模块 | 功能测试 | 接口测试 | UI 自动化 |
|---|---|---|---|
| 用户管理 | [README](功能测试/用户管理/README.md) | [README](接口测试/用户管理/README.md) | [README](UI测试/用户管理/README.md) |
| 角色管理 | [README](功能测试/角色管理/README.md) | [README](接口测试/角色管理/README.md) | [README](UI测试/角色管理/README.md) |
| 部门管理 | [README](功能测试/部门管理/README.md) | [README](接口测试/部门管理/README.md) | [README](UI测试/部门管理/README.md) |
| 菜单管理 | [README](功能测试/菜单管理/README.md) | [README](接口测试/菜单管理/README.md) | [README](UI测试/菜单管理/README.md) |
| 字典管理 | [README](功能测试/字典管理/README.md) | [README](接口测试/字典管理/README.md) | [README](UI测试/字典管理/README.md) |
| 通知公告 | [README](功能测试/通知公告/README.md) | [README](接口测试/通知公告/README.md) | [README](UI测试/通知公告/README.md) |
| 日志管理 | [README](功能测试/日志管理/README.md) | [README](接口测试/日志管理/README.md) | [README](UI测试/日志管理/README.md) |
| 定时任务 | [README](功能测试/定时任务/README.md) | [README](接口测试/定时任务/README.md) | [README](UI测试/定时任务/README.md) |

## 核心测试数据

| 资产 | 数量 | 结果 |
|---|---:|---|
| XMind 测试点 | 815 | 8 个模块 |
| 功能测试用例 | 544 | 已全部导入禅道 |
| 接口自动化用例 | 253 | 231 通过，22 条对应已知缺陷 |
| UI 自动化用例 | 100 | KDT 96 + PO 4，全部通过 |
| 禅道 active 缺陷 | 26 | 保留为测试发现记录；部门模块另整理 9 类缺陷 |

## 专项文档

- 功能测试设计方法：等价类、边界值、判定表、场景法、状态迁移、错误推测
- 接口框架：`接口测试/api-automatic-frame-demo/`
- UI 框架：`UI测试/web-auto-frame-demo-test/`（KDT）、`../ui-automation-po/`（PO）
- 性能测试：固定并发、高并发、高频率、阶梯加压、日志大数据量查询
- 工程化：Docker Compose 部署、Jenkins Pipeline、VM 上的 JMeter 轻量复测

> 说明：Allure/JMeter 生成的 HTML 报告、`.jtl` 和日志属于本地生成物，不纳入版本库；可按对应 README 或 Jenkinsfile 重新生成。
