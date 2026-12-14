import time

import pymysql
import pytest

from config.config import DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER
from utils.driver_utils import get_driver


def _cleanup():
    conn = pymysql.Connection(
        host=DB_HOST,
        port=DB_PORT,
        database=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        charset="utf8mb4",
        autocommit=True,
    )
    cur = conn.cursor()
    cur.execute("delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_ui_%')")
    cur.execute("delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_ui_%')")
    cur.execute("delete from sys_user where user_name like 'at_ui_%'")
    cur.execute("delete from sys_role_menu where role_id in (select role_id from sys_role where role_key like 'at_ui_role%')")
    cur.execute("delete from sys_role_dept where role_id in (select role_id from sys_role where role_key like 'at_ui_role%')")
    cur.execute("delete from sys_role where role_key like 'at_ui_role%'")
    # 部门管理 UI 测试数据
    cur.execute("delete from sys_user_role where user_id in (select user_id from sys_user where user_name like 'at_ui_dept%')")
    cur.execute("delete from sys_user_post where user_id in (select user_id from sys_user where user_name like 'at_ui_dept%')")
    cur.execute("delete from sys_user where user_name like 'at_ui_dept%'")
    cur.execute("delete from sys_dept where dept_name like 'at_ui_dept%'")
    cur.close()
    conn.close()


@pytest.fixture(scope="session", autouse=True)
def data_init_and_destroy():
    _cleanup()
    yield
    _cleanup()


@pytest.fixture(scope="function")
def driver_handler():
    driver = get_driver()
    yield driver
    driver.quit()


@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    res = outcome.get_result()

    if res.when == "call" and res.failed:
        params = item.funcargs
        driver = params["driver_handler"]
        case = params["case"]
        now_time = time.strftime("%Y-%m-%d %H_%M_%S", time.localtime())
        safe_title = str(case["title"]).replace("/", "_").replace("\\", "_")
        png_name = f"./screenshot/失败截图_{case['id']}_{safe_title}_{now_time}.png"
        driver.save_screenshot(png_name)
