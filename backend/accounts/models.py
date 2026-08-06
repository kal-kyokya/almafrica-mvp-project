from django.conf import settings
from django.db import models

class Profile(models.Model):
    """
    Stores all user data whether be post-registration, or profile update.
    """

    class Role(models.TextChoices):
        """
        Defines the limited set of options differentiating users and admins.
        """

        REGULAR = 'regular', 'Regular User'
        ADMIN = 'admin', 'Administrator'


    user = models.OneToOneField(settings.AUTH_USER_MODEL,
                                on_delete=models.CASCADE,
                                related_name='profile')
    avatar = models.ImageField(upload_to='avatars/',
                               blank=True,
                               null=True)
    role = models.CharField(max_length=20,
                            choices=Role.choices,
                            default=Role.REGULAR)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def is_admin(self) -> bool:
        return self.role == self.Role.ADMIN or self.user.is_staff

    def __str__(self) -> str:
        return f'{self.user.email} profile'
