import logging
import pytest
from jinja2 import Template
from selenium import webdriver
from selenium.webdriver.chrome.service import Service

from core import assert_keywords
from core.assert_keywords import AssertKeywords
from core.keywords import Keywords
from core.businesskeywords import BusinessKeywords
from utils.allure_utils import allure_init
from utils.excel_utils import read_excel


class TestRunner:

    # 读取测试用例文件中的全部数据，用属性保存
    data = read_excel()

    # 提取后的数据需要初始化一个全局的属性来保存，可以使用{}字典
    all = {}

    # @pytest.mark.flaky(reruns=3, reruns_delay=3)
    @pytest.mark.parametrize("case", data)
    def test_case(self, case, driver_handler):

        # 在类中引用全局变量（建立测试函数内外all变量的对应关系）
        all = self.all

        # 根据all的值，渲染

        # 初始化allure报告
        allure_init(case=case)

        # 测试用例的描述信息日志
        logging.info(f'用例ID: {case["id"]} 模块: {case["feature"]} 场景: {case["story"]} 标题: {case["title"]}')

        # 创建浏览器
        # driver = webdriver.Chrome(service=Service("E:\\develop\\web-auto-frame-demo-test\\driver\\chromedriver.exe"))

        # 创建关键字对象
        keywords = Keywords(driver_handler)
        assert_keywords = AssertKeywords(driver_handler)
        wms_keywords = BusinessKeywords(driver_handler)

        # 执行步骤
        for step in case["steps"]:

            step = eval(Template(str(step)).render(all))

            # 循环遍历查找关键字, 如果没找到则抛出异常
            # for...else...语法: 如果没有遇到break, 则执行else中的代码, 如果遇到break则跳过else
            for i in [keywords, assert_keywords, wms_keywords]:
                # 使用hasattr判断关键字是否存在
                if hasattr(i, step["keyword"]):
                    func_name = i.__getattribute__(step["keyword"])
                    # func_name(step)
                    if func_name.__name__=="get_attribute": # 特殊业务处理, 如果是get_attribute关键字, 则额外保存到all变量中
                        key, value = func_name(step)
                        all[key] = value
                        logging.info(f"保存数据成功, 此时的all变量为: {all}")
                    else:
                        func_name(step)

                    break
            else:
                logging.error(f'没有找到关键字: {step["keyword"]}')
                raise AttributeError(f'没有找到关键字: {step["keyword"]}')

            # # 记录步骤的描述信息日志
            # logging.info(f'步骤：{step}')
            # func_name = keywords.__getattribute__(step["keyword"])
            # # func_name(step["by"], step["value"], step["data"])
            # func_name(step)