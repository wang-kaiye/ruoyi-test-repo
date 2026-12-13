import openpyxl
from config.config import EXCEL_FILE


def read_excel():
    workbook = openpyxl.load_workbook(EXCEL_FILE)
    # worksheet = workbook["Sheet1"] # 新改动在15行
    data = []

    # V2:先把所有用例读取出来，再进行筛选，合格的用例才添加到data中
    all_cases = []
    # V2:定义当前用例数据，组织处理每一条用例数据的问题
    current_case = None

    # V3:同时读取多个Sheet页的用例
    for worksheet in workbook.worksheets:

        key = [cell.value for cell in worksheet[2]]
        for row in worksheet.iter_rows(min_row=3, values_only=True):
            dict_data = dict(zip(key, row))

            # V2:只要id不为None，代表这是一条用例
            if dict_data["id"] is not None:
                # 组织用例的过程
                current_case = {
                    "id": dict_data["id"],
                    "feature": dict_data["feature"],
                    "story": dict_data["story"],
                    "title": dict_data["title"],
                    "steps": [{
                        "step_num": dict_data["step_num"],
                        "step_name": dict_data["step_name"],
                        "keyword": dict_data["keyword"],
                        "by": dict_data["by"],
                        "value": dict_data["value"],
                        "data": dict_data["data"],
                        "index": dict_data["index"]
                    }],
                    "is_true": dict_data["is_true"]
                }
                # 临时存起来，存到all_cases中
                all_cases.append(current_case)
            # id为None，一般为步骤，确保有用例的情况下，把步骤添加进去
            elif current_case is not None:
                current_case["steps"].append({
                    "step_num": dict_data["step_num"],
                    "step_name": dict_data["step_name"],
                    "keyword": dict_data["keyword"],
                    "by": dict_data["by"],
                    "value": dict_data["value"],
                    "data": dict_data["data"],
                    "index": dict_data["index"]
                })

    # 过滤用例数据，只保留is_true为True的用例
    data = [case for case in all_cases if case["is_true"]]

    # print(f"all_cases: {all_cases}")
    # print(f"data: {data}")

        # V1-问题1：合并单元格的数据读取后发现存在None值
        # V1-问题2：用例条数不正确，需要把步骤合并

    # 关闭Excel
    workbook.close()

    return data