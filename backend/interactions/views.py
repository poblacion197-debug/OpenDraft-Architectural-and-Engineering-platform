from rest_framework import viewsets, permissions
from .models import Bookmark, Comment, Inquiry, Follow, Conversation, DirectMessage
from .serializers import BookmarkSerializer, CommentSerializer, InquirySerializer, ConversationSerializer, DirectMessageSerializer
from rest_framework.decorators import action

class BookmarkViewSet(viewsets.ModelViewSet):
    serializer_class = BookmarkSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Bookmark.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().order_by('-created_at')
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class InquiryViewSet(viewsets.ModelViewSet):
    serializer_class = InquirySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Inquiry.objects.filter(sender=user) | Inquiry.objects.filter(architect=user)

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from .models import Follow

User = get_user_model()

class ToggleFollowView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, user_id):
        try:
            user_to_follow = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

        if user_to_follow == request.user:
            return Response({"error": "You cannot follow yourself."}, status=status.HTTP_400_BAD_REQUEST)

        follow, created = Follow.objects.get_or_create(follower=request.user, following=user_to_follow)

        if not created:
            follow.delete()
            return Response({"status": "unfollowed"})
        
        return Response({"status": "followed"})

class ConversationViewSet(viewsets.ModelViewSet):
    serializer_class = ConversationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Conversation.objects.filter(participants=self.request.user).order_by('-updated_at')

    @action(detail=False, methods=['post'])
    def get_or_create_with_user(self, request):
        other_user_id = request.data.get('user_id')
        try:
            other_user = User.objects.get(id=other_user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)
        
        convs = Conversation.objects.filter(participants=request.user).filter(participants=other_user)
        if convs.exists():
            conv = convs.first()
        else:
            conv = Conversation.objects.create()
            conv.participants.add(request.user, other_user)
        
        return Response(ConversationSerializer(conv).data)

    @action(detail=True, methods=['post'])
    def send_message(self, request, pk=None):
        conv = self.get_object()
        text = request.data.get('text')
        if not text:
            return Response({"error": "Text is required."}, status=status.HTTP_400_BAD_REQUEST)
        
        msg = DirectMessage.objects.create(conversation=conv, sender=request.user, text=text)
        conv.save() # updates updated_at
        return Response(DirectMessageSerializer(msg).data)
