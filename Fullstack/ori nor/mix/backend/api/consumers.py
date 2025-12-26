import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import Message, Channel
from django.contrib.auth import get_user_model
User = get_user_model()

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.channel_id = self.scope['url_route']['kwargs']['channel_id']
        self.room_group_name = f'chat_{self.channel_id}'

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json['message']
        email = text_data_json['email']
        to_email = text_data_json.get('to', None)

        saved_message = await self.save_message(email, message, to_email)

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'email': email,
                'to': to_email,
                'timestamp': saved_message['timestamp'],
                'id': saved_message['id']
            }
        )


    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'email': event['email'],
            'to': event['to'],
            'timestamp': event['timestamp'],
            'id': event['id']
        }))

    @database_sync_to_async
    def save_message(self, email, message, to_email):
        # Ensure the channel exists, create if it doesn't
        channel, _ = Channel.objects.get_or_create(
            id=self.channel_id,
            defaults={
                'name': '',          # blank for private chats
                'is_group': False,
                'photourl': ''
            }
        )

        # Retrieve sender user
        sender = User.objects.get(email=email)

        # Retrieve receiver user (optional)
        receiver = None
        if to_email:
            receiver = User.objects.filter(email=to_email).first()

        msg = Message.objects.create(
            channel=channel,
            sender=sender,
            message=message,
            to=receiver
        )

        return {
            'id': msg.id,
            'timestamp': msg.timestamp.isoformat()
        }