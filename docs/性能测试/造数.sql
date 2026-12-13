-- 若依用户管理压测造数：1 万条 perf_ 用户
-- 在 Navicat 的 ry-vue 库执行本文件
-- 密码统一为 admin123（复用 admin 的 BCrypt 哈希），只用于列表查询压测

USE `ry-vue`;

DROP PROCEDURE IF EXISTS gen_perf_users;

DELIMITER $$

CREATE PROCEDURE gen_perf_users(IN total INT)
BEGIN
    DECLARE i INT DEFAULT 1;

    WHILE i <= total DO
        INSERT INTO sys_user (
            user_name, nick_name, dept_id, password,
            phonenumber, email, status, del_flag,
            create_by, create_time
        ) VALUES (
            CONCAT('perf_', LPAD(i, 6, '0')),
            CONCAT('压测用户', i),
            103,
            '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2',
            CONCAT('139', LPAD(i, 8, '0')),
            CONCAT('perf', LPAD(i, 6, '0'), '@test.com'),
            '0', '0', 'admin', NOW()
        );
        SET i = i + 1;
    END WHILE;
END$$

DELIMITER ;

-- 先清理旧压测数据，避免唯一索引冲突
DELETE FROM sys_user_role
WHERE user_id IN (SELECT user_id FROM sys_user WHERE user_name LIKE 'perf\_%');

DELETE FROM sys_user_post
WHERE user_id IN (SELECT user_id FROM sys_user WHERE user_name LIKE 'perf\_%');

DELETE FROM sys_user WHERE user_name LIKE 'perf\_%';

-- 生成 10000 条
CALL gen_perf_users(10000);

SELECT COUNT(*) AS perf_users FROM sys_user WHERE user_name LIKE 'perf\_%';
