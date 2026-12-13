# UI 测试

## 目录

```text
docs/UI测试/
├─ web-auto-frame-demo-test/   KDT 关键字驱动框架（已改为本地若依）
└─ README.md
```

通用模板在仓库根目录：

```text
ruoyi-repo/ui-automation-kdt/
```

## 原框架能不能用

可以，但要改。它原本是 WMS 项目的 **KDT 关键字驱动**框架：

- Excel 一行一个步骤；
- 关键字：`open/click/input/assert_url/assert_element_exist/login`；
- 多 Sheet、合并单元格；
- 断言、失败截图、Allure、pytest-rerunfailures。

### 已改的地方

- `BASE_URL` 改为 `http://127.0.0.1:80`；
- `login` 改为若依登录页（账号/密码，无验证码）；
- 删除 WMS 初始化 SQL，改为清理 `at_ui_%`；
- `input` 先 `clear()`，避免默认值拼接；
- 登录后等待 URL 离开 `/login`；
- `assert_url` 最多等 5 秒；
- 驱动不入库，首次运行由 Selenium Manager 自动匹配 Chrome 版本，也可以自己放 `driver/chromedriver.exe`；
- 删除 WMS 业务用例，改为若依用户管理冒烟。

### 已验证

13 条若依用户管理 UI 用例全部通过：

1. admin 登录成功；
2. 错误密码登录失败；
3. 进入用户管理；
4. 按 admin 查询；
5. 查询不存在用户显示暂无数据；
6. 打开新增用户弹窗；
7. 新增用户 at_ui_01；
8. 查询新增用户；
9. 修改昵称；
10. 停用用户；
11. 重置密码；
12. 打开分配角色弹窗；
13. 删除用户。

```text
13 passed in 79.37s
```

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试\web-auto-frame-demo-test
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
python -m pytest -vs
```

或 `python run.py` 生成 Allure 报告。

配置：`config/config.py`

```python
BASE_URL = "http://127.0.0.1:80"
EXCEL_FILE = "./data/若依用户管理UI用例.xlsx"
DRIVER_TYPE = "local"
HEADLESS = False
```

## KDT 的局限

- 业务关键字 `login` 写死若依，换项目要改；
- 页面元素全写在 Excel，页面一变要改很多行；
- 一个用例一个浏览器，跑 100 条会很慢；
- 没有 PO 的页面对象复用，复杂交互（弹窗、树、下拉）维护成本高；
- 用例顺序依赖（登录 → 后续操作）。

## 下一步：PO 框架

若依前端页面相对稳定，KDT 之后会再做一份 **PO（Page Object）**：

```text
ui-automation-po/
├─ pages/
│  ├─ login_page.py
│  ├─ user_page.py
│  └─ base_page.py
├─ testcases/
│  ├─ test_login.py
│  └─ test_user.py
├─ conftest.py
└─ pytest.ini
```

PO 只封装页面元素和动作，用例写业务流程；比 KDT 更适合长期维护。

