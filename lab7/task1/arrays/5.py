N = int(input())
A = list(map(int, input().split()))
found = False
for i in range(1, N):
    if (A[i] > 0 and A[i - 1] > 0) or (A[i] < 0 and A[i - 1] < 0):
        found = True
        break
if found:
    print("YES")
else:
    print("NO")