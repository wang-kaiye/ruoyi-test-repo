@echo off
setlocal EnableExtensions

title RuoYi Test Environment Launcher

set "ROOT=E:\develop\AI\deepseek_harness_talk\ruoyi-repo"
set "FRONTEND=%ROOT%\frontend"
set "BACKEND=%ROOT%\backend"
set "REDIS_DIR=D:\software\Redis-x64-3.2.100"
set "JAVA_HOME=D:\develop\JDK17"
set "MAVEN_HOME=D:\develop\apache-maven-3.9.4-bin\apache-maven-3.9.4"
set "NODE_HOME=D:\develop\node24"
set "JMETER_HOME=E:\develop\Jmeter\apache-jmeter-5.6.3"

set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%NODE_HOME%;%PATH%"

echo ============================================================
echo  RuoYi Test Environment
echo  Order: Redis -^> MySQL -^> Backend -^> Frontend -^> JMeter
echo ============================================================
echo.

echo [1/5] Redis...
call :is_port_listening 6379
if not errorlevel 1 (
    echo        Redis is already listening on 6379. Skipping.
) else (
    if not exist "%REDIS_DIR%\redis-server.exe" (
        echo [ERROR] Redis not found: %REDIS_DIR%\redis-server.exe
        goto :fail
    )
    echo        Starting Redis...
    start "Redis" /D "%REDIS_DIR%" cmd /k "redis-server.exe redis.windows.conf"
    call :wait_port 6379 30
    if errorlevel 1 (
        echo [ERROR] Redis did not listen on 6379.
        goto :fail
    )
    echo        Redis started.
)
echo.

echo [2/5] MySQL...
call :is_port_listening 3306
if not errorlevel 1 (
    echo        MySQL is already listening on 3306. Skipping.
) else (
    echo        MySQL is not listening. Trying to start MySQL80...
    net start MySQL80 >nul 2>nul
    call :wait_port 3306 20
    if errorlevel 1 (
        echo [ERROR] MySQL is not running. Start MySQL80 as administrator and try again.
        goto :fail
    )
    echo        MySQL started.
)
echo.

echo [3/5] Backend...
call :is_port_listening 8080
if not errorlevel 1 (
    echo        Backend is already listening on 8080. Skipping.
) else (
    if not exist "%BACKEND%\ruoyi-admin\target\ruoyi-admin.jar" (
        echo        Back end jar not found. Building with Maven...
        pushd "%BACKEND%"
        call "%MAVEN_HOME%\bin\mvn.cmd" -B -DskipTests package
        if errorlevel 1 (
            popd
            echo [ERROR] Maven build failed.
            goto :fail
        )
        popd
    )
    if not exist "%BACKEND%\ruoyi-admin\target\ruoyi-admin.jar" (
        echo [ERROR] ruoyi-admin.jar not found after build.
        goto :fail
    )
    echo        Starting backend...
    start "RuoYi Backend" /D "%BACKEND%" cmd /k "java -jar ruoyi-admin\target\ruoyi-admin.jar"
    call :wait_port 8080 120
    if errorlevel 1 (
        echo [ERROR] Backend did not listen on 8080. Check the backend window.
        goto :fail
    )
    echo        Backend started.
)
echo.

echo [4/5] Frontend...
call :is_port_listening 80
if not errorlevel 1 (
    echo        Frontend is already listening on 80. Skipping.
) else (
    if not exist "%FRONTEND%\node_modules" (
        echo        node_modules not found. Running npm install...
        pushd "%FRONTEND%"
        call npm install
        if errorlevel 1 (
            popd
            echo [ERROR] npm install failed.
            goto :fail
        )
        popd
    )
    echo        Starting frontend...
    start "RuoYi Frontend" /D "%FRONTEND%" cmd /k "npm run dev -- --port 80 --strictPort"
    call :wait_port 80 60
    if errorlevel 1 (
        echo [ERROR] Frontend did not listen on 80. Check the frontend window.
        goto :fail
    )
    echo        Frontend started.
)
echo.

echo [5/5] JMeter...
if not exist "%JMETER_HOME%\bin\jmeter.bat" (
    echo [ERROR] JMeter not found: %JMETER_HOME%\bin\jmeter.bat
    goto :fail
)
start "JMeter" /D "%JMETER_HOME%\bin" cmd /k "jmeter.bat"
echo        JMeter window opened.
echo.

echo ============================================================
echo  All services started.
echo.
echo  Frontend: http://127.0.0.1:80
echo  Backend : http://127.0.0.1:8080
echo  ZenTao  : http://127.0.0.1:81
echo  Redis   : 127.0.0.1:6379
echo  MySQL   : 127.0.0.1:3306
echo ============================================================
echo.
echo  Each service runs in its own window. Close a window to stop it.
echo.
pause
exit /b 0

:fail
echo.
echo Startup failed. Check the messages above.
echo.
pause
exit /b 1

:is_port_listening
powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort %~1 -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
exit /b %errorlevel%

:wait_port
powershell -NoProfile -Command "$end=(Get-Date).AddSeconds(%~2); do { $ok=$false; try { $c=New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1',%~1); $ok=$true; $c.Close() } catch {}; if ($ok) { exit 0 }; Start-Sleep -Milliseconds 500 } while ((Get-Date) -lt $end); exit 1"
exit /b %errorlevel%
