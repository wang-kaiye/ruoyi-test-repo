import logging

from selenium.common import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.wait import WebDriverWait

from core.keywords import Keywords
from utils.keywords_utils import kw_step


'''断言关键字'''
class AssertKeywords(Keywords):

    # 断言: URL断言, title断言, 元素text断言, 弹出框text断言, 元素存在断言...

    @kw_step
    def assert_url(self, step):
        """URL断言（最多等 5 秒，兼容登录后的异步跳转）"""
        expected_url = step["data"]
        try:
            WebDriverWait(self.driver, 5).until(lambda d: expected_url in d.current_url)
        except TimeoutException:
            pass

        actual_url = self.driver.current_url
        assert expected_url in actual_url, f"当前URL: {actual_url} 不包含 预期URL: {expected_url}"
        logging.info(f"当前URL: {actual_url} 包含 预期URL: {expected_url}")

        # try:
        #     assert expected_url in actual_url
        #     logging.info(f"当前URL: {actual_url} 包含 预期URL: {expected_url}")
        # except AssertionError:
        #     logging.info(f"当前URL: {actual_url} 不包含 预期URL: {expected_url}")


    @kw_step
    def assert_title(self, step):
        """title断言"""
        expected_title = step["data"]
        actual_title = self.driver.title

        assert expected_title in actual_title, f"当前标题: {actual_title} 不包含 预期标题: {expected_title}"
        logging.info(f"当前标题: {actual_title} 包含 预期标题: {expected_title}")


    @kw_step
    def assert_text(self, step):
        """text断言"""
        expected_text = step["data"]
        actual_text = self.find(step).text

        assert expected_text in actual_text, f"当前文本: {actual_text} 不包含 预期文本: {expected_text}"
        logging.info(f"当前文本: {actual_text} 包含 预期文本: {expected_text}")


    @kw_step
    def assert_alert_text(self, step):
        '''alert text断言'''
        expected_alert_text = step["data"]
        actual_alert_text = self.driver.switch_to.alert.text
        assert expected_alert_text in actual_alert_text, f"当前文本: {actual_alert_text} 不包含 预期文本: {expected_alert_text}"
        logging.info(f"当前文本: {actual_alert_text} 包含 预期文本: {expected_alert_text}")


    @kw_step
    def assert_element_exist(self, step):
        '''元素存在断言'''
        element = self.find(step)
        assert element, f"元素({step['by']}, {step['value']}) 不存在"
        logging.info(f"元素({step['by']}, {step['value']}) 存在")

    @kw_step
    def assert_element_not_exist(self, step):
        '''元素不存在断言'''
        try:
            WebDriverWait(self.driver, 3).until(
                EC.presence_of_element_located((step["by"], step["value"]))
            )
            exists = True
        except TimeoutException:
            exists = False
        assert not exists, f"元素({step['by']}, {step['value']}) 不应存在"
        logging.info(f"元素({step['by']}, {step['value']}) 不存在")