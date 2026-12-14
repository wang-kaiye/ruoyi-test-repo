#!/usr/bin/env bash
# 运行接口自动化并生成 Allure HTML 报告
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROJECT="$ROOT/docs/接口测试/api-automatic-frame-demo"
PYTHON_BIN="${PYTHON_BIN:-python}"
ALLURE_BIN="${ALLURE_BIN:-allure}"

cd "$PROJECT"
mkdir -p report

echo "[INFO] 使用 Python: $PYTHON_BIN"
"$PYTHON_BIN" --version

set +e
"$PYTHON_BIN" -m pytest -vs \
  --alluredir=./report/json_report \
  --clean-alluredir 2>&1 | tee ./report/pytest-result.txt
PYTEST_CODE=${PIPESTATUS[0]}
set -e

if command -v "$ALLURE_BIN" >/dev/null 2>&1; then
  echo "[INFO] 生成 Allure 报告"
  "$ALLURE_BIN" generate ./report/json_report -o ./report/html_report --clean
  echo "[INFO] 报告：$PROJECT/report/html_report/index.html"
else
  echo "[WARN] 未找到 allure，跳过 HTML 报告；只保留 pytest-result.txt"
fi

exit "$PYTEST_CODE"
