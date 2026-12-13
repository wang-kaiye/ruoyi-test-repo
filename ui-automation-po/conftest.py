import os
import time

import pymysql
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.service import Service

from pages.base_page import BasePage

BASE_URL = os.getenv("UI_BASE_URL", "http://127.0.0.1:80")
DRIVER_PATH = os.getenv("CHROME_DRIVER_PATH", "./driver/chromedriver.exe")
DB = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", "123456"),
    "database": os.getenv("DB_NAME", "ry-vue"),
    "charset": "utf8mb4",
    "autocommit": True,
}


def cleanup():
    conn = pymysql.Connection(**DB)
    cur = conn.cursor()
    cur.execute("delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_po_%')")
    cur.execute("delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_po_%')")
    cur.execute("delete from sys_user where user_name like 'at_po_%'")
    cur.close()
    conn.close()


@pytest.fixture(scope="session", autouse=True)
def data_init_and_destroy():
    cleanup()
    yield
    cleanup()


@pytest.fixture()
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--start-maximized")
    if os.getenv("UI_HEADLESS", "false").lower() == "true":
        options.add_argument("--headless=new")
        options.add_argument("--window-size=1920,1080")
    service = Service(DRIVER_PATH) if os.path.exists(DRIVER_PATH) else None
    browser = webdriver.Chrome(service=service, options=options) if service else webdriver.Chrome(options=options)
    browser.base_url = BASE_URL
    yield browser
    browser.quit()


@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()
    if report.when != "call" or not report.failed:
        return

    browser = item.funcargs.get("driver")
    if browser is None:
        return

    os.makedirs("screenshot", exist_ok=True)
    name = item.name.replace("/", "_").replace("\\", "_")
    path = os.path.join("screenshot", f"{name}_{time.strftime('%Y%m%d_%H%M%S')}.png")
    browser.save_screenshot(path)
