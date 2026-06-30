from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter

from portfolios.views import ProjectViewSet, TagViewSet, ProjectImageViewSet
from interactions.views import BookmarkViewSet, CommentViewSet, InquiryViewSet, ToggleFollowView, ConversationViewSet
from users.views import GoogleLogin, FacebookLogin, VerifyOTPView, ApplyArchitectView, UserProfileView, AdminArchitectApplicationsView

router = DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'tags', TagViewSet)
router.register(r'project-images', ProjectImageViewSet)
router.register(r'bookmarks', BookmarkViewSet, basename='bookmark')
router.register(r'comments', CommentViewSet)
router.register(r'inquiries', InquiryViewSet, basename='inquiry')
router.register(r'conversations', ConversationViewSet, basename='conversation')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),
    path('api/auth/verify-otp/', VerifyOTPView.as_view(), name='verify_otp'),
    path('api/users/apply-architect/', ApplyArchitectView.as_view(), name='apply_architect'),
    path('api/users/profile/<str:username>/', UserProfileView.as_view(), name='user_profile'),
    path('api/admin/applications/', AdminArchitectApplicationsView.as_view(), name='admin_applications'),
    path('api/auth/google/', GoogleLogin.as_view(), name='google_login'),
    path('api/auth/facebook/', FacebookLogin.as_view(), name='facebook_login'),
    path('api/', include(router.urls)),
    path('api/users/<int:user_id>/follow/', ToggleFollowView.as_view(), name='toggle_follow'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
