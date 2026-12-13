import logging

from selenium.common import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.wait import WebDriverWait

from config.config import BASE_URL
from core.keywords import Keywords
from utils.keywords_utils import kw_step


class BusinessKeywords(Keywords):

    def locate(self, by, value):
        wait = WebDriverWait(self.driver, 10)
        locate = by, value
        try:
            return wait.until(EC.presence_of_element_located(locate))
        except TimeoutException:
            logging.error(f"定位元素失败, 元素定位信息为: {locate}")

    @kw_step
    def login(self, step):
        """若依登录：账号 + 密码，验证码已关闭。"""
        self.driver.get(BASE_URL + "/login")

        login_data = eval(step["data"])
        account = self.locate("xpath", "//input[@placeholder='账号']")
        account.clear()
        account.send_keys(login_data["username"])
        password = self.locate("xpath", "//input[@placeholder='密码']")
        password.clear()
        password.send_keys(login_data["password"])
        self.locate("xpath", "//button[.//span[contains(.,'登')]]").click()
        # 等登录跳转完成，避免后面的用例在登录页上操作
        WebDriverWait(self.driver, 10).until(lambda d: "/login" not in d.current_url)

    @kw_step
    def get_attribute(self, step):
        key, attribute_name = next(iter(eval(step["data"]).items()))
        attribute_value = self.find(step).get_attribute(attribute_name)
        return key, attribute_value

