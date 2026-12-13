import logging

import pytest
from jinja2 import Template

from utils.allure_utils import allure_init
from utils.analyse_case import analyse_case
from utils.asserts import jdbc_assert, http_assert
from utils.excel_utils import read_excel
from utils.extractor import jdbc_extractor, json_extractor
from utils.parser import parse_case_dict
from utils.send_request import send_http_request, send_jdbc_request


class TestRunner:

    # 读取测试用例文件中的全部数据，用属性保存
    data = read_excel()

    # 提取后的数据需要初始化一个全局的属性来保存，可以使用{}字典
    all = {}

    @pytest.mark.parametrize("case", data)
    def test_case(self, case):

        # 在类中引用全局变量（建立测试函数内外all变量的对应关系）
        all = self.all

        # 根据 all 的值渲染 {{变量}}，再解析回 dict
        case = parse_case_dict(Template(str(case)).render(all))

        # 初始化allure报告
        allure_init(case=case)
        # allure.dynamic.feature(case["feature"])
        # allure.dynamic.story(case["story"])
        # allure.dynamic.title(case["title"])
        # allure.dynamic.title(f"ID:{case['id']} -- {case['title']}")

        #0.测试用例的描述信息日志
        logging.info(f"0.用例ID: {case['id']} 模块: {case['feature']} 场景: {case['story']} 标题: {case['title']}")
        # print(case) # {'method': 'post', 'path': '/login', 'headers': None, 'params': None, 'data': '{"username": "admin", "password": "123456"}', 'json': None, 'files': None, 'expected': '登录成功'}

        # 核心步骤1：解析请求数据
        result_data = analyse_case(case=case)
        # 数据解析：1.url不存在 2.部分字符串的值需变为字典 3.预期结果这个参数不能在请求中传输，会报错
        # method = case["method"]
        # url = "http://192.168.10.131:8888/api/private/v1" + case["path"]
        # headers = eval(case["headers"]) if isinstance(case["headers"], str) else None
        # params = eval(case["params"]) if isinstance(case["params"], str) else None
        # data = eval(case["data"]) if isinstance(case["data"], str) else None
        # json = eval(case["json"]) if isinstance(case["json"], str) else None
        # files = eval(case["files"]) if isinstance(case["files"], str) else None
        #
        # result_data = {
        #     "method": method,
        #     "url": url,
        #     "headers": headers,
        #     "params": params,
        #     "data": data,
        #     "json": json,
        #     "files": files
        # }

        # 核心步骤2：发起请求，得到响应结果
        # res = requests.request(**result_data)
        res = send_http_request(**result_data)

        # 核心步骤3：处理断言
        # 响应断言
        # assert res.json()["meta"]["msg"] == case["expected"] # 实际 == 期望

        # HTTP响应断言
        http_assert(case, res)
        # if case["check"]:
        #     assert jsonpath.jsonpath(res.json(), case["check"])[0] == case["expected"]
        # else:
        #     assert case["expected"] in res.text

        # print("校验内容-sql_check：", case["sql_check"])
        # print("预期结果-sql_expected：", case["sql_expected"])

        # 数据库断言
        jdbc_assert(case)
        # if case["sql_check"] and case["sql_expected"]:
        #     assert send_jdbc_request(case["sql_check"]) == case["sql_expected"]

            # # 创建连接
            # conn = pymysql.Connection(
            #     host="192.168.10.131",
            #     port=3306,
            #     database="mydb",
            #     user="root",
            #     password="123456",
            #     charset="utf8"
            # )
            #
            # # 创建游标
            # cur = conn.cursor()
            #
            # # 执行sql语句，并处理结果
            # cur.execute(case["sql_check"])
            # result = cur.fetchone() # 元组
            #
            # # 关闭游标
            # cur.close()
            #
            # # 关闭连接
            # conn.close()

        # 核心步骤4：提取
        # JSON提取
        json_extractor(case, all, res)
        # if case["jsonExData"]:
        #     # 把jsonExData的key和value拆开
        #     for key, value in eval(case["jsonExData"]).items():
        #         print("jsonExData的key为：", key)
        #         print("jsonExData的value为：", value)
        #         value = jsonpath.jsonpath(res.json(), value)[0]
        #         print("提取后的value为：", value)
        #         # 把value的值存放到全局变量all中
        #         all[key] = value
        #         print("全局字典变量all里面的值：", all)

        # 数据库提取
        jdbc_extractor(case, all)
        # if case["sqlExData"]:
        #     for key, value in eval(case["sqlExData"]).items():
        #         print("sqlExData中的key：", key)
        #         print("sqlExData中的value：", value)
                # conn = pymysql.Connection(
                #     host="192.168.10.131",
                #     port=3306,
                #     database="mydb",
                #     user="root",
                #     password="123456",
                #     charset="utf8"
                # )
                # cur = conn.cursor()
                # cur.execute(value) # 执行
                # result = cur.fetchone()
                # cur.close()
                # conn.close()
                # value = send_jdbc_request(value)
                # all[key] = value