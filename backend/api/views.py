from django.contrib.auth import authenticate, get_user_model
from rest_framework import serializers, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()

def token_payload(user):
    refresh = RefreshToken.for_user(user)
    return {'access': str(refresh.access_token), 'refresh': str(refresh), 'user': user_payload(user)}

def user_payload(user):
    return {'id': user.id, 'email': user.email, 'username': user.username, 'is_staff': user.is_staff, 'is_superuser': user.is_superuser}

class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)
    username = serializers.CharField(required=False, allow_blank=True, max_length=150)

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

@api_view(['GET'])
@permission_classes([AllowAny])
def health(_request):
    return Response({'status': 'ok'})

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    email = serializer.validated_data['email'].lower()
    if User.objects.filter(email__iexact=email).exists():
        return Response({'detail': 'An account with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)
    username = serializer.validated_data.get('username') or email.split('@')[0]
    base = username; counter = 1
    while User.objects.filter(username=username).exists():
        counter += 1; username = f'{base}{counter}'
    user = User.objects.create_user(username=username, email=email, password=serializer.validated_data['password'])
    return Response(token_payload(user), status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = User.objects.filter(email__iexact=serializer.validated_data['email']).first()
    user = authenticate(username=user.username, password=serializer.validated_data['password']) if user else None
    if not user:
        return Response({'detail': 'Invalid email or password.'}, status=status.HTTP_401_UNAUTHORIZED)
    return Response(token_payload(user))

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(user_payload(request.user))

@api_view(['POST'])
@permission_classes([AllowAny])
def google_token_exchange(_request):
    return Response({'detail': 'Use /auth/login/google-oauth2/ to start Google OAuth. Configure the social-auth pipeline/token handoff before enabling API token exchange.'}, status=status.HTTP_501_NOT_IMPLEMENTED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def purchase_placeholder(request):
    provider = request.data.get('provider', 'placeholder')
    return Response({'status': 'pending_provider_handoff', 'provider': provider, 'message': 'Replace this service boundary with Stripe, Apple Pay, Google Pay, M-Pesa, or another provider. Record completed payment webhooks here.'}, status=status.HTTP_202_ACCEPTED)
