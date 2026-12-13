# 用户管理 UI 测试执行结果

- 框架：`docs/UI测试/web-auto-frame-demo-test`
- 用例：`data/若依用户管理UI用例.xlsx`
- 执行时间：2026-12-12
- 结果：**13 条全部通过**

## 覆盖

| 用例 | 场景 |
|---|---|
| ui_login_001 | admin 登录成功 |
| ui_login_002 | 错误密码登录失败 |
| ui_user_001 | 进入用户管理页面 |
| ui_user_002 | 按 admin 查询 |
| ui_user_003 | 查询不存在用户显示暂无数据 |
| ui_user_004 | 打开新增用户弹窗 |
| ui_user_005 | 新增用户 at_ui_01 |
| ui_user_006 | 查询新增用户 |
| ui_user_007 | 修改昵称 |
| ui_user_008 | 停用用户 |
| ui_user_009 | 重置密码 |
| ui_user_010 | 打开分配角色弹窗 |
| ui_user_011 | 删除用户 |

## 产物

- pytest 控制台结果：`report/pytest-result.txt`
- Allure 原始结果：`report/json_report`
- Allure HTML：运行 `allure generate` 后生成 `report/html_report/index.html`（生成物不入库）
- 失败截图：`screenshot/`（本次全部通过，无失败截图）

打开报告：

```powershell
allure open ./report/html_report
```

## 说明

- 测试数据统一 `at_ui_%`，执行前后自动清理；
- 每个用例独立启动浏览器，登录后直接打开 `/system/user`；
- 表格刷新会导致元素 stale，`click` 关键字已做重试；
- 新增/编辑弹窗的输入框按 `el-dialog` 限定，避免和顶部搜索框重名。
