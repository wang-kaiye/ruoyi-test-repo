# 浏览器相关配置
import os

BROWSER_TYPE = "chrome"
# local: 用本地 driver；auto: 用 Selenium Manager 自动匹配驱动
DRIVER_TYPE = "local"
CHROME_DRIVER_PATH = "./driver/chromedriver.exe"
EDGE_DRIVER_PATH = "./driver/msedgedriver.exe"
HEADLESS = os.getenv("UI_HEADLESS", "False").lower() == "true"

# 若依前端地址
BASE_URL = "http://127.0.0.1:80"

# UI 用例
EXCEL_FILE = os.getenv("UI_EXCEL_FILE", "./data/若依用户管理UI用例.xlsx")

# 本地 MySQL（清理测试数据用）
DB_HOST = "127.0.0.1"
DB_PORT = 3306
DB_NAME = "ry-vue"
DB_USER = "root"
DB_PASSWORD = "123456"

MULTI_PROCESS = False
