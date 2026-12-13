# 接口测试

## 目录

```text
docs/接口测试/
├─ api-automatic-frame-demo/   原来的框架，原样保留，作为参考
└─ README.md                   本说明
```

通用模板在仓库根目录：

```text
ruoyi-repo/api-automation/
```

## 原框架能不能用

可以**借鉴**，不建议直接拿来跑若依。

### 能复用的部分

- Excel 数据驱动：一行一条用例；
- Requests 发请求，JSONPath 提取响应；
- PyMySQL 做数据库断言和 SQL 提取；
- Jinja2 `{{变量}}` 在用例之间传 token / userId；
- Allure 报告、日志、断言封装。

### 不能直接用的部分

1. `config/config.py` 里是另一个商城项目的地址和数据库：

   ```
   http://192.168.10.131:8888/api/private/v1
   mydb / root / 123456
   ```

2. Excel 里的 38 条用例是商城接口，不是若依；
3. 原来的 `eval()` 解析单元格有安全风险；
4. 没有 pytest fixture 级别的 token、DB、数据隔离；
5. 部分 f-string 写法要求 Python 3.12+；
6. 没有并发、重试、环境切换。

## 已经做的整理

- `docs/接口测试/api-automatic-frame-demo/`：原框架副本，去掉缓存和报告，保留原样；
- `api-automation/`：通用模板
  - 配置改成环境变量，默认指向本地若依；
  - `eval` 改成 `ast.literal_eval` / `json.loads`；
  - 修了 Python 3.12 以下不兼容的 f-string；
  - 加了 `README.md`、`.gitignore`；
  - 加了一份 `data/若依登录示例.xlsx`，2 条用例（登录 + getInfo）已验证通过。

## 验证结果

```text
2 passed in 1.07s
```

说明这套 Excel 驱动 + token 传递 + JSONPath 断言的思路是能用的。

## 建议

- 想快速铺接口用例：用 `api-automation`，把 Excel 换成若依用例；
- 想做长期维护的框架：建议在 `autotest/` 重新用 pytest fixture + YAML 搭，Excel 只做数据源或不用；
- 两套不要混着改，模板只作为参考。

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\api-automation
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
$env:EXCEL_FILE='./data/若依登录示例.xlsx'
python -m pytest -vs
```

默认 `EXCEL_FILE` 还是原 demo 的 `测试用例完整版.xlsx`，跑若依时记得改环境变量。

