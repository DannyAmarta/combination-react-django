"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include
from api.adminForm import AuthAdminForm

admin.site.login_form = AuthAdminForm
admin.site.login_template = "custom_login.html"

admin.site.site_header = "Hello world!"
admin.site.site_title = "Hazzet 1 2 3"
admin.site.index_title= "Admin Mewing"

urlpatterns = [
    path("admin/", admin.site.urls),
    path('api/', include('api.urls')),
    path('api/password-reset/', include('django_rest_passwordreset.urls', namespace='password_reset')),

]
