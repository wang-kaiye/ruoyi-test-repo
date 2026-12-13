a = 1 # 模板就是包含占位变量的数据
s1 = "今天吃了 {} 颗糖".format(a) # 模板渲染就是用实际的值来填充占位变量
s2 = f"今天吃了 {a} 颗糖"
print(s1)
print(s1)

from jinja2 import Template

data = {"name": "zhangsan", "age": 18} # 字典
t = Template("my name is {{name}}, my age is {{age}}") # 参数是str，创建模板
print(t.render(data)) # render 渲染

# 简写为一行
new_data = Template("my name is {{name}}, my age is {{age}}").render(data)
print(new_data)

# 实际应用 case是字典，需先强转str(case)
# case = Template(测试用例case).render(全局变量)
# case = Template(str(case)).render(全局变量)
# 由于渲染结果是字符串类型，还需通过eval()转为case所需的字典
# case = eval(case = Template(str(case)).render(全局变量))