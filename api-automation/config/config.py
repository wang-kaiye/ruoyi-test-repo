"""通用接口自动化配置。

优先读环境变量，方便本地 / CI 切换环境。
默认值按若依本地环境填写，换成自己的环境时只改环境变量即可。
"""

import os

# 被测服务地址（若依后端）
BASE_URL = os.getenv("BASE_URL", "http://127.0.0.1:8080")

# Excel 测试用例文件
EXCEL_FILE = os.getenv("EXCEL_FILE", "./data/测试用例完整版.xlsx")
SHEET_NAME = os.getenv("SHEET_NAME", "Sheet1")

# MySQL 配置（若依默认库 ry-vue）
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_NAME = os.getenv("DB_NAME", "ry-vue")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "123456")

# 用例执行后的清理 SQL，按项目实际情况改
# 示例：delete from sys_user where user_name like 'at_%';
CLEANUP_SQLS = [
    # "delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_%')",
    # "delete from sys_user where user_name like 'at_%'",
]
