from __future__ import annotations

import openpyxl

OUT = r"E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试\web-auto-frame-demo-test\data\若依用户管理UI用例.xlsx"

CN = ["编号", "模块", "场景", "标题", "步骤序号", "步骤名称", "关键动作", "定位方式", "元素信息", "数据", "组元素索引", "是否执行"]
EN = ["id", "feature", "story", "title", "step_num", "step_name", "keyword", "by", "value", "data", "index", "is_true"]


def case(cid, feature, story, title, steps):
    rows = []
    for i, (name, keyword, by, value, data, index) in enumerate(steps, 1):
        rows.append([cid if i == 1 else None, feature if i == 1 else None, story if i == 1 else None,
                     title if i == 1 else None, i, name, keyword, by, value, data, index, True if i == 1 else None])
    return rows


data = []
data += case("ui_login_001", "登录", "登录成功", "admin 登录成功", [
    ("打开登录页", "open", None, None, "http://127.0.0.1:80/login", None),
    ("输入账号", "input", "xpath", "//input[@placeholder='账号']", "admin", None),
    ("输入密码", "input", "xpath", "//input[@placeholder='密码']", "admin123", None),
    ("点击登录", "click", "xpath", "//button[.//span[contains(.,'登')]]", None, None),
    ("断言进入首页", "assert_url", None, None, "/index", None),
    ("断言首页菜单", "assert_element_exist", "xpath", "//span[.='首页']", None, None),
])
data += case("ui_login_002", "登录", "登录失败", "错误密码登录失败", [
    ("打开登录页", "open", None, None, "http://127.0.0.1:80/login", None),
    ("输入账号", "input", "xpath", "//input[@placeholder='账号']", "admin", None),
    ("输入错误密码", "input", "xpath", "//input[@placeholder='密码']", "wrong123", None),
    ("点击登录", "click", "xpath", "//button[.//span[contains(.,'登')]]", None, None),
    ("断言错误提示", "assert_element_exist", "xpath", "//*[contains(text(),'用户不存在/密码错误')]", None, None),
])
data += case("ui_user_001", "用户管理", "进入页面", "进入用户管理页面", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("断言搜索框", "assert_element_exist", "xpath", "//input[@placeholder='请输入用户名称']", None, None),
])
data += case("ui_user_002", "用户管理", "查询", "按用户名 admin 查询", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "admin", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("断言 admin 行", "assert_element_exist", "xpath", "//td[contains(.,'admin')]", None, None),
])
data += case("ui_user_003", "用户管理", "查询空结果", "查询不存在用户显示暂无数据", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入不存在用户", "input", "xpath", "//input[@placeholder='请输入用户名称']", "zzz_no_user", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("断言暂无数据", "assert_element_exist", "xpath", "//*[contains(.,'暂无数据')]", None, None),
])
data += case("ui_user_004", "用户管理", "新增弹窗", "打开新增用户弹窗", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("点击新增", "click", "xpath", "//button[.//span[.='新增']]", None, None),
    ("断言昵称输入框", "assert_element_exist", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入用户昵称']", None, None),
])
data += case("ui_user_005", "用户管理", "新增", "新增用户 at_ui_01", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("点击新增", "click", "xpath", "//button[.//span[.='新增']]", None, None),
    ("输入昵称", "input", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入用户昵称']", "UI测试01", None),
    ("输入用户名", "input", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("输入密码", "input", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入用户密码']", "Test@12345", None),
    ("输入手机号", "input", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入手机号码']", "13900007777", None),
    ("点击确定", "click", "xpath", "//div[contains(@class,'el-dialog')]//button[.//span[contains(.,'确 定')]]", None, None),
    ("断言新增成功", "assert_element_exist", "xpath", "//*[contains(text(),'新增成功')]", None, None),
])
data += case("ui_user_006", "用户管理", "查询", "查询新增用户 at_ui_01", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("断言用户行", "assert_element_exist", "xpath", "//td[contains(.,'at_ui_01')]", None, None),
])
data += case("ui_user_007", "用户管理", "修改", "修改昵称为 UI测试01改", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("点击行内修改", "click", "xpath", "//tr[contains(.,'at_ui_01')]//button[1]", None, None),
    ("修改昵称", "input", "xpath", "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入用户昵称']", "UI测试01改", None),
    ("点击确定", "click", "xpath", "//div[contains(@class,'el-dialog')]//button[.//span[contains(.,'确 定')]]", None, None),
    ("断言修改成功", "assert_element_exist", "xpath", "//*[contains(text(),'修改成功')]", None, None),
])
data += case("ui_user_008", "用户管理", "状态", "停用用户 at_ui_01", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("点击状态开关", "click", "xpath", "//tr[contains(.,'at_ui_01')]//div[contains(@class,'el-switch')]", None, None),
    ("确认停用", "click", "xpath", "//div[contains(@class,'el-message-box')]//button[.//span[contains(.,'确定')]]", None, None),
    ("断言停用成功", "assert_element_exist", "xpath", "//*[contains(text(),'停用成功')]", None, None),
])
data += case("ui_user_009", "用户管理", "重置密码", "重置 at_ui_01 密码", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("点击重置密码", "click", "xpath", "//tr[contains(.,'at_ui_01')]//button[3]", None, None),
    ("输入新密码", "input", "xpath", "//div[contains(@class,'el-message-box')]//input", "NewPass@123", None),
    ("确认重置", "click", "xpath", "//div[contains(@class,'el-message-box')]//button[.//span[contains(.,'确定')]]", None, None),
    ("断言修改成功", "assert_element_exist", "xpath", "//*[contains(text(),'修改成功')]", None, None),
])
data += case("ui_user_010", "用户管理", "分配角色", "打开分配角色弹窗", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("点击分配角色", "click", "xpath", "//tr[contains(.,'at_ui_01')]//button[4]", None, None),
    ("断言角色弹窗", "assert_element_exist", "xpath", "//*[contains(text(),'分配角色')]", None, None),
])
data += case("ui_user_011", "用户管理", "删除", "删除用户 at_ui_01", [
    ("登录", "login", None, None, "{'username': 'admin', 'password': 'admin123'}", None),
    ("打开用户管理", "open", None, None, "http://127.0.0.1:80/system/user", None),
    ("输入用户名", "input", "xpath", "//input[@placeholder='请输入用户名称']", "at_ui_01", None),
    ("点击搜索", "click", "xpath", "//button[.//span[.='搜索']]", None, None),
    ("点击行内删除", "click", "xpath", "//tr[contains(.,'at_ui_01')]//button[2]", None, None),
    ("确认删除", "click", "xpath", "//div[contains(@class,'el-message-box')]//button[.//span[contains(.,'确定')]]", None, None),
    ("断言删除成功", "assert_element_exist", "xpath", "//*[contains(text(),'删除成功')]", None, None),
])


wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Sheet1"
ws.append(CN)
ws.append(EN)
for row in data:
    ws.append(row)
wb.save(OUT)
print("saved", OUT, "rows", len(data))




