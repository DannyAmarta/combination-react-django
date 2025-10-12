from .models import Channel, Message
from django.conf import settings

def send_private_message(sender, receiver, message_text):
    channel = get_or_create_private_chat(sender, receiver)
    message = Message.objects.create(
        channel=channel,
        sender=sender,
        to=receiver,
        message=message_text
    )
    return message