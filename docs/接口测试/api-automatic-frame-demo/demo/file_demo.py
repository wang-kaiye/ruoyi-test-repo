import jsonpath
import requests

login_data = {
    "method": "post",
    "url": "http://192.168.10.131:8888/api/private/v1/login",
    "params": None,
    "data": {"username": "admin", "password": "123456"},
    "json": None,
    "files": None,
    "headers": None
}

upload_data = {
    "method": "post",
    "url": "http://192.168.10.131:8888/api/private/v1/upload",
    "files": None,
    "headers": None
}

res1 = requests.request(**login_data)
print("登录信息：", res1.json())

token = jsonpath.jsonpath(res1.json(), "$..token")[0]
print("已获取的token：", token)

upload_data["headers"] = {"Authorization": token}
# files 对应的值类似于 {参数名: 元组}
    # 参数名：file
    # 参数值元组(参数1，参数2，参数3)
        # 第一个参数，上传服务器时用的文件名，如果没传，则默认用open()中打开的文件的文件名
        # 第二个参数，用open()打开的文件对象
        # 第三个对象，文件类型
upload_data["files"] = {"file": ("1.jpg", open("../file/1.jpg", "rb"), "jpg")}

res2 = requests.request(**upload_data)
print("上传图片信息：", res2.json())