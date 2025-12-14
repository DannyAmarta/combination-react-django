from django.test import TestCase
from api.models import MyUser, Channel, Message
from api.services import send_private_message

class SendPrivateMessageTest(TestCase):
    def setUp(self):
        self.sender = MyUser.objects.create_user(email="s@test.com", password="pass")
        self.receiver = MyUser.objects.create_user(email="r@test.com", password="pass")
        self.channel = Channel.objects.create(name="", is_group=False, photourl="")
        self.channel.participants.add(self.sender, self.receiver)

    def test_send_message(self):
        msg = send_private_message(self.sender, self.receiver, "Hello")
        self.assertEqual(msg.message, "Hello")
        self.assertEqual(msg.sender.email, "s@test.com")
        self.assertEqual(msg.to.email, "r@test.com")
