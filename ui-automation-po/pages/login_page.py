from selenium.webdriver.common.by import By

from pages.base_page import BasePage


class LoginPage(BasePage):
    USERNAME = (By.XPATH, "//input[@placeholder='账号']")
    PASSWORD = (By.XPATH, "//input[@placeholder='密码']")
    LOGIN_BTN = (By.XPATH, "//button[.//span[contains(.,'登')]]")

    def login(self, username="admin", password="admin123"):
        self.open("/login")
        self.input(self.USERNAME, username)
        self.input(self.PASSWORD, password)
        self.click(self.LOGIN_BTN)
        self.wait_url_not_contains("/login")
        return self

    def is_login_success(self):
        return "/login" not in self.driver.current_url
