# VM 轻量性能复测

本文件记录在 Jenkins VM 上对已部署若依后端执行的一次 JMeter 冒烟式性能复测，用于验证部署链路和压测脚本在 Linux 环境可执行。

## 环境

- CentOS 7 VM，4 vCPU，约 3.7GB 内存 + 4GB swap
- 若依后端 8081、MySQL 3307、Redis 6380
- 同机还运行 Jenkins、WMS 容器
- Apache JMeter 5.6.3，CLI 非 GUI 模式
- JDK17：`/opt/jdk17`

## 场景

| 项 | 值 |
|---|---|
| 接口 | `GET /system/user/list?pageNum=1&pageSize=10` |
| 线程数 | 50 |
| Ramp-Up | 10s |
| 持续时间 | 60s |
| 授权 | 登录后取得 token，JMX 中使用占位符，运行前替换 |

JMX：`docs/性能测试/jmx/user-list-vm.jmx`  
原始统计：`docs/性能测试/vm-statistics.json`

## 结果

| 指标 | 结果 |
|---|---:|
| 样本数 | 31,410 |
| TPS | 523.74 |
| 平均响应 | 87.64 ms |
| 中位数 | 65 ms |
| 最小响应 | 7 ms |
| 最大响应 | 889 ms |
| P90 | 114.9 ms |
| P95 | 135 ms |
| P99 | 184 ms |
| 错误率 | 0.00% |

## 执行命令

```bash
cd /opt/apache-jmeter-5.6.3/bin
JAVA_HOME=/opt/jdk17 bash ./jmeter \
  -n -t /opt/user-list-vm.jmx \
  -l /opt/result-vm.jtl \
  -e -o /opt/report-vm
```

## 说明

- VM 与本机环境不同，且同机运行 Jenkins、WMS、MySQL、Redis，结果只用于验证“部署后能压、脚本能跑”；
- 本机固定并发、高并发、高频率、阶梯加压结果见 [性能测试总结](性能测试总结.md)；
- 本结果不能用来对比或宣称生产容量。
