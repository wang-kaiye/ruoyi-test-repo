# 菜单管理接口测试执行结果

- 用例：`菜单管理接口用例.xlsx`
- 用例数：39
- 结果：**34 通过，5 失败**
- 执行时间：2026-12-15
- 框架：`docs/接口测试/api-automatic-frame-demo`（Excel 数据驱动）

## 失败用例

| 用例ID | 场景 | 实际 | 期望 | 结论 |
|---:|---|---|---|---|
| 13 | 排序负数 | orderNum=-1 返回 200 | 500 拒绝负数 | 缺陷：后端无 @Min(0) |
| 14 | 状态非法 | status=9 返回 200 并保存 | 500 拒绝非法状态 | 缺陷：状态校验缺失 |
| 28 | 排序非数字 | orderNums=abc 返回 200 | 500 拒绝非数字 | 缺陷：排序写入 NULL |
| 29 | 排序负数 | orderNums=-1 返回 200 | 500 拒绝负数 | 缺陷：持久化负数 |
| 38 | 名称XSS | 返回 200，名称被静默清洗 | 500 拒绝或转义 | 缺陷：静默改写输入 |

## 产物

- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`
- Allure HTML 报告：`report/html_report/index.html`
