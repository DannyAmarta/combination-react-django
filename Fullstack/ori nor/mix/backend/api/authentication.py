import jwt
from rest_framework import authentication, exceptions
from django.conf import settings
from django.contrib.auth import get_user_model

User = get_user_model()

class JWTAuthentication(authentication.BaseAuthentication):
    """
    Custom JWT authentication for DRF using PyJWT
    """
    def authenticate(self, request):
        auth_header = request.headers.get("Authorization")
        if not auth_header:
            return None  # No token provided, DRF moves to next auth class

        if not auth_header.startswith("Bearer "):
            raise exceptions.AuthenticationFailed("Invalid Authorization header")

        token = auth_header.split(" ")[1]

        try:
            # Decode the JWT using your secret and algorithm
            payload = jwt.decode(
                token,
                settings.JWT_SECRET,
                algorithms=[settings.JWT_ALGORITHM]
            )
        except jwt.ExpiredSignatureError:
            raise exceptions.AuthenticationFailed("Token has expired")
        except jwt.InvalidTokenError:
            raise exceptions.AuthenticationFailed("Invalid token")

        try:
            # Retrieve the user from payload (you can use email, id, etc.)
            user = User.objects.get(email=payload.get("email"))
        except User.DoesNotExist:
            raise exceptions.AuthenticationFailed("User not found")

        return (user, None)  # DRF sets request.user to this user
