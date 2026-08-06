import logging
from urllib.parse import urlencode

from django.conf import settings
from django.contrib.auth import get_user_model
from django.shortcuts import redirect
from rest_framework import generics, permissions, status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Profile
from .permissions import IsAdminProfile
from .serializers import RegisterSerializer, ProfileSerializer, UserSerializer

logger = logging.getLogger(__name__)
User = get_user_model()


def google_oauth_configured() -> bool:
    return bool(settings.SOCIAL_AUTH_GOOGLE_OAUTH2_KEY and settings.SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET)


class RegisterView(generics.CreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer


class AuthProviderStatusView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        google_available = google_oauth_configured()
        message = (
            'Google Sign-In is available.'
            if google_available
            else 'Google Sign-In is unavailable because OAuth credentials have not been configured. Use email and password sign-in for this demo.'
        )
        if not google_available:
            logger.info(message)
        return Response({
            'google': {
                'available': google_available,
                'login_url': request.build_absolute_uri('/auth/login/google-oauth2/') if google_available else None,
                'message': message,
            },
            'local': {
                'available': True,
                'message': 'Local email/password authentication is available.',
            },
        })


class GoogleOAuthUnavailableView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        if google_oauth_configured():
            return redirect('/auth/login/google-oauth2/')
        message = 'Google Sign-In is unavailable because OAuth credentials have not been configured. Use local email/password authentication.'
        logger.info(message)
        if 'text/html' in request.headers.get('Accept', ''):
            query = urlencode({'auth_error': message})
            return redirect(f'{settings.FRONTEND_URL}/login?{query}')
        return Response({'detail': message, 'fallback': 'local_email_password'}, status=status.HTTP_503_SERVICE_UNAVAILABLE)


class MeView(APIView):
    def get(self, request):
        return Response(UserSerializer(request.user, context={'request': request}).data)


class ProfileUpdateView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    parser_classes = [MultiPartParser, FormParser]

    def get_object(self):
        return self.request.user.profile

    def update(self, request, *args, **kwargs):
        avatar = request.FILES.get('avatar')

        if avatar:
            if avatar.size > 2 * 1024 * 1024:
                return Response({'avatar': 'Avatar must be 2MB or smaller.'}, status=status.HTTP_400_BAD_REQUEST)

            if avatar.content_type not in {'image/jpeg','image/png','image/webp'}:
                return Response({'avatar': 'Avatar must be JPEG, PNG, or WEBP.'}, status=status.HTTP_400_BAD_REQUEST)

        return super().update(request, *args, **kwargs)


class AdminUserListView(generics.ListAPIView):
    permission_classes = [IsAdminProfile]
    serializer_class = UserSerializer

    queryset = User.objects.select_related('profile').order_by('id')


class AdminUserDetailView(generics.RetrieveAPIView):
    permission_classes = [IsAdminProfile]
    serializer_class = UserSerializer

    queryset = User.objects.select_related('profile')
