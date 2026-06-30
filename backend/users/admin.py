from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, ArchitectApplication

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ['email', 'username', 'role', 'is_verified', 'is_staff']
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('role', 'bio', 'profile_picture_url', 'is_verified')}),
    )

admin.site.register(CustomUser, CustomUserAdmin)

@admin.register(ArchitectApplication)
class ArchitectApplicationAdmin(admin.ModelAdmin):
    list_display = ('user', 'status', 'created_at')
    list_filter = ('status',)
    actions = ['approve_applications', 'reject_applications']

    def approve_applications(self, request, queryset):
        for app in queryset:
            app.status = 'approved'
            app.user.role = 'architect_pro'
            app.user.save()
            app.save()
    approve_applications.short_description = "Approve selected applications"

    def reject_applications(self, request, queryset):
        queryset.update(status='rejected')
    reject_applications.short_description = "Reject selected applications"
