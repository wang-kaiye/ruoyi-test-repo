"""接口自动化配置（本地若依环境）。"""

import os

# 若依后端
BASE_URL = os.getenv("BASE_URL", "http://127.0.0.1:8080")

# 用户管理接口用例
EXCEL_FILE = os.getenv("EXCEL_FILE", "./data/用户管理接口用例.xlsx")
SHEET_NAME = os.getenv("SHEET_NAME", "Sheet1")

# 本地 MySQL
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_NAME = os.getenv("DB_NAME", "ry-vue")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "123456")

# 每次执行前后清理测试数据，保证可重复执行
CLEANUP_SQLS = [
    "delete from sys_user_role where user_id = 99999999",
    "delete from sys_user_role where role_id in (select role_id from sys_role where role_key like 'at_role%')",
    "delete from sys_role_menu where role_id in (select role_id from sys_role where role_key like 'at_role%')",
    "delete from sys_role_dept where role_id in (select role_id from sys_role where role_key like 'at_role%')",
    "delete from sys_role where role_key like 'at_role%'",
    "delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_api_%')",
    "delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_api_%')",
    "delete from sys_user where user_name like 'at_api_%'",
    # 部门管理测试数据
    "delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_dept%')",
    "delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_dept%')",
    "delete from sys_user where user_name like 'at_dept%'",
    "delete from sys_dept where dept_name like 'at_dept%'",
    "delete from sys_dept where dept_name = 'alert(1)'",
    # 菜单/字典/通知/定时任务接口自动化测试数据
    "delete from sys_role_menu where menu_id in (select menu_id from sys_menu where menu_name like 'at_api_menu%')",
    "delete from sys_menu where menu_name like 'at_api_menu%'",
    "delete from sys_notice_read where notice_id in (select notice_id from sys_notice where notice_title like 'at_notice_api%')",
    "delete from sys_notice where notice_title like 'at_notice_api%'",
    "delete from sys_job_log where job_name like 'at_api_job%'",
    "delete from sys_job where job_name like 'at_api_job%'",
    "delete from sys_dict_data where dict_type like 'at_dict_api%'",
    "delete from sys_dict_data where dict_label like 'at_dict_api%'",
    "delete from sys_dict_type where dict_type like 'at_dict_api%'",
]
