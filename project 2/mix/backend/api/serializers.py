from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Calendars, CalendarStatus, Themes, ActiveTheme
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