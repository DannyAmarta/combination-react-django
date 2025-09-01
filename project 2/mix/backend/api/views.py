from django.shortcuts import render
from rest_framework.views import APIView
from .serializers import RegisterSerializer, LoginSerializer, CalendarsSerializer, CalendarStatusSerializer, ThemesSerializer, ActiveThemeSerializer
from rest_framework.response import Response
from django.contrib.auth import get_user_model
import datetime
import jwt
from django.conf import settings
from .models import Calendars, CalendarStatus, Themes, ActiveTheme
User = get_user_model()

# Create your views here.
class RegisterAPI(APIView):
    def post(self, request):
        data = request.data
        serializer = RegisterSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
class LoginAPI(APIView):
    def post(self, request):
        data = request.data
        serializer = LoginSerializer(data=data)
        if serializer.is_valid():
            # print("validated_data =>", serializer.validated_data)
            email = serializer.validated_data["email"]
            password = serializer.validated_data.get("password")
            if not email:
                return Response({"error": "Email is required"}, status=400)
            if not password:
                return Response({"error": "Password is required"}, status=400)
            
            payload = {
                "email": email,
                "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=30),  # expires in 30 min
                "iat": datetime.datetime.now(datetime.timezone.utc),  # issued at
            }
            token = jwt.encode(payload, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
            
            return Response({"token": token}, status=200)
        else:
            return Response(serializer.errors, status=400)
        

class VerifyTokenView(APIView):
    def post(self, request):
        token = request.data.get('token')
        if not token:
            return Response({"error": "Token is required"}, status=400)

        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=settings.JWT_ALGORITHM)
        return Response({"valid": True, "payload": payload}, status=200)
    
class CalendarStatusAPI(APIView):
    serializer_class = CalendarStatusSerializer
    def get(self, request):
        queryset = CalendarStatus.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data, status=200)
    
class CalendarsAPI(APIView):
    serializer_class = CalendarsSerializer
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=200)
        else:
            return Response(serializer.errors, status=400)
        
    def get(self, request, pk=None):
        if pk:
            queryset = Calendars.objects.get(pk=pk)
            serializer = self.serializer_class(queryset)
            return Response(serializer.data, status=200)    
        else:
            queryset = Calendars.objects.all()
            serializer = self.serializer_class(queryset, many=True)
            return Response(serializer.data, status=200)
        
    def put(self, request, pk=None):
        queryset = Calendars.objects.get(pk=pk)
        serializer = self.serializer_class(queryset, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=200)    
        return Response(serializer.data, status=200)

class ThemesAPI(APIView): 
    serializer_class = ThemesSerializer

    def get(self,request, pk=None): 
        if pk:
            queryset = Themes.objects.get(pk=pk)
            serializer = self.serializer_class(queryset)
            return Response(serializer.data)
        else:
            queryset = Themes.objects.all()
            serializer = self.serializer_class(queryset,many=True)
            return Response(serializer.data)
    
    def post(self,request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def put(self,request,pk=None):
        queryset = Themes.objects.get(pk=pk)
        serializer = self.serializer_class(queryset, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
class ActiveThemeAPI(APIView): 
    serializer_class = ActiveThemeSerializer

    def get(self, request, pk=None): 
        queryset = ActiveTheme.objects.get(pk=pk)
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def put(self,request,pk=None):
        activetheme = ActiveTheme.objects.get(pk=pk)
        serializer = self.serializer_class(activetheme, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    