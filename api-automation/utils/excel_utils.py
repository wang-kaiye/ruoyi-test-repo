import openpyxl

from config.config import EXCEL_FILE, SHEET_NAME


def read_excel(file_path=EXCEL_FILE, sheet_name=SHEET_NAME):
    # 打开Excel
    workbook = openpyxl.load_workbook(file_path)

    # 选择工作表
    worksheet = workbook[sheet_name]

    # 操作工作表
    # zip(key, value) 把读取到的数据组合，只需要分别取出key行和value行即可
    # print(zip([1, 2, 3, 4], ["a", "b", "c", "d"])) # <zip object at 0x0000019D6F8B6880>
    # print(dict(zip([1, 2, 3, 4], ["a", "b", "c", "d"]))) # {1: 'a', 2: 'b', 3: 'c', 4: 'd'}
    data = [] # 空列表，用于组装字典
    key = [cell.value for cell in worksheet[2]] # 列表生成式，获取工作表的第二行的值，组装成key的列表
    for row in worksheet.iter_rows(min_row=3, values_only=True): # iter_rows：openpyxl内置的逐行遍历方法
        dict_data = dict(zip(key, row)) # key是列表，row是元组，都是可迭代对象，用zip()组合，强制转换为字典
        if dict_data["is_true"]: # 通过is_true判断是否需要添加到执行用例
            data.append(dict_data)

    # 关闭Excel
    workbook.close()

    return data