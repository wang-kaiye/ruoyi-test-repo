import os
import time

from selenium.common import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


class BasePage:
    """页面基类：封装显式等待、点击、输入、截图。"""

    def __init__(self, driver, base_url=None, timeout=10):
        self.driver = driver
        self.base_url = base_url or os.getenv("UI_BASE_URL", "http://127.0.0.1:80")
        self.timeout = timeout
        self.wait = WebDriverWait(driver, timeout)

    def open(self, path=""):
        self.driver.get(self.base_url + path)
        return self

    def find(self, locator, timeout=None):
        wait = WebDriverWait(self.driver, timeout or self.timeout)
        return wait.until(EC.visibility_of_element_located(locator))

    def click(self, locator):
        element = self.find(locator)
        try:
            element.click()
        except Exception:
            # 消息提示/遮罩挡住时，用 JS 点击兜底
            self.driver.execute_script("arguments[0].click();", element)
        return self

    def input(self, locator, value):
        element = self.find(locator)
        element.clear()
        element.send_keys(value)
        return self

    def text(self, locator):
        return self.find(locator).text

    def exists(self, locator, timeout=3):
        try:
            WebDriverWait(self.driver, timeout).until(EC.presence_of_element_located(locator))
            return True
        except TimeoutException:
            return False

    def wait_url_contains(self, part, timeout=None):
        WebDriverWait(self.driver, timeout or self.timeout).until(lambda d: part in d.current_url)
        return self

    def wait_url_not_contains(self, part, timeout=None):
        WebDriverWait(self.driver, timeout or self.timeout).until(lambda d: part not in d.current_url)
        return self

    def wait_text(self, text, timeout=None):
        locator = ("xpath", f"//*[contains(text(),'{text}')]")
        WebDriverWait(self.driver, timeout or self.timeout).until(EC.visibility_of_element_located(locator))
        return self

    def screenshot(self, name):
        os.makedirs("screenshot", exist_ok=True)
        path = os.path.join("screenshot", f"{name}_{time.strftime('%Y%m%d_%H%M%S')}.png")
        self.driver.save_screenshot(path)
        return path
