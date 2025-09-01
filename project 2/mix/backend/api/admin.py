from django.contrib import admin
from .models import MyUser, Calendars, CalendarStatus, Themes, ActiveTheme
# Register your models here.

admin.site.register(MyUser)
admin.site.register(Calendars)
admin.site.register(CalendarStatus)
admin.site.register(Themes)
admin.site.register(ActiveTheme)
