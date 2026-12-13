import os
import shutil
import subprocess
import sys

import pytest

ROOT = os.path.dirname(os.path.abspath(__file__))
JSON_DIR = os.path.join(ROOT, "report", "json_report")
HTML_DIR = os.path.join(ROOT, "report", "html_report")


def find_allure():
    """优先用 PATH 里的 allure，找不到再试常见安装路径。"""
    cmd = shutil.which("allure")
    if cmd:
        return cmd

    candidates = [
        r"E:\develop\allure-2.29.0\bin\allure.bat",
        r"C:\Program Files\allure-2.29.0\bin\allure.bat",
    ]
    for path in candidates:
        if os.path.exists(path):
            return path
    return None


if __name__ == "__main__":
    code = pytest.main([
        "-vs",
        os.path.join(ROOT, "testcases", "test_runner.py"),
        "--alluredir", JSON_DIR,
        "--clean-alluredir",
    ])

    allure = find_allure()
    if not allure:
        print("未找到 allure 命令，JSON 结果已生成，但 HTML 报告未生成。")
        print("安装方式：下载 allure-commandline 并把 bin 目录加入 PATH。")
        sys.exit(code)

    print(f"生成 Allure HTML 报告：{HTML_DIR}")
    subprocess.run([allure, "generate", JSON_DIR, "-o", HTML_DIR, "--clean"], check=False)
    print(f"报告入口：{os.path.join(HTML_DIR, 'index.html')}")
    sys.exit(code)
