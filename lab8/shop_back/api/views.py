from django.shortcuts import render
from django.http import JsonResponse
from .models import Product,Category

def product_list(request):
    products=Product.objects.all()
    data=[{"id": p.id,"name":p.name} for p in products]
    return JsonResponse(data, safe=False)
def product_detail(request,id):
    p=Product.object.get(id=id)
    return JsonResponse({"id":p.id,"name":p.name})
def categories_list(request):
    categories=Category.object.all()
    data=[{"id":c.id,"name":c.name} for c in categories]
    return JsonResponse(data,safe=False)
def category_detail(request,id):
    c=Category.object.get(id=id)
    return JsonResponse({"id":c.id,"name":c.name})
def category_products(request,id):
    products=Product.objects.filter(category_id=id)
    data=[{"id":p.id,"name":p.name} for p in products]
    return JsonResponse(data,safe=False)
