"""会话结束时清理测试数据（可选）。

pytest 默认不会加载 configtest.py；需要时把它改名为 conftest.py，
或在自己的 conftest.py 里 import 这个 fixture。
"""

import pymysql
import pytest

from config.config import CLEANUP_SQLS, DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER


@pytest.fixture(scope="session", autouse=True)
def destroy_data():
    yield

    if not CLEANUP_SQLS:
        return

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
    for sql in CLEANUP_SQLS:
        cur.execute(sql)
    cur.close()
    conn.close()
    print("资源销毁完成")
