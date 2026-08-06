from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.mail import send_mail

User = get_user_model()

def send_welcome_email(user: User) -> int:
    """
    Sends a concise onboarding email; sync by design for this assessment.
    """

    return send_mail(
        'Welcome to Almafrica',
        f'Hi {user.get_full_name() or user.username}, welcome to Almafrica.',
        settings.DEFAULT_FROM_EMAIL,
        [user.email],
        fail_silently=False
    )
