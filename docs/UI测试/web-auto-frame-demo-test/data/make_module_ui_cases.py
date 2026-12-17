from __future__ import annotations

import openpyxl

DOCS = r"E:\develop\AI\deepseek_harness_talk\ruoyi-repo\docs\UI测试"
CN = ["编号", "模块", "场景", "标题", "步骤序号", "步骤名称", "关键动作", "定位方式", "元素信息", "数据", "组元素索引", "是否执行"]
EN = ["id", "feature", "story", "title", "step_num", "step_name", "keyword", "by", "value", "data", "index", "is_true"]
LOGIN = "{'username': 'admin', 'password': 'admin123'}"


def S(num, name, kw, by=None, value=None, data=None, index=None):
    return (num, name, kw, by, value, data, index)


def login(n): return S(n, "登录", "login", data=LOGIN)
def goto(n, url): return S(n, "打开页面", "open", data=url)
def search_click(n): return S(n, "点击搜索", "click", "xpath", "//button[.//span[.='搜索']]")
def save(n): return S(n, "点击确定", "click", "xpath", "//div[contains(@class,'el-dialog')]//button[.//span[contains(.,'确 定')]]")
def confirm(n): return S(n, "确认删除", "click", "xpath", "//div[contains(@class,'el-message-box')]//button[.//span[contains(.,'确定')]]")
def exist(n, xpath): return S(n, "断言元素存在", "assert_element_exist", "xpath", xpath)
def not_exist(n, xpath): return S(n, "断言元素不存在", "assert_element_not_exist", "xpath", xpath)
def input_(n, xpath, data): return S(n, "输入", "input", "xpath", xpath, data)
def click(n, xpath): return S(n, "点击", "click", "xpath", xpath)
def wait(n, sec): return S(n, "等待", "wait", data=sec)
def js(n, code): return S(n, "执行JS", "execute_js", data=code)


def save_workbook(name, cases):
    path = f"{DOCS}\\{name}\\若依{name}UI用例.xlsx"
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Sheet1"
    ws.append(CN)
    ws.append(EN)
    for case in cases:
        cid, feature, story, title, steps = case
        for i, step in enumerate(steps):
            row = [cid if i == 0 else None, feature if i == 0 else None, story if i == 0 else None,
                   title if i == 0 else None, *step, True if i == 0 else None]
            ws.append(row)
    wb.save(path)
    print("saved", path, len(cases), "cases")


# ------------------------------------------------------------------ 菜单管理
menu_cases = []
menu_cases.append(("ui_menu_001", "菜单管理", "进入页面", "进入菜单管理页面", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    exist(3, "//input[@placeholder='请输入菜单名称']"),
    exist(4, "//button[.//span[contains(.,'新增')]]"),
]))
menu_cases.append(("ui_menu_002", "菜单管理", "树形", "菜单管理默认首行显示根菜单", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    exist(3, "//div[contains(@class,'el-table__body')]//tr[1]//td[contains(.,'系统管理')]"),
    exist(4, "//button[.//span[contains(.,'展开/折叠')]]"),
]))
menu_cases.append(("ui_menu_003", "菜单管理", "树形", "展开菜单树显示子菜单", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    click(3, "//button[.//span[contains(.,'展开/折叠')]]"),
    exist(4, "//div[contains(@class,'el-table__body')]//td[contains(.,'用户管理')]"),
]))
menu_cases.append(("ui_menu_004", "菜单管理", "查询", "按菜单名称 用户管理 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "用户管理"),
    search_click(4),
    exist(5, "//td[contains(.,'用户管理')]"),
]))
menu_cases.append(("ui_menu_005", "菜单管理", "查询空结果", "查询不存在菜单显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "zzz_no_menu"),
    search_click(4),
    exist(5, "//*[contains(.,'暂无数据')]"),
]))
menu_cases.append(("ui_menu_006", "菜单管理", "新增弹窗", "菜单类型切换字段联动", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    click(3, "//button[.//span[.='新增']]"),
    exist(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入路由地址']"),
    not_exist(5, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入组件路径']"),
    click(6, "//div[contains(@class,'el-dialog')]//label[contains(@class,'el-radio')][contains(.,'菜单')]"),
    wait(7, 1),
    exist(8, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入组件路径']"),
]))
menu_cases.append(("ui_menu_007", "菜单管理", "新增校验", "新增菜单名称为空提示", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    click(3, "//button[.//span[.='新增']]"), save(4),
    exist(5, "//*[contains(text(),'菜单名称不能为空')]"),
]))
menu_cases.append(("ui_menu_008", "菜单管理", "新增", "新增目录 at_ui_menu_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    click(3, "//button[.//span[.='新增']]"),
    input_(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入菜单名称']", "at_ui_menu_01"),
    input_(5, "//div[contains(@class,'el-dialog')]//div[contains(@class,'el-form-item')][.//label[contains(.,'显示排序')]]//input", "1"),
    input_(6, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入路由地址']", "at_ui_menu_01"),
    save(7), exist(8, "//*[contains(text(),'新增成功')]"),
]))
menu_cases.append(("ui_menu_009", "菜单管理", "查询新增菜单", "查询菜单 at_ui_menu_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "at_ui_menu_01"),
    search_click(4), exist(5, "//td[contains(.,'at_ui_menu_01')]"),
]))
menu_cases.append(("ui_menu_010", "菜单管理", "修改", "修改菜单名称为 at_ui_menu_01改", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "at_ui_menu_01"),
    search_click(4),
    click(5, "//tr[contains(.,'at_ui_menu_01')]//button[.//span[contains(.,'修改')]]"),
    input_(6, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入菜单名称']", "at_ui_menu_01改"),
    save(7), exist(8, "//*[contains(text(),'修改成功')]"),
]))
menu_cases.append(("ui_menu_011", "菜单管理", "删除", "删除菜单 at_ui_menu_01改", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "at_ui_menu_01改"),
    search_click(4),
    click(5, "//tr[contains(.,'at_ui_menu_01改')]//button[.//span[contains(.,'删除')]]"),
    confirm(6), exist(7, "//*[contains(text(),'删除成功')]"),
]))
menu_cases.append(("ui_menu_012", "菜单管理", "删除后查询", "删除后查询显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/menu"),
    input_(3, "//input[@placeholder='请输入菜单名称']", "at_ui_menu_01改"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
save_workbook("菜单管理", menu_cases)

# ------------------------------------------------------------------ 字典管理
dict_cases = []
dict_cases.append(("ui_dict_001", "字典管理", "进入页面", "进入字典管理页面", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    exist(3, "//input[@placeholder='请输入字典名称']"),
    exist(4, "//button[.//span[.='新增']]"),
]))
dict_cases.append(("ui_dict_002", "字典管理", "查询", "按字典名称 用户性别 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "用户性别"),
    search_click(4), exist(5, "//td[contains(.,'用户性别')]"),
]))
dict_cases.append(("ui_dict_003", "字典管理", "查询空结果", "查询不存在字典类型显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "zzz_no_dict"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
dict_cases.append(("ui_dict_004", "字典管理", "新增弹窗", "打开新增字典类型弹窗", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    click(3, "//button[.//span[.='新增']]"),
    exist(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入字典名称']"),
]))
dict_cases.append(("ui_dict_005", "字典管理", "新增校验", "新增字典名称为空提示", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    click(3, "//button[.//span[.='新增']]"), save(4),
    exist(5, "//*[contains(text(),'字典名称不能为空')]"),
]))
dict_cases.append(("ui_dict_006", "字典管理", "新增", "新增字典类型 at_ui_dict_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    click(3, "//button[.//span[.='新增']]"),
    input_(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    input_(5, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入字典类型']", "at_ui_dict_01"),
    save(6), exist(7, "//*[contains(text(),'新增成功')]"),
]))
dict_cases.append(("ui_dict_007", "字典管理", "查询新增类型", "查询新增字典类型", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4), exist(5, "//td[contains(.,'at_ui_dict_名称')]"),
]))
dict_cases.append(("ui_dict_008", "字典管理", "进入数据页", "点击字典类型链接进入字典数据页", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4),
    click(5, "//a[contains(.,'at_ui_dict_01')]"),
    S(6, "断言字典数据页", "assert_url", data="/system/dict-data/index/"),
]))
dict_cases.append(("ui_dict_009", "字典管理", "新增字典数据", "在 at_ui_dict_01 下新增数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4), click(5, "//a[contains(.,'at_ui_dict_01')]"),
    S(6, "等待字典数据页", "wait", data=1),
    click(7, "//button[.//span[.='新增']]"),
    input_(8, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入数据标签']", "at_ui_dict_data_01"),
    input_(9, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入数据键值']", "1"),
    save(10), exist(11, "//*[contains(text(),'新增成功')]"),
]))
dict_cases.append(("ui_dict_010", "字典管理", "查询字典数据", "查询新增字典数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4), click(5, "//a[contains(.,'at_ui_dict_01')]"),
    S(6, "等待字典数据页", "wait", data=1),
    input_(7, "//input[@placeholder='请输入字典标签']", "at_ui_dict_data_01"),
    search_click(8), exist(9, "//td[contains(.,'at_ui_dict_data_01')]"),
]))
dict_cases.append(("ui_dict_011", "字典管理", "修改字典数据", "修改字典数据标签", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4), click(5, "//a[contains(.,'at_ui_dict_01')]"),
    S(6, "等待字典数据页", "wait", data=1),
    input_(7, "//input[@placeholder='请输入字典标签']", "at_ui_dict_data_01"),
    search_click(8),
    click(9, "//tr[contains(.,'at_ui_dict_data_01')]//button[.//span[contains(.,'修改')]]"),
    input_(10, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入数据标签']", "at_ui_dict_data_01改"),
    save(11), exist(12, "//*[contains(text(),'修改成功')]"),
]))
dict_cases.append(("ui_dict_012", "字典管理", "删除字典数据", "删除字典数据 at_ui_dict_data_01改", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4), click(5, "//a[contains(.,'at_ui_dict_01')]"),
    S(6, "等待字典数据页", "wait", data=1),
    input_(7, "//input[@placeholder='请输入字典标签']", "at_ui_dict_data_01改"),
    search_click(8),
    click(9, "//tr[contains(.,'at_ui_dict_data_01改')]//button[.//span[contains(.,'删除')]]"),
    confirm(10), exist(11, "//*[contains(text(),'删除成功')]"),
]))
dict_cases.append(("ui_dict_013", "字典管理", "删除字典类型", "删除字典类型 at_ui_dict_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/dict"),
    input_(3, "//input[@placeholder='请输入字典名称']", "at_ui_dict_名称"),
    search_click(4),
    click(5, "//tr[contains(.,'at_ui_dict_名称')]//button[.//span[contains(.,'删除')]]"),
    confirm(6), exist(7, "//*[contains(text(),'删除成功')]"),
]))
save_workbook("字典管理", dict_cases)

# ------------------------------------------------------------------ 通知公告
notice_cases = []
notice_cases.append(("ui_notice_001", "通知公告", "进入页面", "进入通知公告页面", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    exist(3, "//input[@placeholder='请输入公告标题']"),
    exist(4, "//button[.//span[.='新增']]"),
]))
notice_cases.append(("ui_notice_002", "通知公告", "查询", "按公告标题 维护 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "维护"),
    search_click(4), exist(5, "//td[contains(.,'维护通知')]"),
]))
notice_cases.append(("ui_notice_003", "通知公告", "查询空结果", "查询不存在公告显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "zzz_no_notice"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
notice_cases.append(("ui_notice_004", "通知公告", "新增弹窗", "打开新增公告弹窗", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    click(3, "//button[.//span[.='新增']]"),
    exist(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入公告标题']"),
]))
notice_cases.append(("ui_notice_005", "通知公告", "新增校验", "新增公告标题为空提示", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    click(3, "//button[.//span[.='新增']]"), save(4),
    exist(5, "//*[contains(text(),'公告标题不能为空')]"),
]))
notice_cases.append(("ui_notice_006", "通知公告", "新增", "新增公告 at_ui_notice_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    click(3, "//button[.//span[.='新增']]"),
    input_(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入公告标题']", "at_ui_notice_01"),
    click(5, "//div[contains(@class,'el-dialog')]//div[contains(@class,'el-form-item')][.//label[contains(.,'公告类型')]]//div[contains(@class,'el-select')]"),
    js(6, "var els=[...document.querySelectorAll('li.el-select-dropdown__item')];var el=els.find(e=>e.offsetParent!==null&&e.textContent.trim()==='通知');if(el){el.click();}"),
    wait(7, 1), save(8), exist(9, "//*[contains(text(),'新增成功')]"),
]))
notice_cases.append(("ui_notice_007", "通知公告", "查询新增公告", "查询公告 at_ui_notice_01", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "at_ui_notice_01"),
    search_click(4), exist(5, "//td[contains(.,'at_ui_notice_01')]"),
]))
notice_cases.append(("ui_notice_008", "通知公告", "修改", "修改公告标题为 at_ui_notice_01改", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "at_ui_notice_01"),
    search_click(4),
    click(5, "//tr[contains(.,'at_ui_notice_01')]//button[.//span[contains(.,'修改')]]"),
    input_(6, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入公告标题']", "at_ui_notice_01改"),
    save(7), exist(8, "//*[contains(text(),'修改成功')]"),
]))
notice_cases.append(("ui_notice_009", "通知公告", "删除", "删除公告 at_ui_notice_01改", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "at_ui_notice_01改"),
    search_click(4),
    click(5, "//tr[contains(.,'at_ui_notice_01改')]//button[.//span[contains(.,'删除')]]"),
    confirm(6), exist(7, "//*[contains(text(),'删除成功')]"),
]))
notice_cases.append(("ui_notice_010", "通知公告", "删除后查询", "删除后查询显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/notice"),
    input_(3, "//input[@placeholder='请输入公告标题']", "at_ui_notice_01改"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
save_workbook("通知公告", notice_cases)

# ------------------------------------------------------------------ 日志管理
log_cases = []
log_cases.append(("ui_log_001", "日志管理", "进入操作日志", "进入操作日志页面", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/operlog"),
    exist(3, "//th[contains(.,'操作人员')]"),
    exist(4, "//input[@placeholder='请输入系统模块']"),
]))
log_cases.append(("ui_log_002", "日志管理", "操作日志查询", "按系统模块 用户管理 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/operlog"),
    input_(3, "//input[@placeholder='请输入系统模块']", "用户管理"),
    search_click(4), exist(5, "//td[contains(.,'用户管理')]"),
]))
log_cases.append(("ui_log_003", "日志管理", "操作日志查询", "按操作人 admin 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/operlog"),
    input_(3, "//input[@placeholder='请输入操作人员']", "admin"),
    search_click(4), exist(5, "//td[contains(.,'admin')]"),
]))
log_cases.append(("ui_log_004", "日志管理", "操作日志空结果", "查询不存在操作人显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/operlog"),
    input_(3, "//input[@placeholder='请输入操作人员']", "zzz_no_oper"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
log_cases.append(("ui_log_005", "日志管理", "操作日志详情", "打开操作日志详细弹窗", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/operlog"),
    input_(3, "//input[@placeholder='请输入系统模块']", "用户管理"),
    search_click(4), click(5, "//tr[contains(.,'用户管理')]//button[contains(.,'详细')]"),
    exist(6, "//*[contains(@class,'el-dialog__title')][contains(.,'操作日志详细')]"),
]))
log_cases.append(("ui_log_006", "日志管理", "进入登录日志", "进入登录日志页面", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/logininfor"),
    exist(3, "//th[contains(.,'浏览器')]"),
    exist(4, "//input[@placeholder='请输入用户名称']"),
]))
log_cases.append(("ui_log_007", "日志管理", "登录日志查询", "按用户名 admin 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/logininfor"),
    input_(3, "//input[@placeholder='请输入用户名称']", "admin"),
    search_click(4), exist(5, "//td[contains(.,'admin')]"),
]))
log_cases.append(("ui_log_008", "日志管理", "登录日志查询", "按登录地址 127.0.0.1 查询", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/logininfor"),
    input_(3, "//input[@placeholder='请输入登录地址']", "127.0.0.1"),
    search_click(4), exist(5, "//td[contains(.,'127.0.0.1')]"),
]))
log_cases.append(("ui_log_009", "日志管理", "登录日志空结果", "查询不存在用户显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/system/log/logininfor"),
    input_(3, "//input[@placeholder='请输入用户名称']", "zzz_no_login"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
save_workbook("日志管理", log_cases)

# ------------------------------------------------------------------ 定时任务
job_cases = []
job_cases.append(("ui_job_001", "定时任务", "进入页面", "进入定时任务页面", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    exist(3, "//input[@placeholder='请输入任务名称']"),
    exist(4, "//button[.//span[.='新增']]"),
]))
job_cases.append(("ui_job_002", "定时任务", "查询", "按任务名称 系统默认 查询", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "系统默认"),
    search_click(4), exist(5, "//td[contains(.,'系统默认')]"),
]))
job_cases.append(("ui_job_003", "定时任务", "查询空结果", "查询不存在任务显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "zzz_no_job"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
job_cases.append(("ui_job_004", "定时任务", "新增弹窗", "打开新增任务弹窗", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    click(3, "//button[.//span[.='新增']]"),
    exist(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入任务名称']"),
]))
job_cases.append(("ui_job_005", "定时任务", "新增校验", "新增任务名称为空提示", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    click(3, "//button[.//span[.='新增']]"), save(4),
    exist(5, "//*[contains(text(),'任务名称不能为空')]"),
]))
job_cases.append(("ui_job_006", "定时任务", "新增", "新增任务 at_ui_job_01", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    click(3, "//button[.//span[.='新增']]"),
    input_(4, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入任务名称']", "at_ui_job_01"),
    click(5, "//div[contains(@class,'el-dialog')]//div[contains(@class,'el-form-item')][.//label[contains(.,'任务分组')]]//div[contains(@class,'el-select')]"),
    js(6, "var els=[...document.querySelectorAll('li.el-select-dropdown__item')];var el=els.find(e=>e.offsetParent!==null&&e.textContent.trim()==='默认');if(el){el.click();}"),
    wait(7, 1),
    input_(8, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入调用目标字符串']", "ryTask.ryNoParams"),
    input_(9, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入cron执行表达式']", "0 0 1 1 1 ?"),
    save(10), exist(11, "//*[contains(text(),'新增成功')]"),
]))
job_cases.append(("ui_job_007", "定时任务", "查询新增任务", "查询任务 at_ui_job_01", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01"),
    search_click(4), exist(5, "//td[contains(.,'at_ui_job_01')]"),
]))
job_cases.append(("ui_job_008", "定时任务", "修改", "修改任务名称为 at_ui_job_01改", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01"),
    search_click(4), click(5, "//tr[contains(.,'at_ui_job_01')]//button[1]"),
    input_(6, "//div[contains(@class,'el-dialog')]//input[@placeholder='请输入任务名称']", "at_ui_job_01改"),
    save(7), exist(8, "//*[contains(text(),'修改成功')]"),
]))
job_cases.append(("ui_job_009", "定时任务", "详情", "查看任务详细弹窗", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01改"),
    search_click(4), click(5, "//tr[contains(.,'at_ui_job_01改')]//button[4]"),
    exist(6, "//*[contains(@class,'el-dialog__title')][contains(.,'任务详细')]"),
]))
job_cases.append(("ui_job_010", "定时任务", "执行", "立即执行任务一次", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01改"),
    search_click(4), click(5, "//tr[contains(.,'at_ui_job_01改')]//button[3]"),
    confirm(6), exist(7, "//*[contains(text(),'执行成功')]"),
]))
job_cases.append(("ui_job_011", "定时任务", "删除", "删除任务 at_ui_job_01改", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01改"),
    search_click(4), click(5, "//tr[contains(.,'at_ui_job_01改')]//button[2]"),
    confirm(6), exist(7, "//*[contains(text(),'删除成功')]"),
]))
job_cases.append(("ui_job_012", "定时任务", "删除后查询", "删除后查询显示暂无数据", [
    login(1), goto(2, "http://127.0.0.1:80/monitor/job"),
    input_(3, "//input[@placeholder='请输入任务名称']", "at_ui_job_01改"),
    search_click(4), exist(5, "//*[contains(.,'暂无数据')]"),
]))
save_workbook("定时任务", job_cases)
