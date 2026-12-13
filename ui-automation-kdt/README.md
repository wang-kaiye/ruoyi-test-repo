# UI 自动化通用模板（KDT）

从 `web-auto-frame-demo-test` 整理出的关键字驱动（Keyword-Driven Testing）模板，已把登录改为若依。

## 目录

```text
ui-automation-kdt/
├─ config/config.py        # 浏览器、BASE_URL、Excel、DB
├─ core/
│  ├─ keywords.py          # 通用关键字：open/click/input/select/...
│  ├─ assert_keywords.py   # 断言关键字
│  └─ businesskeywords.py  # 业务关键字：login
├─ data/                   # Excel 用例（多 Sheet，一行一步骤）
├─ testcases/test_runner.py
├─ utils/driver_utils.py   # Chrome / Edge 启动
├─ conftest.py             # driver fixture、失败截图、at_ui_% 清理
├─ pytest.ini
├─ requirements.txt
└─ run.py
```

## Excel 用例格式

第 1 行中文、第 2 行字段名、第 3 行开始是步骤。同一条用例只在第一行写 `id/feature/story/title`，后续步骤留空。

| 字段 | 说明 |
|---|---|
| `id/feature/story/title` | 用例编号、模块、场景、标题 |
| `step_num` | 步骤序号 |
| `keyword` | 关键字：open/click/input/assert_url/assert_element_exist/login... |
| `by` | 定位方式：xpath/id/css |
| `value` | 定位表达式 |
| `data` | 输入数据/断言数据；login 用 `{'username': 'admin', 'password': 'admin123'}` |
| `index` | 一组元素取第几个 |
| `is_true` | 是否执行 |

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\ui-automation-kdt
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt

$env:UI_BASE_URL='http://127.0.0.1:80'
python -m pytest -vs
```

或：

```powershell
python run.py
```

## 已验证

基于若依用户管理的 13 条 UI 用例全部通过：

- 登录成功/失败；
- 进入用户管理；
- 查询 admin / 空结果；
- 新增、查询、修改、停用、重置密码、分配角色弹窗、删除。

```text
13 passed in 79.45s
```

## 说明

- 原模板是 WMS 项目，登录 URL、验证码、账号都是硬编码；这里已改成若依的账号/密码 + `BASE_URL`；
- `input` 关键字改为先 `clear()`，避免页面默认值/记住密码导致内容拼接；
- 登录后等待 URL 离开 `/login`，避免异步跳转导致的竞态；
- 驱动不提交到仓库，首次运行由 Selenium Manager 自动匹配；也可以自己放 `driver/chromedriver.exe`；
- 这是 KDT，适合数据驱动铺用例；页面经常变的项目维护成本高。

## 下一步

若依前端页面相对稳定，后续会再造一份 **PO（Page Object）** 框架：

- `pages/login_page.py`、`pages/user_page.py`；
- `testcases/test_login.py`、`test_user.py`；
- 显式等待、失败截图、Allure、pytest fixture；
- 与 KDT 分开存放，KDT 只作参考。

