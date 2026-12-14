# 角色管理 UI 测试

> 状态：12 条全部通过。

## 用例与结果

- 用例：`若依角色管理UI用例.xlsx`
- 执行结果：`report/summary.md`
- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`

## 运行

```powershell
$env:UI_EXCEL_FILE='.../docs/UI测试/角色管理/若依角色管理UI用例.xlsx'
python -m pytest -vs --alluredir=./report/json_report --clean-alluredir
```

复用 `docs/UI测试/web-auto-frame-demo-test` 的 KDT 框架；角色测试数据 `at_ui_role_` 前后自动清理。
