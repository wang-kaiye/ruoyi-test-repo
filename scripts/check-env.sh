#!/usr/bin/env bash
# 检查本地测试环境：命令、端口、后端健康状态
set -uo pipefail

PASS=0
FAIL=0

ok()   { echo "[PASS] $*"; PASS=$((PASS + 1)); }
bad()  { echo "[FAIL] $*"; FAIL=$((FAIL + 1)); }

check_cmd() {
  local name="$1"
  if command -v "$name" >/dev/null 2>&1; then
    ok "$name -> $(command -v "$name")"
  else
    bad "$name 未安装或不在 PATH"
  fi
}

check_port() {
  local port="$1"
  if command -v ss >/dev/null 2>&1; then
    ss -ltn 2>/dev/null | grep -q ":$port " && ok "端口 $port 监听中" || bad "端口 $port 未监听"
  elif command -v netstat >/dev/null 2>&1; then
    netstat -ano 2>/dev/null | grep -qE "[:.]$port[[:space:]]" && ok "端口 $port 监听中" || bad "端口 $port 未监听"
  else
    bad "没有 ss/netstat，无法检查端口 $port"
  fi
}

check_http() {
  local url="$1"
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "$url" 2>/dev/null || echo "000")
  if [ "$code" != "000" ]; then
    ok "$url 可访问，HTTP $code"
  else
    bad "$url 不可访问"
  fi
}

echo "===== 基础命令 ====="
for cmd in git python java mysql curl; do
  check_cmd "$cmd"
done

echo
echo "===== 服务端口 ====="
check_port 8080
check_port 3306
check_port 6379
check_port 80

echo
echo "===== 后端健康检查 ====="
check_http "http://127.0.0.1:8080/getInfo"

echo
echo "结果：PASS=$PASS FAIL=$FAIL"
[ "$FAIL" -eq 0 ]
