from django.contrib import admin
from django.urls import include, path
from api.views import google_token_exchange, health, login, me, purchase_placeholder, register

urlpatterns = [
    path('admin/', admin.site.urls),
    path('auth/', include('social_django.urls', namespace='social')),
    path('api/health/', health),
    path('api/auth/register/', register),
    path('api/auth/login/', login),
    path('api/auth/me/', me),
    path('api/auth/google/exchange/', google_token_exchange),
    path('api/purchases/placeholder/', purchase_placeholder),
]
