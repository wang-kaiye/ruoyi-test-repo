import logging

import allure
import pymysql
import requests

from config.config import *


@allure.step("2.发送HTTP请求")
def send_http_request(**result_data):
    res = requests.request(**result_data)
    logging.info(f"2.发送HTTP请求，响应文本为: {res.text}")
    return res

def send_jdbc_request(sql, index=0):
    conn = pymysql.Connection(
        host=DB_HOST,
        port=DB_PORT,
        database=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        charset="utf8"
    ) # 创建jdbc连接
    cur = conn.cursor() # 创建游标
    cur.execute(sql) # 执行sql语句，并处理结果
    result = cur.fetchone()
    cur.close() # 关闭游标
    conn.close() # 关闭连接
    return result[index]