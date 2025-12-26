from django.db import models
from django.contrib.auth.models import BaseUserManager, AbstractUser
from django.contrib.auth.hashers import make_password
from django.core.mail import EmailMultiAlternatives
from django.dispatch import receiver
from django.template.loader import render_to_string
from django.urls import reverse
from django.utils.html import strip_tags
from django_rest_passwordreset.signals import reset_password_token_created
from django.conf import settings

class MyUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Users must have an email address")

        user = self.model(
            email=self.normalize_email(email),
            **extra_fields
        )

        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_staff', True)
        return self.create_user(email, password, **extra_fields)

class MyUser(AbstractUser):
    email = models.EmailField(max_length=255,unique=True)
    username = models.CharField(blank=True, null=True, max_length=100)
    date_of_birth = models.DateField(blank=True, null=True)

    objects = MyUserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []
    
    def save(self, *args, **kwargs):
        # If password is not already hashed, hash it
        if self.password and not self.password.startswith("pbkdf2_"):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)
    
class CalendarStatus(models.Model):
    status = models.CharField(max_length=100)
    def __str__(self):
        return self.status

class Calendars(models.Model):
    email = models.EmailField(max_length=255, default="example@example.com")
    title = models.CharField(max_length=100)
    start = models.DateField()
    end = models.DateField()
    status = models.CharField(max_length=100, default="")
    description = models.CharField(max_length=1000, default="", null=True, blank=True)
    def __str__(self):
        return self.title

class Themes(models.Model): 
    name = models.CharField(max_length=200)
    mode = models.CharField(max_length=200)
    primary_color = models.CharField(max_length=200)
    secondary_color = models.CharField(max_length=200)
    created = models.DateTimeField(auto_now_add=True)
    modified = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
    
class ActiveTheme(models.Model):
    theme = models.ForeignKey(Themes, on_delete=models.CASCADE)
    created = models.DateTimeField(auto_now_add=True)
    modified = models.DateTimeField(auto_now=True)


class Skill(models.Model):
    name = models.CharField(max_length=100)
    def __str__(self):
        return self.name

class Profile(models.Model):
    exp_id = models.IntegerField(null=True, blank=True, default=None)
    edu_id = models.IntegerField(null=True, blank=True, default=None)
    ava_id = models.IntegerField(null=True, blank=True, default=None)
    firstName = models.CharField(max_length=100, blank=True, default="")
    lastName = models.CharField(max_length=100, blank=True, default="")
    email = models.EmailField(max_length=255,unique=True , default="example@example.com")
    phone = models.CharField(max_length=30, blank=True, default="")
    location = models.CharField(max_length=100, blank=True, default="")
    role = models.CharField(max_length=50, blank=True, default="")
    skill = models.ManyToManyField(Skill)
    is_creatted = models.BooleanField(default=False)
    
    # user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile')
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='profile',
        # null=True,              # ⬅️ TEMPORARY CHANGE 1
        # default=get_default_user # ⬅️ TEMPORARY CHANGE 2
    )
    def __str__(self):
        return self.email

class Experience(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    company = models.CharField(max_length=100)
    position = models.CharField(max_length=100)
    duration = models.CharField(max_length=50)

class Education(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    degree = models.CharField(max_length=100)
    institution = models.CharField(max_length=100)
    year = models.CharField(max_length=4)
    
class Avatar(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    avatar = models.CharField(max_length=225)
    # avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)


class Channel(models.Model):
    name = models.CharField(max_length=255, blank=True)  # optional for group chats
    is_group = models.BooleanField(default=False)
    participants = models.ManyToManyField(settings.AUTH_USER_MODEL, related_name='channels')
    photourl = models.CharField(max_length=225)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        if self.is_group:
            return self.name or f"Group {self.id}"
        # For private chats, show participants emails sorted for consistency
        emails = sorted([user.email for user in self.participants.all()])
        return "Private: " + " & ".join(emails)
    
class Message(models.Model):
    channel =  models.ForeignKey(Channel, on_delete=models.CASCADE)
    sender = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='sent_messages')
    message = models.CharField(max_length=1000)
    timestamp = models.DateTimeField(auto_now_add=True)
    # 'to' is optional for group messages
    to = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, null=True, blank=True, related_name='received_messages')
    def __str__(self):
        to_email = self.to.email if self.to else "All"
        return f"{self.sender.email} -> {to_email}: {self.message[:20]}"

@receiver(reset_password_token_created)
def password_reset_token_created(reset_password_token, *args, **kwargs):
    token = reset_password_token.key
    raw = 'http://localhost/'
    fullLink = str(raw)+str("password-reset/")+str(token)
    
    context = {
        'full_link' : fullLink,
        'email_adress' : reset_password_token.user.email
    }

    # render email text
    email_html_message = render_to_string('email.html', context=context)
    text_message = strip_tags(email_html_message)

    msg = EmailMultiAlternatives(
        # title:
        "Password Reset for {title}".format(title="Some website title"),
        # message:
        text_message,
        # from:
        settings.DEFAULT_FROM_EMAIL,
        # to:
        [reset_password_token.user.email]
    )
    msg.attach_alternative(email_html_message, "text/html")
    msg.send()

from django.conf import settings
class EmailLog(models.Model):
    STATUS_CHOICES = [
        ('S', 'Sent'),
        ('F', 'Failed'),
        ('P', 'Pending'),
    ]

    # Links the log entry to the user (recipient)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='email_logs'
    )
    
    # Store the result of the send operation
    status = models.CharField(
        max_length=1, 
        choices=STATUS_CHOICES, 
        default='P'
    )
    
    subject = models.CharField(max_length=255)
    
    # Optional: Log the full error message if it failed
    error_message = models.TextField(blank=True, null=True)
    
    # Timestamp for the event
    timestamp = models.DateTimeField(auto_now_add=True)
    
    # Optional: Track the type of email (e.g., 'default', 'custom', 'bulk')
    email_type = models.CharField(max_length=50, blank=True)

    class Meta:
        ordering = ['-timestamp']
        verbose_name = "Email Log"
        verbose_name_plural = "Email Logs"
        
    def __str__(self):
        return f"[{self.get_status_display()}] to {self.user.email} on {self.timestamp.strftime('%Y-%m-%d %H:%M')}"    
