import pytest

from pages.login_page import LoginPage


def test_login_success(driver):
    page = LoginPage(driver)
    page.login("admin", "admin123")

    assert "/login" not in driver.current_url
    assert "/index" in driver.current_url
    assert page.exists(("xpath", "//span[.='首页']"))


def test_login_wrong_password(driver):
    page = LoginPage(driver)
    page.open("/login")
    page.input(page.USERNAME, "admin")
    page.input(page.PASSWORD, "wrong123")
    page.click(page.LOGIN_BTN)
    page.wait_text("用户不存在/密码错误")

    assert "/login" in driver.current_url
