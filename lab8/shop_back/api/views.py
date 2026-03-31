from django.shortcuts import render
from django.http import JsonResponse
from .models import Product,Category
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import CategorySerializer, ProductSerializer
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    # /api/categories/<id>/products/
    @action(detail=True, methods=['get'])
    def products(self, request, pk=None):
        category = self.get_object()
        products = Product.objects.filter(category=category)
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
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
