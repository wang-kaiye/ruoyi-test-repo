# Shell 练习脚本

这三个脚本是用户管理测试项目的辅助工具，也是 Linux/Shell 练习的起点。

## 使用

Git Bash / WSL / Linux 都可以：

```bash
# 环境检查
bash scripts/check-env.sh

# 跑接口自动化并生成 Allure
PYTHON_BIN=python bash scripts/run-api-tests.sh

# 统计 pytest 结果
bash scripts/summarize-result.sh
```

Windows 上如果没有把 Git Bash 加进 PATH，可以直接用：

```powershell
D:\develop\Git\bin\bash.exe scripts/check-env.sh
```

## 练习任务

1. 给 `check-env.sh` 增加 `--help` 和 `--port` 参数；
2. 给 `run-api-tests.sh` 增加 `--case` 参数，只跑指定用例；
3. 写一个 `start-backend.sh` / `stop-backend.sh`，用 PID 文件管理 Java 进程；
4. 写一个 `scan-log.sh`，统计 `ERROR` 次数并按小时聚合；
5. 用 `crontab -e` 让 `check-env.sh` 每 30 分钟跑一次（Linux/WSL）。

## 注意

- `check-env.sh` 里端口检查优先用 `ss`，没有就退化为 `netstat`，兼容 Git Bash；
- `run-api-tests.sh` 用 `PYTHON_BIN` 指定解释器，避免 Windows 上 `python` 指向不对；
- 不要把数据库密码、token 写进脚本，用环境变量传入。
