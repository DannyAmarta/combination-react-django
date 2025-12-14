from rest_framework.test import APITestCase
from rest_framework import status
from api.models import MyUser, Profile, Calendars, Skill, Channel
from django.urls import reverse

class RegisterLoginAPITest(APITestCase):
    def test_register_user(self):
        data = {"email": "reg@test.com", "password": "pass123"}
        response = self.client.post("/api/register/", data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["email"], "reg@test.com")

    def test_login_user(self):
        user = MyUser.objects.create_user(email="login@test.com", password="pass123")
        data = {"email": "login@test.com", "password": "pass123"}
        response = self.client.post("/api/login/", data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("Bearer", response.data)

class CalendarsAPITest(APITestCase):
    def setUp(self):
        self.user = MyUser.objects.create_user(email="cal@test.com", password="pass123")

    def test_create_calendar(self):
        data = {"email": "cal@test.com", "title": "Event", "start": "2025-12-14", "end": "2025-12-15"}
        response = self.client.post("/api/calendars/", data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

class ProfileAPITest(APITestCase):
    def setUp(self):
        self.user = MyUser.objects.create_user(email="profile@test.com", password="pass123")

    def test_create_profile(self):
        data = {"user": self.user.id, "email": "profile@test.com", "firstName": "Test"}
        response = self.client.post("/api/profile/", data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

class ChannelMessageAPITest(APITestCase):
    def setUp(self):
        self.user1 = MyUser.objects.create_user(email="c1@test.com", password="pass")
        self.user2 = MyUser.objects.create_user(email="c2@test.com", password="pass")

    def test_create_channel(self):
        self.client.force_authenticate(user=self.user1)
        data = {"participant_ids": [self.user2.id], "is_group": False}
        response = self.client.post("/api/channels/", data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(len(response.data["participants"]), 2)
