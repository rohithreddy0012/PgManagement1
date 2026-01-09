from django.db import models
from django.contrib.auth.models import User

class Room(models.Model):
    number = models.CharField(max_length=20)
    floor = models.IntegerField(default=1)
    capacity = models.IntegerField(default=1)
    rent = models.DecimalField(max_digits=8, decimal_places=2, default=0)

    def __str__(self):
        return f"Room {self.number} (Floor {self.floor})"

class Tenant(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=50, blank=True)
    room = models.CharField(max_length=20)
    floor = models.IntegerField(default=1)
    rent = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    rent_status = models.CharField(max_length=20, choices=(('Paid','Paid'),('Pending','Pending')), default='Pending')

    def __str__(self):
        return self.name
