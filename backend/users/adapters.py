import random
from allauth.account.adapter import DefaultAccountAdapter
from django.core.mail import EmailMessage
from .models import OTPVerification

class CustomAccountAdapter(DefaultAccountAdapter):
    def send_confirmation_mail(self, request, emailconfirmation, signup):
        user = emailconfirmation.email_address.user
        otp_code = str(random.randint(100000, 999999))
        
        OTPVerification.objects.update_or_create(
            user=user,
            defaults={'otp_code': otp_code}
        )
        
        subject = "OpenDraft Verification Code"
        message = f"Hello {user.username},\n\nYour 6-digit verification code is: {otp_code}\n\nPlease enter this code to complete your registration.\n\nWelcome to OpenDraft!"
        
        msg = EmailMessage(subject, message, 'noreply@opendraft.com', [emailconfirmation.email_address.email])
        msg.send()
