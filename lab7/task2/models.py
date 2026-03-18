class Animal:
    def __init__(self,name,age,color):
        self.name=name
        self.age=age
        self.color=color

    def spak(self):
        return "Animal's sound"
    def info(self):
        return f"Anima: {self.name}, Age: {self.age}, Color: {self.color}"

class Dog(Animal):
    def __init__(self,name,age,color,breed):
        super().__init__(name,age,color)
        self.breed=breed
    def speak(self):
        return "Woof"
    def fetch(self):
        return f"{self.name} is fetching the ball"
    def __str__(self):
        return f"Dog{self.name}, Age:{self.age}, Color: {self.color}, Breed: {self.breed}"

class Cat(Animal):
    def __init__(self,name,age,color,lives):
        super().__init__(name,age,color)
        self.lives=lives
    def speak(self):
        return "Meow"
    def scratch(self):
        return f"{self.name} is scratching"
    def __str__(self):
        return f"Cat: {self.name}, Age:{self.age}, Color: {self.color}, Lives {self.lives}"