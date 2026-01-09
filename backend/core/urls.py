from django.urls import path
from . import views

urlpatterns = [
    path('setup/status/', views.setup_status),
    path('setup/create-admin/', views.create_admin),
    path('tenants/', views.list_tenants),
    path('tenants/room/<str:room_no>/', views.roommates_by_room),
]
