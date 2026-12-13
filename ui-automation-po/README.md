# UI 自动化 PO 框架

基于若依用户管理的 Page Object 框架，和 KDT 版本分开。

## 结构

```text
ui-automation-po/
├─ pages/
│  ├─ base_page.py     # 显式等待、点击、输入、截图
│  ├─ login_page.py    # 登录页元素 + login()
│  └─ user_page.py     # 用户管理页元素 + 搜索/新增/修改/停用/重置/分配/删除
├─ testcases/
│  ├─ test_login.py    # 登录成功/失败
│  └─ test_user.py     # 搜索、CRUD 流程
├─ conftest.py         # driver fixture、失败截图、at_po_% 清理
├─ pytest.ini
├─ requirements.txt
└─ README.md
```

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\ui-automation-po
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt

$env:UI_BASE_URL='http://127.0.0.1:80'
python -m pytest -vs --alluredir=./report/json_report --clean-alluredir
allure generate ./report/json_report -o ./report/html_report --clean
```

## 结果

```text
4 passed in 32.43s
```

覆盖：

1. 登录成功；
2. 登录失败；
3. 用户管理搜索/空结果；
4. 新增 → 查昵称 → 修改昵称 → 停用 → 重置密码 → 打开分配角色 → 删除。

结果文件（运行后生成，不提交）：

- `report/pytest-result.txt`
- `report/json_report`
- `report/html_report/index.html`

## KDT 和 PO 的区别

| | KDT | PO |
|---|---|---|
| 用例写法 | Excel 一行一步骤 | Python 测试方法 |
| 元素位置 | Excel 的 `by/value` | Page 类常量 |
| 复用 | 关键字复用 | 页面方法复用 |
| 维护 | 页面一变改 Excel 多行 | 只改 Page 类 |
| 适合 | 快速铺用例、非开发同学 | 长期维护、复杂交互 |

KDT 在 `ui-automation-kdt`，PO 在本目录。

