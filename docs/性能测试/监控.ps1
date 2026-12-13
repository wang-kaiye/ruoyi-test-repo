# 压测期间采集 MySQL 连接数和 Java CPU
# 用法：
#   .\监控.ps1 -Duration 300 -Output .\monitor-100.csv
param(
    [int]$Duration = 300,
    [string]$Output = ".\monitor.csv",
    [int]$Interval = 2
)

$mysql = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
"time,threads_connected,threads_running,java_cpu_percent" | Set-Content -Encoding utf8 $Output

$end = (Get-Date).AddSeconds($Duration)
while ((Get-Date) -lt $end) {
    $tc = (& $mysql -uroot -p123456 -N -e "show status like 'Threads_connected';" 2>$null | Select-Object -Last 1)
    $tr = (& $mysql -uroot -p123456 -N -e "show status like 'Threads_running';" 2>$null | Select-Object -Last 1)

    $procs = Get-Process java -ErrorAction SilentlyContinue
    $cpu1 = ($procs | Measure-Object CPU -Sum).Sum
    Start-Sleep -Milliseconds 1000
    $procs2 = Get-Process java -ErrorAction SilentlyContinue
    $cpu2 = ($procs2 | Measure-Object CPU -Sum).Sum
    $cpuPct = [math]::Round((($cpu2 - $cpu1) / [Environment]::ProcessorCount) * 100, 1)

    $time = Get-Date -Format "HH:mm:ss"
    "$time,$tc,$tr,$cpuPct" | Add-Content -Encoding utf8 $Output
    Start-Sleep -Seconds $Interval
}

Write-Host "监控结束，结果：$Output"
