import os
import pytest

from config.config import MULTI_PROCESS

# --alluredir ./report/json_report 指定一个目录，并生成中间结果
# --clean-alluredir 每次运行会清空中间结果

# os.system(命令) 相当于在cmd中执行命令
# allure generate 中间结果目录 -o 目标html报告目录 --clean
if __name__ == "__main__":
    # 4进程
    # pytest.main(["-vs" , "./testcases/test_runner.py", "--alluredir", "./report/json_report", "--clean-alluredir", "-n", "4"])
    # 自动进程
    # pytest.main(["-vs" , "./testcases/test_runner.py", "--alluredir", "./report/json_report", "--clean-alluredir", "-n", "auto"])
    if MULTI_PROCESS:
        # 自动匹配进程数
        pytest.main(["-vs" , "./testcases/test_runner.py", "--alluredir", "./report/json_report", "--clean-alluredir", "-n", "auto"])
    else:
        pytest.main(["-vs", "./testcases/test_runner.py", "--alluredir", "./report/json_report", "--clean-alluredir"])
        os.system("allure generate ./report/json_report -o ./report/html_report --clean")

