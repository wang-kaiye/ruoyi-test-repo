import logging
import os

from selenium import webdriver
from selenium.webdriver.edge.service import Service as EdgeService
from selenium.webdriver.ie.service import Service

from config.config import *


def get_driver():
    if BROWSER_TYPE == "chrome":
        return get_chrome_driver()
    if BROWSER_TYPE == "edge":
        return get_edge_driver()
    raise ValueError(f"不支持的浏览器类型: {BROWSER_TYPE}")


def _service_or_none(path):
    if DRIVER_TYPE == "local" and os.path.exists(path):
        return Service(path)
    return None


def get_chrome_driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--start-maximized")
    if HEADLESS:
        options.add_argument("--headless=new")
        options.add_argument("--window-size=1920,1080")

    service = _service_or_none(CHROME_DRIVER_PATH)
    driver = webdriver.Chrome(service=service, options=options) if service else webdriver.Chrome(options=options)
    logging.info("启动 Chrome 浏览器成功")
    return driver


def get_edge_driver():
    options = webdriver.EdgeOptions()
    options.add_argument("--start-maximized")
    if HEADLESS:
        options.add_argument("--headless=new")
        options.add_argument("--window-size=1920,1080")

    service = _service_or_none(EDGE_DRIVER_PATH)
    service = EdgeService(service.path) if service and service.path else None
    driver = webdriver.Edge(service=service, options=options) if service else webdriver.Edge(options=options)
    logging.info("启动 Edge 浏览器成功")
    return driver
