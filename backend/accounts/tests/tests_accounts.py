from io import BytesIO
from django.contrib.auth import get_user_model
from django.core import mail
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from PIL import Image
from rest_framework.test import APIClient
from accounts.models import Profile

User = get_user_model()


@override_settings(EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend')
class AccountTests(TestCase):
    """
    Test suite for both happy paths and unhappy paths (negative testing)
    within the context of user registration.
    """

    def setUp(self):
        self.client = APIClient()

    def test_registration_creates_profile_and_sends_email(self):
        res = self.client.post(
            '/api/auth/register/',
            {
                'username':'ada',
                'email':'ada@example.com',
                'name':'Ada Lovelace',
                'password':'strong-pass-123'
            },
            format='json'
        )
        self.assertEqual(res.status_code, 201)

        user = User.objects.get(username='ada')

        self.assertTrue(hasattr(user, 'profile'))
        self.assertEqual(len(mail.outbox), 1)

    def test_duplicate_email_is_rejected(self):
        User.objects.create_user(
            username='one',
            email='same@example.com',
            password='password123'
        )

        res = self.client.post(
            '/api/auth/register/',
            {
                'username':'two',
                'email':'same@example.com',
                'password':'password123'
            },
            format='json'
        )
        self.assertEqual(res.status_code, 400)


class PermissionAndProfileTests(TestCase):
    """
    Collection of tests for admin role separation and avatar image uploads.
    """

    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='user',
            email='user@example.com',
            password='password123'
        )

        self.admin = User.objects.create_user(
            username='admin',
            email='admin@example.com',
            password='password123'
        )

        self.admin.profile.role = Profile.Role.ADMIN
        self.admin.profile.save()

    def test_regular_user_cannot_list_users(self):
        self.client.force_authenticate(self.user)

        self.assertEqual(
            self.client.get('/api/admin/users/').status_code, 403
        )

    def test_admin_can_list_users(self):
        self.client.force_authenticate(self.admin)

        self.assertEqual(
            self.client.get('/api/admin/users/').status_code, 200
        )

    def test_avatar_type_validation(self):
        self.client.force_authenticate(self.user)

        bad = SimpleUploadedFile(
            'avatar.txt',
            b'not-image',
            content_type='text/plain'
        )

        res = self.client.patch(
            '/api/profile/',
            {'avatar': bad},
            format='multipart'
        )
        self.assertEqual(res.status_code, 400)

    def test_avatar_upload_accepts_png(self):
        self.client.force_authenticate(self.user)

        img = BytesIO()
        Image.new('RGB', (1,1)).save(img, format='PNG')
        img.seek(0)

        upload = SimpleUploadedFile(
            'avatar.png',
            img.read(),
            content_type='image/png'
        )

        res = self.client.patch(
            '/api/profile/',
            {'avatar': upload},
            format='multipart'
        )
        self.assertEqual(res.status_code, 200)


class DemoInfrastructureFallbackTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    @override_settings(SOCIAL_AUTH_GOOGLE_OAUTH2_KEY='', SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET='')
    def test_google_provider_reports_local_fallback_when_unconfigured(self):
        res = self.client.get('/api/auth/providers/')

        self.assertEqual(res.status_code, 200)
        self.assertFalse(res.data['google']['available'])
        self.assertTrue(res.data['local']['available'])

    @override_settings(SOCIAL_AUTH_GOOGLE_OAUTH2_KEY='', SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET='')
    def test_google_entrypoint_returns_meaningful_unavailable_response(self):
        res = self.client.get('/api/auth/google/')

        self.assertEqual(res.status_code, 503)
        self.assertEqual(res.data['fallback'], 'local_email_password')


    @override_settings(SOCIAL_AUTH_GOOGLE_OAUTH2_KEY='', SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET='', FRONTEND_URL='http://localhost:5173')
    def test_google_entrypoint_redirects_browser_to_login_with_error(self):
        res = self.client.get('/api/auth/google/', HTTP_ACCEPT='text/html')

        self.assertEqual(res.status_code, 302)
        self.assertIn('http://localhost:5173/login?auth_error=', res['Location'])

    @override_settings(EMAIL_BACKEND='django.core.mail.backends.smtp.EmailBackend', EMAIL_HOST='127.0.0.1', EMAIL_PORT=1)
    def test_registration_succeeds_when_optional_email_provider_fails(self):
        res = self.client.post(
            '/api/auth/register/',
            {
                'username':'grace',
                'email':'grace@example.com',
                'name':'Grace Hopper',
                'password':'strong-pass-123'
            },
            format='json'
        )

        self.assertEqual(res.status_code, 201)
        self.assertTrue(User.objects.filter(username='grace').exists())
