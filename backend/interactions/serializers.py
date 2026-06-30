from rest_framework import serializers
from .models import Bookmark, Comment, Inquiry, Conversation, DirectMessage

class BookmarkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bookmark
        fields = '__all__'
        read_only_fields = ['user']

class CommentSerializer(serializers.ModelSerializer):
    user_name = serializers.ReadOnlyField(source='user.username')
    class Meta:
        model = Comment
        fields = '__all__'
        read_only_fields = ['user']

class InquirySerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')
    architect_name = serializers.ReadOnlyField(source='architect.username')
    class Meta:
        model = Inquiry
        fields = '__all__'
        read_only_fields = ['sender', 'status']

class DirectMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')
    class Meta:
        model = DirectMessage
        fields = '__all__'
        read_only_fields = ['sender', 'conversation']

class ConversationSerializer(serializers.ModelSerializer):
    messages = DirectMessageSerializer(many=True, read_only=True)
    participants_names = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = ['id', 'updated_at', 'created_at', 'participants', 'participants_names', 'messages']

    def get_participants_names(self, obj):
        return [p.username for p in obj.participants.all()]
