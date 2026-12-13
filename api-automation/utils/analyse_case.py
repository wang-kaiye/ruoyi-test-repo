import logging

import allure

from config.config import BASE_URL
from utils.parser import parse_cell


@allure.step("1.解析请求数据")
def analyse_case(case):
    method = case["method"]
    url = BASE_URL + case["path"]
    headers = parse_cell(case["headers"])
    params = parse_cell(case["params"])
    data = parse_cell(case["data"])
    json_body = parse_cell(case["json"])
    files = parse_cell(case["files"])

    result_data = {
        "method": method,
        "url": url,
        "headers": headers,
        "params": params,
        "data": data,
        "json": json_body,
        "files": files,
    }
    logging.info(f"1.解析请求数据，请求数据为: {result_data}")
    allure.attach(f"{result_data}", name="解析数据结果")
    return result_data
