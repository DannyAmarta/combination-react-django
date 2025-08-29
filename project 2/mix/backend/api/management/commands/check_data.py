from django.core.management.base import BaseCommand
from django.db import connection

class Command(BaseCommand):
    help = "Show all users using raw SQL"

    def handle(self, *args, **options):
        with connection.cursor() as cursor:
            cursor.execute("SELECT id, email, username, date_of_birth FROM api_myuser")
            rows = cursor.fetchall()

        if not rows:
            self.stdout.write(self.style.WARNING("No users found."))
            return

        for row in rows:
            user_id, email, username, dob = row
            self.stdout.write(
                self.style.SUCCESS(
                    f"ID: {user_id} | Email: {email} | Username: {username} | DOB: {dob}"
                )
            )
