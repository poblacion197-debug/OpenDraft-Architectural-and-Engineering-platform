from django.contrib import admin

# Register your models here.
from .models import Bookmark, Comment, Inquiry, Follow, Conversation, DirectMessage

admin.site.register(Bookmark)
admin.site.register(Follow)
admin.site.register(Conversation)
admin.site.register(DirectMessage)
