from django.urls import path
from .views import RegisterAPI, LoginAPI, VerifyTokenView, CalendarsAPI, CalendarStatusAPI, ThemesAPI, ActiveThemeAPI

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name="register"),
    path('login/', LoginAPI.as_view(), name="login"),
    path('calendar/', CalendarsAPI.as_view(), name="calendar-list"),
    path('calendar/<int:pk>', CalendarsAPI.as_view(), name="calendar"),
    path('calendar-status/', CalendarStatusAPI.as_view(), name="calendar-status"),
    path("verify-token/", VerifyTokenView.as_view(), name="verify-token"),
    path('themes/', ThemesAPI.as_view(), name="themes"),
    path('activetheme/<int:pk>', ActiveThemeAPI.as_view(), name="activetheme"),
]
