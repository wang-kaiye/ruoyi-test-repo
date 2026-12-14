# 菜单管理模块

> 状态：待测试。重点是目录/菜单/按钮三级结构和权限标识。

## 测试范围

### 功能

- 菜单树展示；
- 新增目录、菜单、按钮；
- 修改菜单：名称、上级菜单、路由、权限标识、排序、显示状态；
- 删除菜单：无子菜单、有子菜单；
- 上级菜单不能选择自己或子菜单；
- 菜单类型切换后表单字段联动；
- 权限标识与接口权限是否一致；
- 菜单停用/隐藏后，侧边栏和按钮是否生效。

### 接口

- `GET /system/menu/list`
- `GET /system/menu/{menuId}`
- `POST /system/menu`
- `PUT /system/menu`
- `DELETE /system/menu/{menuId}`
- `GET /system/menu/treeselect`
- `GET /system/menu/roleMenuTreeselect/{roleId}`

### UI

- 进入菜单管理；
- 新增目录/菜单/按钮；
- 修改菜单；
- 删除菜单；
- 角色分配菜单后，用对应账号登录验证侧边栏。
