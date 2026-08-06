import logging

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.mail import send_mail

logger = logging.getLogger(__name__)
User = get_user_model()


def send_welcome_email(user: User) -> int:
    """
    Sends a concise onboarding email; sync by design for this assessment.

    Email delivery is optional infrastructure. Registration must remain
    demonstrable if SMTP is unconfigured or temporarily unavailable.
    """

    try:
        return send_mail(
            'Welcome to Almafrica',
            f'Hi {user.get_full_name() or user.username}, welcome to Almafrica.',
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            fail_silently=False
        )
    except Exception as exc:  # pragma: no cover - defensive optional-provider fallback
        logger.warning('Welcome email could not be delivered via %s: %s', settings.EMAIL_BACKEND, exc)
        return 0
