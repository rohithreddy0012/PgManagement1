from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Tenant
from .serializers import TenantSerializer
from django.db.models import Count

@api_view(['GET'])
def setup_status(request):
    admin_exists = User.objects.filter(is_superuser=True).exists()
    return Response({'admin_exists': admin_exists})

@api_view(['POST'])
def create_admin(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email','')
    if User.objects.filter(is_superuser=True).exists():
        return Response({'ok': False, 'error': 'Admin already exists'}, status=400)
    if not username or not password:
        return Response({'ok': False, 'error': 'username and password required'}, status=400)
    user = User.objects.create_superuser(username=username, email=email, password=password)
    return Response({'ok': True, 'username': user.username})

@api_view(['GET'])
def list_tenants(request):
    tenants = Tenant.objects.all()
    return Response(TenantSerializer(tenants, many=True).data)

@api_view(['GET'])
def roommates_by_room(request, room_no):
    mates = Tenant.objects.filter(room=room_no)
    return Response(TenantSerializer(mates, many=True).data)
