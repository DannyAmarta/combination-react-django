from .models import Channel, Message
from django.conf import settings

def get_or_create_private_chat(user1, user2):
    # Cari channel private dengan tepat 2 participant
    channels = (
        Channel.objects
        .filter(is_group=False, participants=user1)
        .filter(participants=user2)
        .distinct()
    )

    for ch in channels:
        ids = set(ch.participants.values_list("id", flat=True))
        if ids == {user1.id, user2.id}:
            return ch

    # kalau belum ada → create
    channel = Channel.objects.create(
        is_group=False,
        name="",
        photourl=""
    )
    channel.participants.add(user1, user2)
    return channel


def send_private_message(sender, receiver, text):
    channel = get_or_create_private_chat(sender, receiver)
    return Message.objects.create(
        channel=channel,
        sender=sender,
        message=text
    )