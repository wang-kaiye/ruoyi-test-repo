# 接口自动化通用模板

这是从 `api-automatic-frame-demo` 整理出来的 Excel 数据驱动模板，保留了原来的核心思路：

- Excel 维护用例；
- Requests 发请求；
- JSONPath 提取响应字段；
- PyMySQL 做数据库断言和提取；
- Allure 生成报告；
- Jinja2 渲染 `{{变量}}`，实现用例之间的参数传递。

## 目录

```text
api-automation/
├─ config/config.py        # BASE_URL、DB、Excel 路径，支持环境变量
├─ data/                   # Excel 用例
├─ testcases/test_runner.py# 数据驱动执行入口
├─ utils/
│  ├─ analyse_case.py      # 解析请求数据
│  ├─ send_request.py      # HTTP / JDBC
│  ├─ asserts.py           # HTTP / DB 断言
│  ├─ extractor.py         # JSONPath / SQL 提取
│  ├─ excel_utils.py       # 读 Excel
│  ├─ allure_utils.py      # Allure 标题
│  └─ parser.py            # 安全解析单元格（替代 eval）
├─ configtest.py           # 可选的会话结束清理
├─ pytest.ini
├─ requirements.txt
└─ run.py
```

## 快速开始

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\api-automation
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt

# 可选：改环境变量，不改代码
$env:BASE_URL='http://127.0.0.1:8080'
$env:DB_NAME='ry-vue'
$env:DB_PASSWORD='123456'

python -m pytest -vs
# 或
python run.py
```

## Excel 用例格式

第 1 行：中文说明；第 2 行：程序读取的字段名；第 3 行开始：用例数据。

| 字段 | 说明 |
|---|---|
| `id` | 用例编号 |
| `feature` / `story` / `title` | Allure 的模块、场景、标题 |
| `method` | GET / POST / PUT / DELETE |
| `path` | 接口路径，会拼到 `BASE_URL` 后面 |
| `headers` / `params` / `data` / `json` / `files` | 请求数据，支持 JSON 或 Python 字典字符串 |
| `check` | JSONPath，例如 `$..code` |
| `expected` | 期望值；`check` 为空时做“包含”断言 |
| `sql_check` / `sql_expected` | 数据库断言 SQL 和期望值 |
| `jsonExData` | 响应提取，例如 `{"token": "$..token"}` |
| `sqlExData` | 数据库提取，例如 `{"userId": "select user_id from sys_user where user_name='at_01'"}` |
| `is_true` | 是否执行 |

用例之间用 `{{token}}`、`{{userId}}` 引用前面提取的变量。

## 适配若依要改什么

1. `config/config.py` 的 `BASE_URL` 改成 `http://127.0.0.1:8080`；
2. DB 改成 `ry-vue`，账号密码按本地；
3. Excel 用例换成若依的：登录 → 提取 token → 用户管理接口；
4. `sql_check` / `sql_expected` 按 `sys_user`、`sys_user_role` 写；
5. 需要清理数据时，在 `config/config.py` 的 `CLEANUP_SQLS` 里加 SQL。

## 这个模板的局限

- 原来的 demo 用例是另一个商城项目（`192.168.10.131`），直接运行会失败，只保留作格式示例；
- 原框架用 `eval` 解析单元格，已改成 `ast.literal_eval` / `json.loads`；
- 没有 pytest fixture 级别的 token、DB、数据隔离，复杂项目建议改成 `conftest.py` + fixture；
- Excel 适合最开始快速铺用例，用例多了维护成本高，后续可迁 YAML；
- 不支持并发执行，pytest-xdist 需要自己加。

## 和 `docs/接口测试` 的关系

- `docs/接口测试/api-automatic-frame-demo/`：你原来的框架，原样保留作参考；
- 本目录：去掉了硬编码环境、修了 `eval` 和 Python 3.12 以下不兼容的 f-string，作为通用模板。

