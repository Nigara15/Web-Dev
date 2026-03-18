from models import Animal,Dog,Cat
dog=Dog("Rex",5,"brown","Labrador")
cat=Cat("Mimi", 3,"write",9)
animal=Animal("Genetic",2,"gray")

animals=[dog,cat,animal]
for a in animals:
    print(a)
    print(a.speak())
    print(a.info())
    print()