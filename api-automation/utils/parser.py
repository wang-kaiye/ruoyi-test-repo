"""安全解析 Excel 单元格里的结构化数据。"""

from __future__ import annotations

import ast
import json


def parse_cell(value):
    """把 Excel 单元格解析成 dict/list，解析不了就原样返回。

    支持两种写法：
    - JSON：{"username": "admin"}
    - Python 字面量：{'username': 'admin'}
    """
    if value is None:
        return None

    if isinstance(value, (dict, list, int, float, bool)):
        return value

    text = str(value).strip()
    if not text:
        return None

    try:
        return json.loads(text)
    except (ValueError, TypeError):
        pass

    try:
        return ast.literal_eval(text)
    except (ValueError, SyntaxError):
        return value


def parse_case_dict(value):
    """解析 test_runner 里的整行 case（Excel 读出来是 dict，渲染后是字符串）。"""
    if isinstance(value, dict):
        return value

    text = str(value).strip()
    try:
        return ast.literal_eval(text)
    except (ValueError, SyntaxError):
        try:
            return json.loads(text)
        except (ValueError, TypeError):
            raise ValueError(f"用例数据无法解析: {text[:120]}")
