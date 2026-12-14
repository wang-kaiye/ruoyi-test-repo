#!/usr/bin/env bash
# 统计 pytest 执行结果和日志里的错误
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RESULT="${1:-$ROOT/docs/接口测试/api-automatic-frame-demo/report/pytest-result.txt}"
LOG="${2:-$ROOT/docs/接口测试/api-automatic-frame-demo/report/pytest.log}"

if [ ! -f "$RESULT" ]; then
  echo "结果文件不存在：$RESULT"
  echo "用法：$0 [pytest-result.txt] [log]"
  exit 1
fi

echo "===== pytest 结果 ====="
grep -E "PASSED|FAILED|ERROR|passed|failed|error" "$RESULT" | tail -n 20 || true

echo
echo "===== 统计 ====="
PASSED=$(grep -c "PASSED" "$RESULT" || true)
FAILED=$(grep -c "FAILED" "$RESULT" || true)
ERRORS=$(grep -c "ERROR" "$RESULT" || true)
echo "PASSED 行数: $PASSED"
echo "FAILED 行数: $FAILED"
echo "ERROR  行数: $ERRORS"

if [ -f "$LOG" ]; then
  echo
  echo "===== 日志错误 TOP 10 ====="
  grep -E "ERROR|Exception" "$LOG" 2>/dev/null | awk '{print $NF}' | sort | uniq -c | sort -nr | head -n 10 || true
fi
