from urllib.parse import urlencode
from django.conf import settings
from django.shortcuts import redirect
from rest_framework_simplejwt.tokens import RefreshToken


def redirect_with_jwt(strategy, user=None, *args, **kwargs):
    if not user:
        return None
    refresh = RefreshToken.for_user(user)
    query = urlencode({'access': str(refresh.access_token), 'refresh': str(refresh)})
    return redirect(f'{settings.FRONTEND_URL}/auth/callback?{query}')
