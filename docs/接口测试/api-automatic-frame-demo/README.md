# 用户管理接口自动化（本地版）

## 运行

```powershell
cd E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\接口测试\api-automatic-frame-demo
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt

python -m pytest -vs
# 或
python run.py
```

默认配置：

- 后端：`http://127.0.0.1:8080`
- 数据库：`127.0.0.1:3306 / ry-vue / root / 123456`
- 用例：`data/用户管理接口用例.xlsx`

## 用例设计来源（没有接口文档时）

1. **OpenAPI/Swagger**：项目已开启 springdoc
   - `http://127.0.0.1:8080/v3/api-docs`
   - `http://127.0.0.1:8080/swagger-ui/index.html`
2. **Controller 源码**：`SysUserController` 的 `@RequestMapping`、`@PreAuthorize`、参数注解；
3. **前端 API 文件**：`frontend/src/api/system/user.js`，能看出 URL、方法、参数名；
4. **浏览器 F12**：在页面上操作，看 Network 里的请求；
5. **数据库表**：`sys_user`、`sys_user_role`，确定字段、唯一约束、软删除字段。

## 用例结构

`data/用户管理接口用例.xlsx` 共 34 条，覆盖登录、列表查询、新增、详情、修改、状态、重置密码、分配角色、删除、权限。

执行结果：

```text
27 passed, 7 failed
```

7 条失败对应已知缺陷：

- 4 位密码创建、空密码创建；
- 10 位手机号、非数字手机号创建；
- 特殊字符用户名创建；
- 给不存在用户分配角色；
- 重置为 4 位密码。

## 可重复执行

`configtest.py` 的 session fixture 会在执行前、执行后各清理一次：

```sql
delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_api_%');
delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_api_%');
delete from sys_user where user_name like 'at_api_%';
```

测试数据统一用 `at_api_` 前缀，所以连续跑不会冲突。

## 已验证

连续执行两次：

```text
27 passed, 7 failed in 3.50s
```

## Allure 报告

`allure-pytest` 只负责生成 JSON 结果，HTML 报告需要 **Allure Commandline**。

本机已安装到：

```text
E:\develop\allure-2.29.0\bin\allure.bat
```

并已加入用户 PATH。运行：

```powershell
python run.py
```

会自动：

1. 跑 pytest；
2. 生成 `report/json_report`；
3. 调 `allure generate` 生成 `report/html_report`；
4. 打印 `report/html_report/index.html`。

如果只想跑用例、不生成报告：

```powershell
python -m pytest -vs --alluredir=./report/json_report
```

手动生成：

```powershell
allure generate ./report/json_report -o ./report/html_report --clean
allure open ./report/html_report
```

控制台中文乱码时：

```powershell
chcp 65001
$env:PYTHONIOENCODING='utf-8'
```

`report/` 已加入 `.gitignore`，不用提交。

## 说明

- 这套是 Excel 数据驱动，适合快速铺接口用例；
- token 由登录用例通过 JSONPath 提取，后续用例用 `{{token}}`；
- userId 由新增用例通过 SQL 提取，后续用例用 `{{userId}}`；
- 失败用例通过 `check` + `expected` 断言，数据落库用 `sql_check` + `sql_expected`。

