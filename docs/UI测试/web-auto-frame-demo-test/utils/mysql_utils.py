import pymysql
import sqlparse

from config.config import *


def get_connection():
    connection = pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        charset='utf8mb4',
        autocommit=True
    )
    return connection

def execute_sql_file(filepath, procedure_name):
    connection = get_connection()
    # 提取sql文件
    with open(filepath, 'r', encoding='utf-8') as f:
        sql = f.read()
        statements = sqlparse.split(sql) # 使用sqlparse拆分sql语句(智能识别BEGIN...END)
        with connection.cursor() as cursor:
            for statement in statements: # 遍历所有智能识别的结果
                cursor.execute(statement)
            cursor.callproc(procedure_name) # 调用存储过程
            result = cursor.fetchall()
            # for row in result:
            #     print(row) # 打印调试结果
    connection.close()

if __name__ == '__main__':
    # execute_sql_file('../config/test.sql', 'TEST')
    execute_sql_file('../config/destroy.sql', 'DESTROY')
    execute_sql_file('../config/init_warehouse_area.sql', 'INIT_WAREHOUSE_AREA')
    execute_sql_file('../config/init_item_type.sql', 'INIT_ITEM_TYPE')