from __future__ import annotations

import openpyxl

OUT = r"E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\接口测试\api-automatic-frame-demo\data\用户管理接口用例.xlsx"

CN = ["编号", "模块", "场景", "标题", "请求方式", "路径", "请求头", "url参数", "data参数",
      "json参数", "文件参数", "校验字段", "预期结果", "数据库校验内容", "数据库预期结果",
      "json提取", "sql提取", "是否执行", "备注"]
EN = ["id", "feature", "story", "title", "method", "path", "headers", "params", "data",
      "json", "files", "check", "expected", "sql_check", "sql_expected",
      "jsonExData", "sqlExData", "is_true", "remark"]

AUTH = '{"Authorization": "Bearer {{token}}"}'
LOGIN = '{"username": "admin", "password": "admin123"}'
USER_JSON = (
    '{"userName": "at_api_01", "nickName": "接口测试01", "password": "Test@12345", '
    '"deptId": 103, "phonenumber": "13900008888", "email": "at_api_01@test.com", '
    '"status": "0", "sex": "0", "roleIds": [2], "postIds": []}'
)
UPDATE_JSON = (
    '{"userId": "{{userId}}", "userName": "at_api_01", "nickName": "接口测试01改", '
    '"deptId": 103, "phonenumber": "13900008888", "email": "at_api_01@test.com", '
    '"status": "0", "sex": "0", "roleIds": [2], "postIds": []}'
)

cases = [
    [1, "登录", "登录成功", "admin 登录并提取 token", "post", "/login", None, None, None, LOGIN, None,
     "$..code", 200, None, None, '{"token": "$..token"}', None, True, ""],
    [2, "登录", "登录失败", "密码错误登录失败", "post", "/login", None, None, None,
     '{"username": "admin", "password": "wrong"}', None, "$..code", 500, None, None, None, None, True, ""],
    [3, "登录", "获取用户信息", "带 token 获取 getInfo", "get", "/getInfo", AUTH, None, None, None, None,
     "$..code", 200, None, None, None, None, True, ""],
    [4, "登录", "未登录", "不带 token 获取 getInfo", "get", "/getInfo", None, None, None, None, None,
     "$..code", 401, None, None, None, None, True, ""],
    [5, "用户管理-查询", "默认分页", "用户列表默认第1页", "get", "/system/user/list", AUTH,
     '{"pageNum": 1, "pageSize": 10}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [6, "用户管理-查询", "用户名查询", "按用户名 admin 查询", "get", "/system/user/list", AUTH,
     '{"pageNum": 1, "pageSize": 10, "userName": "admin"}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [7, "用户管理-查询", "状态查询", "按状态正常查询", "get", "/system/user/list", AUTH,
     '{"pageNum": 1, "pageSize": 10, "status": "0"}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [8, "用户管理-查询", "页码边界", "pageNum=0 默认第1页", "get", "/system/user/list", AUTH,
     '{"pageNum": 0, "pageSize": 10}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [9, "用户管理-查询", "页码边界", "pageNum=999 返回最后一页", "get", "/system/user/list", AUTH,
     '{"pageNum": 999, "pageSize": 10}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [10, "用户管理-新增", "新增成功", "新增用户 at_api_01", "post", "/system/user", AUTH, None, None, USER_JSON, None,
     "$..code", 200, "select count(*) from sys_user where user_name='at_api_01' and del_flag='0'", 1,
     None, '{"userId": "select user_id from sys_user where user_name=\'at_api_01\' and del_flag=\'0\'"}', True, ""],
    [11, "用户管理-新增", "用户名重复", "新增重复用户名失败", "post", "/system/user", AUTH, None, None, USER_JSON, None,
     "$..code", 500, None, None, None, None, True, ""],
    [12, "用户管理-新增", "用户名为空", "用户名为空创建失败", "post", "/system/user", AUTH, None, None,
     '{"userName": "", "nickName": "空用户名", "password": "Test@12345", "deptId": 103, "phonenumber": "13900008889", "email": "empty@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, ""],
    [13, "用户管理-新增", "用户名超长", "31位用户名创建失败", "post", "/system/user", AUTH, None, None,
     '{"userName": "uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu", "nickName": "超长", "password": "Test@12345", "deptId": 103, "phonenumber": "13900008890", "email": "long@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, ""],
    [14, "用户管理-新增", "密码长度", "4位密码创建失败（已知缺陷）", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_p4", "nickName": "密码4位", "password": "Ab12", "deptId": 103, "phonenumber": "13900008891", "email": "p4@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, "已知缺陷：后端未校验密码长度"],

    [15, "用户管理-新增", "手机号格式", "10位手机号创建失败（已知缺陷）", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_ph10", "nickName": "手机10位", "password": "Test@12345", "deptId": 103, "phonenumber": "1390000111", "email": "ph10@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, "已知缺陷：手机号只校验长度"],
    [16, "用户管理-查询", "详情", "按 userId 查用户详情", "get", "/system/user/{{userId}}", AUTH, None, None, None, None,
     "$..code", 200, None, None, None, None, True, ""],
    [17, "用户管理-修改", "修改昵称", "修改昵称为接口测试01改", "put", "/system/user", AUTH, None, None, UPDATE_JSON, None,
     "$..code", 200, "select nick_name from sys_user where user_id={{userId}}", "接口测试01改", None, None, True, ""],
    [18, "用户管理-状态", "停用", "停用用户，status=1", "put", "/system/user/changeStatus", AUTH, None, None,
     '{"userId": "{{userId}}", "status": "1"}', None, "$..code", 200,
     "select status from sys_user where user_id={{userId}}", "1", None, None, True, ""],
    [19, "用户管理-状态", "停用后登录", "停用用户登录失败", "post", "/login", None, None, None,
     '{"username": "at_api_01", "password": "Test@12345"}', None, "$..code", 500, None, None, None, None, True, ""],
    [20, "用户管理-状态", "启用", "启用用户，status=0", "put", "/system/user/changeStatus", AUTH, None, None,
     '{"userId": "{{userId}}", "status": "0"}', None, "$..code", 200,
     "select status from sys_user where user_id={{userId}}", "0", None, None, True, ""],
    [21, "用户管理-重置密码", "重置成功", "重置密码为 NewPass@123", "put", "/system/user/resetPwd", AUTH, None, None,
     '{"userId": "{{userId}}", "password": "NewPass@123"}', None, "$..code", 200, None, None, None, None, True, ""],
    [22, "用户管理-重置密码", "新密码登录", "新密码登录成功", "post", "/login", None, None, None,
     '{"username": "at_api_01", "password": "NewPass@123"}', None, "$..code", 200, None, None, None, None, True, ""],
    [23, "用户管理-分配角色", "分配角色", "给用户分配普通角色", "put", "/system/user/authRole", AUTH,
     '{"userId": "{{userId}}", "roleIds": 2}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
    [24, "用户管理-分配角色", "不存在用户", "给不存在用户分配角色失败（已知缺陷）", "put", "/system/user/authRole", AUTH,
     '{"userId": 99999999, "roleIds": 1}', None, None, None, "$..code", 500, None, None, None, None, True,
     "已知缺陷：未校验 userId，会写脏数据"],
    [25, "用户管理-删除", "删除成功", "删除 at_api_01", "delete", "/system/user/{{userId}}", AUTH, None, None, None, None,
     "$..code", 200, "select del_flag from sys_user where user_id={{userId}}", "2", None, None, True, ""],
    [26, "用户管理-删除", "列表校验", "删除后列表查不到", "get", "/system/user/list", AUTH,
     '{"pageNum": 1, "pageSize": 10, "userName": "at_api_01"}', None, None, None, "$..code", 200,
     "select count(*) from sys_user where user_name='at_api_01' and del_flag='0'", 0, None, None, True, ""],
    [27, "用户管理-删除", "不存在用户", "删除不存在用户返回失败", "delete", "/system/user/99999999", AUTH, None, None, None, None,
     "$..code", 500, None, None, None, None, True, ""],
    [28, "用户管理-权限", "未登录访问", "不带 token 查询用户列表", "get", "/system/user/list", None,
     '{"pageNum": 1, "pageSize": 10}', None, None, None, "$..code", 401, None, None, None, None, True, ""],

    [29, "用户管理-新增", "空密码", "空密码创建失败（已知缺陷）", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_p0", "nickName": "空密码", "password": "", "deptId": 103, "phonenumber": "13900008892", "email": "p0@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, "已知缺陷：空密码可创建"],
    [30, "用户管理-新增", "手机号非数字", "非数字手机号创建失败（已知缺陷）", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_phabc", "nickName": "手机非数字", "password": "Test@12345", "deptId": 103, "phonenumber": "abc123456", "email": "phabc@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, "已知缺陷：手机号格式未校验"],
    [31, "用户管理-新增", "用户名特殊字符", "特殊字符用户名创建失败（已知缺陷）", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_@#$", "nickName": "特殊字符", "password": "Test@12345", "deptId": 103, "phonenumber": "13900008893", "email": "special@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 500, None, None, None, None, True, "已知缺陷：无字符白名单"],
    [32, "用户管理-重置密码", "重置目标", "创建 at_api_reset4 用于重置", "post", "/system/user", AUTH, None, None,
     '{"userName": "at_api_reset4", "nickName": "重置4位", "password": "Test@12345", "deptId": 103, "phonenumber": "13900008894", "email": "reset4@test.com", "status": "0", "roleIds": [2]}',
     None, "$..code", 200, "select count(*) from sys_user where user_name='at_api_reset4' and del_flag='0'", 1,
     None, '{"resetUserId": "select user_id from sys_user where user_name=\'at_api_reset4\' and del_flag=\'0\'"}', True, ""],
    [33, "用户管理-重置密码", "4位密码", "重置为4位密码失败（已知缺陷）", "put", "/system/user/resetPwd", AUTH, None, None,
     '{"userId": "{{resetUserId}}", "password": "Ab12"}', None, "$..code", 500, None, None, None, None, True,
     "已知缺陷：重置密码未校验长度"],
    [34, "用户管理-查询", "空结果", "查询不存在用户返回空列表", "get", "/system/user/list", AUTH,
     '{"pageNum": 1, "pageSize": 10, "userName": "zzz_no_such_user"}', None, None, None, "$..code", 200, None, None, None, None, True, ""],
]

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Sheet1"
ws.append(CN)
ws.append(EN)
for row in cases:
    ws.append(row)
wb.save(OUT)
print("saved", OUT, "cases", len(cases))

