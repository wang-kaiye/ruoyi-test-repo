import logging

import allure
import jsonpath

from utils.parser import parse_cell
from utils.send_request import send_jdbc_request


def json_extractor(case, all_vars, res):
    if case["jsonExData"]:
        with allure.step("4.JSON提取"):
            for key, value in parse_cell(case["jsonExData"]).items():
                value = jsonpath.jsonpath(res.json(), value)[0]
                all_vars[key] = value
            logging.info(f"4.JSON提取，根据 {case['jsonExData']} 提取数据，此时全局变量为: {all_vars}")


def jdbc_extractor(case, all_vars):
    with allure.step("4.JDBC提取"):
        if case["sqlExData"]:
            for key, value in parse_cell(case["sqlExData"]).items():
                value = send_jdbc_request(value)
                all_vars[key] = value
            logging.info(f"4.JDBC提取，根据 {case['sqlExData']} 提取数据，此时全局变量为: {all_vars}")
