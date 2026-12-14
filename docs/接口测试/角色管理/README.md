# 角色管理接口测试

> 状态：32 条已执行，30 通过，2 条缺陷。

## 用例与结果

- 用例：`角色管理接口用例.xlsx`
- 执行结果：`report/summary.md`
- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`

## 失败项

1. `roleSort=-1` 新增成功（后端缺少 `@Min(0)`）；
2. 角色名称含 `<script>` 保存成功（缺少输入校验/XSS 风险待确认）。

## 运行

```powershell
$env:EXCEL_FILE='.../docs/接口测试/角色管理/角色管理接口用例.xlsx'
python -m pytest -vs --alluredir=./report/json_report --clean-alluredir
```

复用 `docs/接口测试/api-automatic-frame-demo` 框架。
