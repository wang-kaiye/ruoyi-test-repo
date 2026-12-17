# 部门管理接口测试

> 状态：已按 `docs/接口测试/api-automatic-frame-demo` 框架执行。

## 用例与结果

- 用例：`部门管理接口用例.xlsx`（31 条）
- 执行结果：`report/summary.md`
- pytest 输出：`pytest-result.txt`
- Allure 原始结果：`report/json_report`
- HTML 报告：`report/html_report/index.html`

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\接口测试\api-automatic-frame-demo
$env:EXCEL_FILE='E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\接口测试\部门管理\部门管理接口用例.xlsx'
$env:SHEET_NAME='部门管理接口用例'
python -m pytest -vs testcases/test_runner.py --alluredir=..\部门管理\report\json_report --clean-alluredir
allure generate ..\部门管理\report\json_report -o ..\部门管理\report\html_report --clean
```

> 部门管理用例 Sheet 名为 `部门管理接口用例`。
