from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Calendars, CalendarStatus, Themes, ActiveTheme, Profile, Skill, Experience, Education, Avatar, Channel, Message
from django.utils import timezone
import pytz
User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'password')
        extra_kwargs = {'password': {'write_only': True}}
    
    # def create(self, validated_data):
    #     user = User.objects.create_user(**validated_data)
    #     return user
    
class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    password = serializers.CharField(required=True, write_only=True)

class CalendarsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Calendars
        fields = '__all__'
        
class CalendarStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarStatus
        fields = '__all__'
        
class ThemesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Themes
        fields = ('id', 'name', 'mode', 'primary_color', 'secondary_color')
        
class ActiveThemeSerializer(serializers.ModelSerializer):
    theme_details = ThemesSerializer(source='theme',read_only=True)
    class Meta:
        model = ActiveTheme
        fields = '__all__'

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = '__all__'
    
    
class ProfileSerializer(serializers.ModelSerializer):
    user_details = RegisterSerializer(source='register', read_only=True)
    skill_name = serializers.SerializerMethodField()
    skill = serializers.PrimaryKeyRelatedField(
        queryset=Skill.objects.all(),
        many=True
    )
    class Meta:
        model = Profile
        fields = [
            'id', 'exp_id', 'edu_id', 'ava_id',
            'firstName', 'lastName', 'email', 'phone', 
            'location', 'role', 'skill', 'skill_name',
            'is_creatted', 'user_details'
        ]
        read_only_fields = ['uid']
        
    def get_skill_name(self, obj):
        return [skill.name for skill in obj.skill.all()]

class ExperienceSerializer(serializers.ModelSerializer):
    profiles = ProfileSerializer(source="profile", read_only=True)
    class Meta:
        model = Experience
        fields = '__all__'
        
class EducationSerializer(serializers.ModelSerializer):
    profiles = ProfileSerializer(source="profile", read_only=True)
    class Meta:
        model = Education
        fields = '__all__'
        
class AvatarSerializer(serializers.ModelSerializer):
    profiles = ProfileSerializer(source="profile", read_only=True)
    class Meta:
        model = Avatar
        fields = '__all__'
        
class ChannelSerializer(serializers.ModelSerializer):
    participants = RegisterSerializer(many=True, read_only=True)
    class Meta:
        model = Channel
        fields = '__all__'

class MessageSerializer(serializers.ModelSerializer):
    channels = ChannelSerializer(source="channel", read_only=True)
    timestamp = serializers.SerializerMethodField(read_only=True)
    class Meta:
        model = Message
        fields = '__all__'
    
    def get_timestamp(self, obj):
        ts = obj.timestamp

        # 1️⃣ If naive, assume UTC
        if timezone.is_naive(ts):
            ts = timezone.make_aware(ts, pytz.UTC)

        # 2️⃣ Convert to WIB explicitly
        wib = pytz.timezone('Asia/Jakarta')
        local_time = ts.astimezone(wib)

        # 3️⃣ Format for React
        return local_time.strftime("%Y-%m-%d %H:%M")