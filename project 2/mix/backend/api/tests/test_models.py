from django.test import TestCase
from api.models import MyUser, Profile, Skill, Calendars, Channel, Message, Themes, ActiveTheme

class MyUserModelTest(TestCase):
    def test_create_user_hashes_password(self):
        user = MyUser.objects.create_user(email="user@test.com", password="pass123")
        self.assertNotEqual(user.password, "pass123")
        self.assertTrue(user.check_password("pass123"))

    def test_create_superuser(self):
        admin = MyUser.objects.create_superuser(email="admin@test.com", password="adminpass")
        self.assertTrue(admin.is_superuser)
        self.assertTrue(admin.is_staff)

class ProfileModelTest(TestCase):
    def setUp(self):
        self.user = MyUser.objects.create_user(email="user2@test.com", password="pass")

    def test_profile_creation(self):
        profile = Profile.objects.create(user=self.user, email=self.user.email)
        self.assertEqual(profile.user.email, "user2@test.com")

class CalendarsModelTest(TestCase):
    def test_calendar_creation(self):
        cal = Calendars.objects.create(email="cal@test.com", title="Test", start="2025-12-14", end="2025-12-15")
        self.assertEqual(str(cal), "Test")

class ChannelMessageModelTest(TestCase):
    def setUp(self):
        self.user1 = MyUser.objects.create_user(email="u1@test.com", password="pass")
        self.user2 = MyUser.objects.create_user(email="u2@test.com", password="pass")

    def test_channel_and_message(self):
        channel = Channel.objects.create(name="Test Group", is_group=True, photourl="")
        channel.participants.add(self.user1, self.user2)
        self.assertEqual(channel.participants.count(), 2)
        
        msg = Message.objects.create(channel=channel, sender=self.user1, to=self.user2, message="Hello")
        self.assertEqual(str(msg)[:5], f"{self.user1.email}"[:5])

class ThemesModelTest(TestCase):
    def test_theme_creation(self):
        theme = Themes.objects.create(name="Dark", mode="dark", primary_color="#000", secondary_color="#fff")
        self.assertEqual(str(theme), "Dark")
        active = ActiveTheme.objects.create(theme=theme)
        self.assertEqual(active.theme.name, "Dark")
