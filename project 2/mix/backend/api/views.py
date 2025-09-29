from django.shortcuts import render
from .serializers import RegisterSerializer, LoginSerializer, CalendarsSerializer, CalendarStatusSerializer, ThemesSerializer, ActiveThemeSerializer, ProfileSerializer, ExperienceSerializer, EducationSerializer, AvatarSerializer, SkillSerializer, ChannelSerializer, MessageSerializer
from rest_framework import permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.views import APIView
from .authentication import JWTAuthentication
from django.contrib.auth import get_user_model, authenticate
import datetime
import jwt
from django.conf import settings
from .models import Calendars, CalendarStatus, Themes, ActiveTheme, Profile, Experience, Education, Avatar, Skill, MyUser, Channel, Message

# from rest_framework.permissions import IsAuthenticated


User = get_user_model()
# Create your views here.
class RegisterAPI(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        data = request.data
        serializer = RegisterSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def get(self, request, pk=None):
        if pk:
            queryset = MyUser.objects.get(pk=pk)
            serializer = RegisterSerializer(queryset)
            return Response(serializer.data, status=200)
        else:
            queryset = MyUser.objects.all()
            serializer = RegisterSerializer(queryset, many=True)
            return Response(serializer.data, status=200)

class LoginAPI(APIView):
    permission_classes = [permissions.AllowAny]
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
            
            user = authenticate(email=email, password=password)
            if user:
                payload = {
                    "email": email,
                    "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=30),  # expires in 30 min
                    "iat": datetime.datetime.now(datetime.timezone.utc),  # issued at
                }
                token = jwt.encode(payload, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
                
                return Response({"Bearer": token, "email": email}, status=200)
            else:
                return Response({"error":"Invalid credentials"}, status=401)
        else:
            return Response(serializer.errors, status=400)
        

class VerifyTokenView(APIView):
    authentication_classes = [JWTAuthentication]
    # permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        return Response({
            "message": f"you are authenticated!"
        })

    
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
        
    def get(self, request, email=None, pk=None):
        target_email = email if email else 'example@example.com'
        if pk:
            queryset = Calendars.objects.get(email=target_email, pk=pk)
            serializer = self.serializer_class(queryset)
            return Response(serializer.data, status=200)   
        else:
            queryset = Calendars.objects.filter(email=target_email)
            serializer = self.serializer_class(queryset, many=True)
            return Response(serializer.data, status=200)
        
    def patch(self, request, email=None, pk=None):
        target_email = email if email else 'example@example.com'
        if pk:
            queryset = Calendars.objects.get(email=target_email, pk=pk)
            serializer = self.serializer_class(queryset, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=200)    
            return Response(serializer.data, status=200)
        else:
            return Response(serializer.errors, status=400)
    
    def delete(self, request, email=None, pk=None):
        if email:
            calendar = Calendars.objects.filter(email=email, pk=pk).first()
            calendar.delete()
            return Response(status=204)
        else:
            calendar = Calendars.objects.filter(pk=pk).first()
            calendar.delete()
            return Response(status=204)
    
class ThemesAPI(APIView): 
    serializer_class = ThemesSerializer

    def get(self, request, pk=None): 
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

class SkillAPI(APIView):
    serializer_class = SkillSerializer
    
    def get(self, request): 
        queryset = Skill.objects.all()
        serializer = self.serializer_class(queryset,many=True)
        return Response(serializer.data)

        
class ProfileAPI(APIView):
    # permission_classes = [IsAuthenticated]
    serializer_class = ProfileSerializer
    
    def get(self, request, email=None): 
        queryset = Profile.objects.filter(email=email).first()
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
         
    def patch(self, request, email=None):
        profile = Profile.objects.filter(email=email).first()
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
   
    
class ExperienceAPI(APIView):
    serializer_class = ExperienceSerializer
    
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def patch(self, request, pk=None):
        experience = Experience.objects.filter(pk=pk).first()
        serializer = self.serializer_class(experience, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    
    def get(self, request, pk=None): 
        queryset = Experience.objects.filter(pk=pk).first()
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)

class EducationAPI(APIView):
    serializer_class = EducationSerializer
    
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def patch(self,request,pk=None):
        education = Education.objects.filter(pk=pk).first()
        serializer = self.serializer_class(education, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def get(self, request, pk=None): 
        queryset = Education.objects.filter(pk=pk).first()
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)
    
class AvatarAPI(APIView):
    serializer_class = AvatarSerializer
    
    # def post(self, request):
    #     avatar_data = request.data.get('avatar')
    #     if avatar_data.startswith('data:image'):
    #         format, imgstr = avatar_data.split(';base64,') #format untuk ambil png(ext), img utk url
    #         ext = format.split('/')[-1]
    #         avatar_file = ContentFile(base64.b64decode(imgstr), name=f'avatar.{ext}')
    #         Avatar.avatar.save(avatar_file.name, avatar_file)
    #         return Response({"message":"avatar saved"})
    #     else:
    #         return Response({"message":"the file is not image"})
            
       
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def patch(self, request,pk=None):
        avatar = Avatar.objects.filter(pk=pk).first()
        serializer = self.serializer_class(avatar, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def get(self, request, pk=None): 
        queryset = Avatar.objects.filter(pk=pk).first()
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)
    
class ChannelAPI(APIView):
    serializer_class = ChannelSerializer
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def get(self, request, email=None, pk=None):
        if email:
            channel = Channel.objects.filter(email=email).first()
            serializer = self.serializer_class(channel)
            return Response(serializer.data)
        else:
            if pk:
                channel = Channel.objects.filter(pk=pk).first()
                serializer = self.serializer_class(channel)
                return Response(serializer.data)
            else:
                channel = Channel.objects.all()
                serializer = self.serializer_class(channel, many=True)
                return Response(serializer.data)

    def patch(self, request, email=None):
        channel = Channel.objects.filter(email=email).first()
        serializer = self.serializer_class(channel, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
class MessageAPI(APIView):
    serializer_class = MessageSerializer
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
    
    def get(self, request, email=None, pk=None):
        if pk:
            if email:
                message = Message.objects.filter(email=email, pk=pk)
                serializer = self.serializer_class(message, many=True)
                return Response(serializer.data)
            else:
                message = Message.objects.all()
                serializer = self.serializer_class(message, many=True)
                return Response(serializer.data)
                
        else:
            message = Message.objects.filter(email=email)
            serializer = self.serializer_class(message, many=True)
            return Response(serializer.data)
    
    def patch(self, request, email=None, pk=None):
        message = Message.objects.filter(email=email, pk=pk).first()
        serializer = self.serializer_class(message, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def delete(self, request, email=None, pk=None):
        message = Message.objects.filter(email=email, pk=pk).first()
        message.delete()
        return Response(status=204)
        
