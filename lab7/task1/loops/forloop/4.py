a=int(input())
b=int(input())
cnt=0
for digit in a:
    if digit==b:
        cnt+=1
print (cnt)