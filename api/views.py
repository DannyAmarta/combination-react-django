from django.shortcuts import render
from django.contrib.auth import get_user_model, authenticate
from .serializers import *
from rest_framework.response import Response
from rest_framework import viewsets, permissions 
from rest_framework.permissions import IsAuthenticated
from knox.models import AuthToken

User = get_user_model()
# Create your views here.
class RegisterViewset(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    def create(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else: 
            return Response(serializer.errors,status=400)
        
class LoginViewset(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny] 
    queryset = User.objects.all()   
    serializer_class = LoginSerializer
    def create(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
            
            user = authenticate(email=email, password=password)
            if user:
                _, token = AuthToken.objects.create(user)
                return Response(
                    {
                        "user": self.serializer_class(user).data,
                        "token": token
                    }
                )
            else:
                return Response({"error":"Invalid credentials"}, status=401)
        else:
            return Response(serializer.errors, status=400)    
        
        
class UserViewset(viewsets.ViewSet):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    
    def list(self, request):
       queryset = User.objects.all()
       serializer = self.serializer_class(queryset, many=True)
       return Response(serializer.data)
