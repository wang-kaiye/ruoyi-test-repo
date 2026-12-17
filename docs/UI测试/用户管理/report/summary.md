# 用户管理 UI 测试执行结果

- 执行时间：2026-12-14
- KDT 用例数：13，**全部通过**
- PO 用例数：4，**全部通过**

## KDT

- 用例：`web-auto-frame-demo-test/data/若依用户管理UI用例.xlsx`
- 覆盖：登录成功/失败、进入用户管理、按用户名查询、空结果、新增、查询、修改、停用、重置密码、分配角色弹窗、删除。
- Allure HTML：`report/html_report/index.html`
- pytest 输出：`pytest-result.txt`

## PO

- 用例：`ui-automation-po/testcases/`
- 覆盖：登录成功、登录失败、用户查询/空结果、新增→修改→停用→重置→分配角色弹窗→删除。
- Allure HTML：`report/po_html_report/index.html`
- 运行命令：

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\ui-automation-po
$env:UI_BASE_URL='http://127.0.0.1:80'
$env:CHROME_DRIVER_PATH='E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试\web-auto-frame-demo-test\driver\chromedriver.exe'
python -m pytest -q --alluredir=./report/json_report --clean-alluredir
allure generate ./report/json_report -o ./report/html_report --clean
```

## 说明

- 测试数据 `at_ui_%` / `at_po_%` 前缀，执行前后自动清理；
- PO 用例手机号调整为 `13700006666`，避开 `perf_%` 压测用户手机号；
- PO 需要显式指定与 Chrome 158 匹配的 chromedriver，避免 PATH 中旧驱动导致会话创建失败。
