from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Profile
User = get_user_model()

class ProfileSerializer(serializers.ModelSerializer):
    """
    Handles validation of I/O private data associated with the Profile model.
    """

    name = serializers.CharField(source='user.get_full_name',
                                 read_only=True)
    email = serializers.EmailField(source='user.email',
                                   read_only=True)
    date_joined = serializers.DateTimeField(source='user.date_joined',
                                            read_only=True)
    is_admin = serializers.BooleanField(read_only=True)

    class Meta:
        model = Profile
        fields = ['id','name','email',
                  'avatar','role','is_admin',
                  'date_joined','created_at','updated_at']
        read_only_fields = ['role','created_at','updated_at']


class RegisterSerializer(serializers.ModelSerializer):
    """
    Handles input validation, email verification and/or user creation,
    particularly with relation to the user registration.
    """

    password = serializers.CharField(write_only=True,
                                     min_length=8)
    name = serializers.CharField(write_only=True,
                                 required=False,
                                 allow_blank=True)

    class Meta:
        model = User
        fields = ['id','username',
                  'email','name','password']

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('A user with this email already exists.')

        return value

    def create(self, validated_data):
        name = validated_data.pop('name','').strip()
        first, _, last = name.partition(' ')
        user = User.objects.create_user(
            **validated_data,
            first_name=first,
            last_name=last
        )

        return user


class UserSerializer(serializers.ModelSerializer):
    """
    Handles validation of I/O public data associated with the Profile model.
    """

    profile = ProfileSerializer(read_only=True)
    name = serializers.CharField(source='get_full_name',
                                 read_only=True)

    class Meta:
        model = User
        fields = ['id','username','email',
                  'name','date_joined','profile']
