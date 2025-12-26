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

from django.shortcuts import get_object_or_404
from .services import send_private_message
from .models import MyUser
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

from rest_framework.permissions import IsAuthenticated      
class ProfileAPI(APIView):
    # permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]
    serializer_class = ProfileSerializer
    
    def get(self, request, email=None):
        if email:
            queryset = Profile.objects.filter(email=email).first()
            serializer = self.serializer_class(queryset)
            return Response(serializer.data)
        queryset = Profile.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
         
    def patch(self, request, email=None):
        profile = Profile.objects.filter(email=email).first()
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save(user=request.user)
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
        if pk:
            queryset = Avatar.objects.filter(pk=pk).first()
            serializer = self.serializer_class(queryset)
            return Response(serializer.data)
        queryset = Avatar.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)
    
class ChannelAPI(APIView):
    serializer_class = ChannelSerializer

    authentication_classes = [JWTAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk=None):
        if pk:
            channel = get_object_or_404(Channel, pk=pk, participants=request.user)
            serializer = self.serializer_class(channel)
            return Response(serializer.data)

        # All channels where user participates
        channels = Channel.objects.filter(participants=request.user).prefetch_related("participants")
        data = []
        for channel in channels:
            data.append({
                "id": channel.id,
                "name": channel.name if channel.is_group else None,
                "is_group": channel.is_group,
                "participants": [u.email for u in channel.participants.all()],
                "created_at": channel.created_at,
            })
        return Response(data, status=200)

    def post(self, request):
        participant_ids = request.data.get('participant_ids', [])
        is_group = request.data.get('is_group', False)
        name = request.data.get('name', '')

        if not participant_ids:
            return Response({"error": "participant_ids required"}, status=400)

        # Always include current user
        participants = list(MyUser.objects.filter(id__in=participant_ids))
        if request.user not in participants:
            participants.append(request.user)

        # ✅ For private chat (is_group=False), check if channel already exists
        if not is_group:
            existing_channel = (
                Channel.objects.filter(is_group=False, participants__in=[request.user])
                .filter(participants__in=participant_ids)
                .distinct()
            )

            # Check same set of participants (only two users)
            for ch in existing_channel:
                if set(ch.participants.values_list("id", flat=True)) == set([p.id for p in participants]):
                    serializer = self.serializer_class(ch)
                    return Response(serializer.data, status=200)

        # Otherwise create new channel
        channel = Channel.objects.create(name=name if is_group else "", is_group=is_group, photourl="")
        channel.participants.add(*participants)
        serializer = self.serializer_class(channel)
        return Response(serializer.data, status=201)



class MessageAPI(APIView):
    serializer_class = MessageSerializer

    # authentication_classes = [JWTAuthentication]
    # permission_classes = [permissions.IsAuthenticated]

    # permission_classes = [permissions.IsAuthenticated]  # JWT auth should already be set up

    # def post(self, request):
    #     serializer = self.serializer_class(data=request.data)
    #     if serializer.is_valid():
    #         serializer.save()
    #         return Response(serializer.data)
    #     else:
    #         return Response(serializer.errors, status=400)
    
    def post(self, request):
        sender = request.user
        to_email = request.data.get('to_email')
        message_text = request.data.get('message')
        
        if not to_email or not message_text:
            return Response({"error": "to_email and message are required"}, status=400)
        
        receiver = get_object_or_404(MyUser, email=to_email)
        
        # Call the service to handle private message creation
        message = send_private_message(sender, receiver, message_text)
        
        return Response({
            "message_id": message.id,
            "channel": message.channel,
            "from": sender.email,
            "to": receiver.email,
            "message": message.message,
            "timestamp": message.timestamp
        }, status=201)
        
    # def get(self, request, sender=None, pk=None, channel=None):
    #     if channel:
    #         # fetch all messages for a given channel
    #         messages = Message.objects.filter(channel=channel).order_by("timestamp")
    #     elif pk:
    #         if sender:
    #             message = Message.objects.filter(sender__email=sender, pk=pk)
    #         else:
    #             message = Message.objects.all()
    #     else:#sender auto
    #         message = Message.objects.filter(sender__email=sender)
    #     serializer = self.serializer_class(message, many=True)
    #     return Response(serializer.data)
    def get(self, request, sender=None, pk=None):
        # ✅ Get query parameters from request.query_params
        channel_id = request.query_params.get('channel')  # Gets ?channel=5
        
        # Filter by channel if provided
        if channel_id:
            messages = Message.objects.filter(channel_id=channel_id).order_by("timestamp")
            serializer = self.serializer_class(messages, many=True)
            return Response(serializer.data)
        
        # Get specific message by PK
        if pk:
            if sender:
                message = Message.objects.filter(sender__email=sender, pk=pk)
            else:
                message = Message.objects.filter(pk=pk)
            serializer = self.serializer_class(message, many=True)
            return Response(serializer.data)
        
        # Get all messages from sender
        if sender:
            messages = Message.objects.filter(sender__email=sender).order_by("timestamp")
            serializer = self.serializer_class(messages, many=True)
            return Response(serializer.data)
        
        # Default: return all messages (maybe restrict this in production)
        messages = Message.objects.all().order_by("timestamp")
        serializer = self.serializer_class(messages, many=True)
        return Response(serializer.data)

    def patch(self, request, sender=None, pk=None):
        message = Message.objects.filter(sender__email=sender, pk=pk).first()
        serializer = self.serializer_class(message, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        
    def delete(self, request, sender=None, pk=None):
        message = Message.objects.filter(sender__email=sender, pk=pk).first()
        message.delete()
        return Response(status=204)

#ganti karena emialnya udahj diliianginm

from rest_framework import status
from openai import OpenAI
import os

# Initialize the client
# cuman bentar limitnya dikitr banget
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class ChatAIAPI(APIView):
    permission_classes = []

    def post(self, request):
        user_message = request.data.get("message")
        if not user_message:
            return Response({"error": "No message provided"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # 👍 Latest SDK usage (OpenAI v2.x)
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": user_message}],
                max_tokens=500
            )

            # Extract the assistant reply
            answer = response.choices[0].message.content
            # answer = "This is a mock response for testing purposes."    
            return Response({"response": answer}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)