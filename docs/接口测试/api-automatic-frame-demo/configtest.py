"""会话级数据清理：执行前清一次，执行后再清一次，保证用例可重复跑。"""

import pymysql
import pytest

from config.config import CLEANUP_SQLS, DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER


def _cleanup():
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


@pytest.fixture(scope="session", autouse=True)
def destroy_data():
    _cleanup()
    yield
    _cleanup()
