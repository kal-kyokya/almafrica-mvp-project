from django.urls import path
from .views import (
    RegisterView, MeView,
    ProfileUpdateView, AdminUserListView,
    AdminUserDetailView
)


urlpatterns = [
    path(
        'auth/register/',
        RegisterView.as_view(), name='register'),
    path(
        'me/',
        MeView.as_view(), name='me'),
    path(
        'profile/',
        ProfileUpdateView.as_view(), name='profile'),
    path(
        'admin/users/',
        AdminUserListView.as_view(), name='admin-users'),
    path(
        'admin/users/<int:pk>/',
        AdminUserDetailView.as_view(), name='admin-user-detail')
]
