# 用户管理接口测试

## 用例与结果

- 用例：`../api-automatic-frame-demo/data/用户管理接口用例.xlsx`
- 框架说明：`../api-automatic-frame-demo/README.md`
- 执行结果：`../api-automatic-frame-demo/report/summary.md`
- pytest 输出：`../api-automatic-frame-demo/report/pytest-result.txt`

## 结果

```text
34 条：27 通过，7 条断言失败（已知缺陷）
```

## 说明

框架是共享的，用户管理用例放在框架的 `data/` 下。角色、部门、菜单模块可以复用同一套 Excel 驱动和 token/DB 断言，只换用例文件。
