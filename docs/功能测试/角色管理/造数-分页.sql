-- 角色列表翻页用例造数：11 条，保证至少 2 页
USE `ry-vue`;

DELETE FROM sys_role WHERE role_key LIKE 'at_role:page%';

INSERT INTO sys_role
(role_name, role_key, role_sort, data_scope, menu_check_strictly, dept_check_strictly, status, del_flag, create_by, create_time, remark)
VALUES
('分页测试角色01', 'at_role:page01', 1, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色02', 'at_role:page02', 2, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色03', 'at_role:page03', 3, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色04', 'at_role:page04', 4, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色05', 'at_role:page05', 5, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色06', 'at_role:page06', 6, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色07', 'at_role:page07', 7, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色08', 'at_role:page08', 8, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色09', 'at_role:page09', 9, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色10', 'at_role:page10', 10, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据'),
('分页测试角色11', 'at_role:page11', 11, '1', 1, 1, '0', '0', 'admin', NOW(), '分页用例数据');

SELECT COUNT(*) AS page_roles FROM sys_role WHERE role_key LIKE 'at_role:page%';
