from functools import wraps

import allure
import logging


# 定义一个装饰器
def kw_step(func):
    '''装饰器,用于记录allure步骤和日志信息'''
    @wraps(func) # 使用functools.wraps保留原函数名
    def wrapper(self, step):
        # 记录allure步骤
        with allure.step(f'第{step["step_num"]}步: {step["step_name"]}'):
            # 输出日志信息
            logging.info(f"第{step['step_num']}步: {step['step_name']} - 数据({step['data']}) - 元素({step['by']}, {step['value']}) - 索引({step['index']})")
            # 调用原函数
            return func(self, step)
    # 返回包装函数
    return wrapper