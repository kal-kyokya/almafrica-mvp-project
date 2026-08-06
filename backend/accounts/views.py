from django.contrib.auth import get_user_model
from rest_framework import generics, permissions, status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Profile
from .permissions import IsAdminProfile
from .serializers import RegisterSerializer, ProfileSerializer, UserSerializer

User = get_user_model()


class RegisterView(generics.CreateAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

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
