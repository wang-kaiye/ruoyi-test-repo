from selenium.webdriver.common.by import By

from pages.base_page import BasePage


class UserPage(BasePage):
    SEARCH_INPUT = (By.XPATH, "//input[@placeholder='请输入用户名称']")
    SEARCH_BTN = (By.XPATH, "//button[.//span[.='搜索']]")
    ADD_BTN = (By.XPATH, "//button[.//span[.='新增']]")

    DIALOG = "//div[contains(@class,'el-dialog')]"
    NICKNAME = (By.XPATH, f"{DIALOG}//input[@placeholder='请输入用户昵称']")
    USERNAME = (By.XPATH, f"{DIALOG}//input[@placeholder='请输入用户名称']")
    PASSWORD = (By.XPATH, f"{DIALOG}//input[@placeholder='请输入用户密码']")
    PHONE = (By.XPATH, f"{DIALOG}//input[@placeholder='请输入手机号码']")
    SAVE_BTN = (By.XPATH, f"{DIALOG}//button[.//span[contains(.,'确 定')]]")

    CONFIRM_BTN = (By.XPATH, "//div[contains(@class,'el-message-box')]//button[.//span[contains(.,'确定')]]")
    PROMPT_INPUT = (By.XPATH, "//div[contains(@class,'el-message-box')]//input")

    def open_page(self):
        self.open("/system/user")
        self.find(self.SEARCH_INPUT)
        return self

    def search(self, name):
        self.input(self.SEARCH_INPUT, name)
        self.click(self.SEARCH_BTN)
        return self

    def row(self, name):
        return By.XPATH, f"//tr[contains(.,'{name}')]"

    def row_button(self, name, index):
        return By.XPATH, f"//tr[contains(.,'{name}')]//button[{index}]"

    def has_user(self, name):
        return self.exists(self.row(name), timeout=5)

    def empty_text(self):
        return self.text((By.XPATH, "//*[contains(.,'暂无数据')]"))

    def add_user(self, username, nickname, password, phone):
        self.click(self.ADD_BTN)
        self.input(self.NICKNAME, nickname)
        self.input(self.USERNAME, username)
        self.input(self.PASSWORD, password)
        self.input(self.PHONE, phone)
        self.click(self.SAVE_BTN)
        self.wait_text("新增成功")
        return self

    def edit_nickname(self, username, nickname):
        self.search(username)
        self.click(self.row_button(username, 1))
        self.input(self.NICKNAME, nickname)
        self.click(self.SAVE_BTN)
        self.wait_text("修改成功")
        return self

    def toggle_status(self, username):
        self.search(username)
        self.click((By.XPATH, f"//tr[contains(.,'{username}')]//div[contains(@class,'el-switch')]"))
        self.click(self.CONFIRM_BTN)
        self.wait_text("成功")
        return self

    def reset_password(self, username, password):
        self.search(username)
        self.click(self.row_button(username, 3))
        self.input(self.PROMPT_INPUT, password)
        self.click(self.CONFIRM_BTN)
        self.wait_text("修改成功")
        return self

    def open_auth_role(self, username):
        self.search(username)
        self.click(self.row_button(username, 4))
        self.wait_text("分配角色")
        return self

    def delete_user(self, username):
        self.search(username)
        self.click(self.row_button(username, 2))
        self.click(self.CONFIRM_BTN)
        self.wait_text("删除成功")
        return self
