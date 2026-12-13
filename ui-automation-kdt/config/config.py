"""UI 自动化通用配置（关键字驱动，KDT）。"""

import os

BROWSER_TYPE = os.getenv("UI_BROWSER", "chrome")
# local: 使用 driver 目录下的驱动；auto: 交给 Selenium Manager
DRIVER_TYPE = os.getenv("UI_DRIVER_TYPE", "local")
CHROME_DRIVER_PATH = os.getenv("CHROME_DRIVER_PATH", "./driver/chromedriver.exe")
EDGE_DRIVER_PATH = os.getenv("EDGE_DRIVER_PATH", "./driver/msedgedriver.exe")
HEADLESS = os.getenv("UI_HEADLESS", "false").lower() == "true"

# 被测前端
BASE_URL = os.getenv("UI_BASE_URL", "http://127.0.0.1:80")

EXCEL_FILE = os.getenv("UI_EXCEL_FILE", "./data/若依用户管理UI用例-13.xlsx")

DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_NAME = os.getenv("DB_NAME", "ry-vue")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "123456")

MULTI_PROCESS = False

