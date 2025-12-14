from django.urls import path
from .views import RegisterAPI, LoginAPI, VerifyTokenView, CalendarsAPI, CalendarStatusAPI, ThemesAPI, ActiveThemeAPI, ProfileAPI, ExperienceAPI, EducationAPI, AvatarAPI, SkillAPI, ChannelAPI, MessageAPI, ChatAIAPI
from django.conf.urls.static import static
urlpatterns = [
    path('register/', RegisterAPI.as_view(), name="register-post"),
    path('register/<int:pk>/', RegisterAPI.as_view(), name="register"),
    path('login/', LoginAPI.as_view(), name="login"),
    path("verify-token/", VerifyTokenView.as_view(), name="verify-token"),
    
    path('calendar/', CalendarsAPI.as_view(), name="calendar-list"),
    path('calendar/<int:pk>/', CalendarsAPI.as_view(), name="calendar"),
    path('calendar/private/<str:email>/', CalendarsAPI.as_view(), name="calendar-private"),
    path('calendar/private/<str:email>/<int:pk>/', CalendarsAPI.as_view(), name="calendar-private-list"),
    path('calendar-status/', CalendarStatusAPI.as_view(), name="calendar-status"),
    
    path('themes/', ThemesAPI.as_view(), name="themes"),
    path('themes/<int:pk>/', ThemesAPI.as_view(), name="theme"),
    path('activetheme/<int:pk>/', ActiveThemeAPI.as_view(), name="activetheme"),
    
    path('skill/', SkillAPI.as_view(), name="skill"),
    path('profile/', ProfileAPI.as_view(), name="profile-list"),
    path('profile/<str:email>/', ProfileAPI.as_view(), name="profile"),
    path('experience/', ExperienceAPI.as_view(), name="experience-list"),
    path('experience/<int:pk>/', ExperienceAPI.as_view(), name="experience"),
    path('education/', EducationAPI.as_view(), name="education-list"),
    path('education/<int:pk>/', EducationAPI.as_view(), name="education"),
    path('avatar/', AvatarAPI.as_view(), name="avatar-list"),
    path('avatar/<int:pk>/', AvatarAPI.as_view(), name="avatar"),
    
    path('channel/', ChannelAPI.as_view(), name="channel"),
    path('channel/<int:pk>/', ChannelAPI.as_view(), name="channel"),
    path('message/', MessageAPI.as_view(), name="message-all"),
    path('message/channel/<int:channel>/', MessageAPI.as_view(), name="message-public"),
    path('message/<str:sender>/', MessageAPI.as_view(), name="message-private"),
    path('message/<str:sender>/<int:pk>/', MessageAPI.as_view(), name="message"),

    path("ai-chat/", ChatAIAPI.as_view(), name="ai-chat"),

]
