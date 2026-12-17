# 通知公告接口测试执行结果

- 用例：`通知公告接口用例.xlsx`
- 用例数：30
- 结果：**29 通过，1 失败**
- 执行时间：2026-12-15
- 框架：`docs/接口测试/api-automatic-frame-demo`（Excel 数据驱动）

## 失败用例

| 用例ID | 场景 | 实际 | 期望 | 结论 |
|---:|---|---|---|---|
| 17 | 状态非法 | status=9 返回 200 并保存 | 500 拒绝非法状态 | 缺陷：状态校验缺失 |

## 产物

- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`
- Allure HTML 报告：`report/html_report/index.html`
