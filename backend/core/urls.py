from django.contrib import admin
from django.urls import path, include  

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('api.urls')), #'api/v1/' para versionamiento
    path('api/auth/', include('dj_rest_auth.urls')), # URLs de login/logout
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')) # URLs de registro
]