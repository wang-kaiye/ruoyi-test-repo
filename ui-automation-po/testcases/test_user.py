from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from pages.login_page import LoginPage
from pages.user_page import UserPage

USERNAME = "at_po_01"
NICKNAME = "PO测试01"
NEW_NICKNAME = "PO测试01改"


def login(driver):
    LoginPage(driver).login("admin", "admin123")


def test_user_search(driver):
    login(driver)
    page = UserPage(driver).open_page()

    page.search("admin")
    assert page.has_user("admin")

    page.search("zzz_no_such_user")
    assert "暂无数据" in page.empty_text()


def test_user_crud_flow(driver):
    login(driver)
    page = UserPage(driver).open_page()

    # 新增
    page.add_user(USERNAME, NICKNAME, "Test@12345", "13700006666")
    page.search(USERNAME)
    assert page.has_user(USERNAME)

    # 修改昵称
    page.edit_nickname(USERNAME, NEW_NICKNAME)
    page.search(USERNAME)
    assert NEW_NICKNAME in driver.find_element(*page.row(USERNAME)).text

    # 停用
    page.toggle_status(USERNAME)

    # 重置密码
    page.reset_password(USERNAME, "NewPass@123")

    # 分配角色弹窗
    page.open_auth_role(USERNAME)
    driver.find_element(By.TAG_NAME, "body").send_keys(Keys.ESCAPE)

    # 删除
    page.delete_user(USERNAME)
    assert not page.has_user(USERNAME)
