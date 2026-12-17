# 菜单管理 UI 测试

> 状态：已按 `docs/UI测试/web-auto-frame-demo-test` 的 KDT 框架执行。

## 用例与结果

- 用例：`若依菜单管理UI用例.xlsx`（12 条）
- 执行结果：`report/summary.md`
- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`
- HTML 报告：`report/html_report/index.html`

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试\web-auto-frame-demo-test
$env:UI_EXCEL_FILE='E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试\菜单管理\若依菜单管理UI用例.xlsx'
$env:UI_HEADLESS='true'
python -m pytest -vs testcases/test_runner.py --alluredir=..\菜单管理\report\json_report --clean-alluredir
allure generate ..\菜单管理\report\json_report -o ..\菜单管理\report\html_report --clean
```

## 复用

沿用 `docs/UI测试/web-auto-frame-demo-test` 的 KDT 框架，测试数据 `at_ui_` 前缀在 `conftest.py` 中清理。
