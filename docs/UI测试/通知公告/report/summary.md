# 通知公告 UI 测试执行结果

- 用例：`若依通知公告UI用例.xlsx`
- 用例数：10
- 结果：**10 通过**
- 执行时间：2026-12-15
- 框架：`docs/UI测试/web-auto-frame-demo-test`（KDT 关键字驱动）

## 产物

- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`
- Allure HTML 报告：`report/html_report/index.html`

## 说明

- 测试数据统一使用 `at_ui_` 前缀，执行前后自动清理；
- 每条用例独立启动 Chrome，登录后按页面关键字完成操作与断言。
