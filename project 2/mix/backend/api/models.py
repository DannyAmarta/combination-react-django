from django.db import models
from django.contrib.auth.models import BaseUserManager, AbstractUser
from django.contrib.auth.hashers import make_password

class MyUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Users must have an email address")

        user = self.model(
            email=self.normalize_email(email),
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_staff', True)
        return self.create_user(email, password, **extra_fields)

class MyUser(AbstractUser):
    email = models.EmailField(max_length=255,unique=True)
    username = models.CharField(blank=True, null=True, max_length=100)
    date_of_birth = models.DateField(blank=True, null=True)

    objects = MyUserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []
    
    def save(self, *args, **kwargs):
        # If password is not already hashed, hash it
        if self.password and not self.password.startswith("pbkdf2_"):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)

class CalendarStatus(models.Model):
    status = models.CharField(max_length=100)
    def __str__(self):
        return self.status
    
class Calendars(models.Model):
    title = models.CharField(max_length=100, unique=True)
    start = models.DateField()
    end = models.DateField()
    status = models.CharField(max_length=100, default="")
    description = models.CharField(max_length=1000, default="")
    def __str__(self):
        return self.title

class Themes(models.Model): 
    name = models.CharField(max_length=200)
    mode = models.CharField(max_length=200)
    primary_color = models.CharField(max_length=200)
    secondary_color = models.CharField(max_length=200)
    created = models.DateTimeField(auto_now_add=True)
    modified = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
    
class ActiveTheme(models.Model):
    theme = models.ForeignKey(Themes, on_delete=models.CASCADE)
    created = models.DateTimeField(auto_now_add=True)
    modified = models.DateTimeField(auto_now=True)
