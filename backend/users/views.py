from allauth.socialaccount.providers.google.views import GoogleOAuth2Adapter
from allauth.socialaccount.providers.facebook.views import FacebookOAuth2Adapter
from dj_rest_auth.registration.views import SocialLoginView
from allauth.socialaccount.providers.oauth2.client import OAuth2Client

class GoogleLogin(SocialLoginView):
    adapter_class = GoogleOAuth2Adapter
    callback_url = 'http://localhost:5173/'
    client_class = OAuth2Client

class FacebookLogin(SocialLoginView):
    adapter_class = FacebookOAuth2Adapter

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from allauth.account.models import EmailAddress
from .models import OTPVerification

User = get_user_model()

class VerifyOTPView(APIView):
    def post(self, request):
        email = request.data.get('email')
        otp_code = request.data.get('otp_code')
        
        if not email or not otp_code:
            return Response({"error": "Email and OTP code are required"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            user = User.objects.get(email=email)
            otp_record = OTPVerification.objects.get(user=user)
        except (User.DoesNotExist, OTPVerification.DoesNotExist):
            return Response({"error": "Invalid email or OTP"}, status=status.HTTP_400_BAD_REQUEST)
            
        if otp_record.otp_code == str(otp_code):
            EmailAddress.objects.filter(user=user, email=email).update(verified=True)
            user.is_verified = True
            user.save()
            otp_record.delete()
            return Response({"success": "Email verified successfully"})
        else:
            return Response({"error": "Invalid OTP code"}, status=status.HTTP_400_BAD_REQUEST)

from rest_framework.permissions import IsAuthenticated
from .models import ArchitectApplication

class ApplyArchitectView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        if hasattr(user, 'architect_application'):
            return Response({"error": "Application already submitted."}, status=status.HTTP_400_BAD_REQUEST)

        portfolio_link = request.data.get('portfolio_link')
        description = request.data.get('description')

        if not description:
            return Response({"error": "Description is required."}, status=status.HTTP_400_BAD_REQUEST)

        ArchitectApplication.objects.create(
            user=user,
            portfolio_link=portfolio_link,
            description=description
        )

        return Response({"success": "Application submitted successfully. Waiting for admin approval."})

from rest_framework.generics import RetrieveAPIView
from .serializers import UserProfileSerializer

class UserProfileView(RetrieveAPIView):
    queryset = User.objects.all()
    serializer_class = UserProfileSerializer
    lookup_field = 'username'

from rest_framework.permissions import IsAdminUser

class AdminArchitectApplicationsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        apps = ArchitectApplication.objects.filter(status='pending')
        data = [{
            'id': app.id,
            'user': app.user.username,
            'portfolio_link': app.portfolio_link,
            'description': app.description,
            'created_at': app.created_at
        } for app in apps]
        return Response(data)

    def post(self, request):
        app_id = request.data.get('application_id')
        action = request.data.get('action') # 'approve_pro', 'approve_student', 'reject'
        
        try:
            app = ArchitectApplication.objects.get(id=app_id, status='pending')
        except ArchitectApplication.DoesNotExist:
            return Response({"error": "Application not found"}, status=404)

        if action == 'approve_pro':
            app.status = 'approved'
            app.user.role = 'architect_pro'
            app.user.save()
        elif action == 'approve_student':
            app.status = 'approved'
            app.user.role = 'architect_student'
            app.user.save()
        elif action == 'reject':
            app.status = 'rejected'
        else:
            return Response({"error": "Invalid action"}, status=400)

        app.save()
        return Response({"success": f"Application {action} successfully"})

