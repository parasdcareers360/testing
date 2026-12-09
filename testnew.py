# data types

# dynamic data type handling

# a: list = 10

# # print(type(a))

# a = 10

# print(type(a))

# a :str = "hello world"
# a : int = 10
# a : float = 10.232
# a : list = [1,2,3]
# a : dict = {"key": "value"}
# a : bool = True

# # --------------------------------

# # dict

# data :dict = {}

# # 
# data['key'] = 'value'

# data['key2'] = 'value2'

# print(data.keys())

# print(data.values())

# print(data)


# # loops

# for i in range(10):
#     print(i)


# for i in range(1,10,2):
#     print(i)


# i = 10

# while i>1:
#     print(i)
#     i-=1


# if x>5: print(x) else for i 


# class Car:

#     def __init__(self, name, model):
#         self.name = name
#         self.model = model
#         self.engine_model = f'default engine {self.model}'

#     def horn(self):
#         return 'honking....'

#     def race(self):
#         return 'racing....'

#     def engine(self, engine_model=None):
#         return f'{self.name}_{engine_model if engine_model else self.engine_model}'

#     def __del__(self):
#         self.name = None
#         self.model = None
#         self.engine_model = None

    

        


# car1 = Car(name='Maruti Suzuki', model='2026')

# print(car1.horn())

# print(car1.race())

# print(car1.engine('2027'))



# a : list= [1,2,3,4]

# print(type(a))


# # mutable data type

# b : tuple = (1,2,3, [1,2], {"key":"value"})
# print(type(b))


# a[0] = 2
# print(a)


# b[4]['key'] = 2
# print(b)

# -------------------------------------

# a = set()

# a = {1,2,3,4,4,4,4,3,2,1,}

# # a.pop()

# a.remove(4)

# if 4 not in a: print("yes")

#---------------------------------

# 1 cput dual core - 2 core  
# python gil always use 1 core # GIL - global interpreter lock


# GIL - global interpreter lock
# Stack memory management - LIFO
# reference counting - python removes any garbase value which has 0 references

#  f , 2 , 3 , l
# [1: a(not used), 2: b(not used), 3: c, 4, 4, 5, 6, 6,  ]


# [1: (garbage value), 2: b(not used), 3: c, 4: a, 4, 5, 6, 6,  ]

# a = {1,2,3,4,4,4,4,3,2,1,}

# a = [1,2,3,4,4,4,4,3,2,1,]

# a.pop()

# print(a)


# ------------------------------------

# multi threading
import time
import threading

def calculate1000():
    result = 0
    for i in range(100):
        for j in range(100):
            result = i+j
    print(result)

def downloadfile():
    print("File is downloading...")
    time.sleep(10)
    print("File is downloaded...")

# calculate1000()

t1 = threading.Thread(target=calculate1000)

t2 = threading.Thread(target=downloadfile())

t1.start()
t2.start()

t2.join()

print("waiting till the calcualte sum")

t1.join()

print("Calcualte sum is finished.")


#