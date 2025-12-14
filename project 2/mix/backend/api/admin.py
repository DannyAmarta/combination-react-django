from django.contrib import admin
from .models import MyUser, Calendars, CalendarStatus, Themes, ActiveTheme, Profile, Experience, Education, Channel, Message, EmailLog
# Register your models here.

# admin.site.register(MyUser)
admin.site.register(Calendars)
admin.site.register(CalendarStatus)
admin.site.register(Themes)
admin.site.register(ActiveTheme)
# admin.site.register(Profile)
admin.site.register(Experience)
admin.site.register(Education)
admin.site.register(Channel)
admin.site.register(Message)

# @admin.register(MyUser)
# class MyUserAdmin(admin.ModelAdmin):
#     list_display = ["email", "username", "date_of_birth", "is_staff", "is_active"]
#     search_fields = ["email", "username"]

from django.urls import path
from django.shortcuts import redirect, render
from django.contrib import messages
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.utils.html import format_html

from django.http import HttpResponse, HttpResponseRedirect
from django.urls import reverse
from django.db.models import QuerySet
from django.contrib import admin
# Add this new import:
from django.contrib.admin import helpers
from django.contrib.admin import StackedInline, TabularInline

# ---------------------------------------------
# INLINE CLASSES
# ---------------------------------------------

# 1. Profile Inline (One-to-One relationship)


# # 2. Experience Inline (Foreign Key - many experiences per user/profile)
# # We use TabularInline for repeating list items (like work history).
# class ExperienceInline(TabularInline):
#     model = Experience
#     fk_name = "profile"
#     extra = 1
#     verbose_name_plural = "Education"

#     fields = ("company", "position", "duration")

# # 3. Education Inline (Foreign Key - many education entries per user/profile)
# # We also use TabularInline for repeating list items.
# class EducationInline(TabularInline):
#     model = Education
#     fk_name = "profile"
#     extra = 1
#     verbose_name_plural = "Experience"

#     fields = ("institution", "degree", "year")
class ExperienceInline(admin.TabularInline):
    model = Experience
    extra = 1

class EducationInline(admin.TabularInline):
    model = Education
    extra = 1

# # We use StackedInline for the main profile details.
# class ProfileInline(admin.StackedInline):
#     model = Profile
#     fk_name = 'user'
#     min_num = 1
#     max_num = 1
#     can_delete = False
#     extra = 0

#     verbose_name_plural = "Profile"

#     fieldsets = (
#         ("Basic Information", {
#             "fields": ("firstName", "lastName", "email", "phone"),
#         }),
#         ("Professional Info", {
#             "fields": ("role", "location", "skill"),
#         }),
#         ("System Flags", {
#             "fields": ("is_creatted",),
#             "classes": ("collapse",),
#         }),
#     )

#     filter_horizontal = ("skill",)
#     # # --- ✨ NEW: NEST THE GRANDCHILDREN IN HERE! ✨ ---
#     inlines = [
#         ExperienceInline, # <-- Add Experience and Education Inlines here
#         EducationInline,  # <-- They are now children of ProfileInline
#     ]
#     # # --------------------------------------------------


class MyUserAdmin(admin.ModelAdmin):
    list_display = (
        "email",
        "username",
        "is_active",
        "send_default_email_button",
        "send_custom_email_button",
        "last_email_status_badge", # status
    )
    search_fields = ("email", "username")
    ordering = ("email",)
    
    fieldsets = (
        ("User Account", {
            "fields": (
                "email",
                "username",
                "password",
            )
        }),
        ("Permissions", {
            "fields": (
                "is_active",
                "is_staff",
                "is_superuser",
                "groups",
                "user_permissions",
            ),
            "classes": ("collapse",),
        }),
        ("Important Dates", {
            "fields": ("last_login", "date_joined"),
            "classes": ("collapse",),
        }),
    )

    readonly_fields = ("last_login", "date_joined")

    # inlines = [
    #     ProfileInline,
    #     # ExperienceInline,
    #     # EducationInline,
    # ]

    # change_list_template = "myuser_changelist_with_modal.html"
    # --- ACTIONS: Only include the custom bulk action ---
    actions = ['start_bulk_custom_email'] 
    
    # ---------------------------------------------
    # NEW: Action to initiate the redirect to the custom form page
    # ---------------------------------------------
    def start_bulk_custom_email(self, request, queryset: QuerySet):
        """
        Gathers selected user IDs and redirects to a dedicated bulk custom email form URL.
        """
        # Get the IDs of the selected users
        selected_ids = request.POST.getlist(helpers.ACTION_CHECKBOX_NAME)

        # Encode the IDs into a comma-separated string for the URL
        user_id_string = ",".join(selected_ids)
        
        # Build the redirect URL: /admin/app/myuser/bulk-custom-email/
        url_name = "admin:myuser_bulk_custom_email_form"
        redirect_url = reverse(url_name)
        
        # Append the selected IDs as a query parameter
        return HttpResponseRedirect(f"{redirect_url}?ids={user_id_string}")

    start_bulk_custom_email.short_description = "Send custom email to selected users"
    # ---------------------------
    # Custom URLs (TWO endpoints)
    # ---------------------------
    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            # path( ini tanpa modal 
            #     "<int:user_id>/send-default-email/confirm/", # NEW CONFIRMATION PATH
            #     self.admin_site.admin_view(self.default_email_confirm_view),
            #     name="myuser_default_email_confirm",
            # ),
            path(
                "<int:user_id>/send-default-email/",
                self.admin_site.admin_view(self.send_default_email),
                # self.admin_site.admin_view(self.default_email_confirm_view),
                name="myuser_send_default_email",
            ),
            path(
                "<int:user_id>/send-custom-email/",
                self.admin_site.admin_view(self.send_custom_email),
                name="myuser_send_custom_email",
            ),
            path(
                "<int:user_id>/preview-email/",
                self.admin_site.admin_view(self.preview_custom_email),
                name="myuser_preview_email",
            ),
            path(
                "bulk-custom-email/",
                self.admin_site.admin_view(self.bulk_custom_email_form_view),
                name="myuser_bulk_custom_email_form",
            ),
        ]
        return custom_urls + urls
    # ===========================
    # 1️⃣ DEFAULT EMAIL CONFIRMATION VIEW (The "Popup")
    # ===========================



    # tanpa modal

    # def default_email_confirm_view(self, request, user_id):
    #     user = MyUser.objects.get(pk=user_id)
        
    #     # 1. Handle POST Request (Confirmation Received - Execute Email)
    #     if request.method == 'POST':
    #         return self._execute_default_email(request, user)

    #     # 2. Handle GET Request (Display Confirmation Popup)
    #     context = self.admin_site.each_context(request)
    #     context.update({
    #         'title': "Confirm Quick Email Send",
    #         'user': user,
    #         'is_popup': True, # This context flag helps Django templates render the popup frame
    #         'confirmation_message': f"Are you sure you want to send the DEFAULT email to {user.email}?",
    #         # The form will post back to this same URL, which hits the 'POST' block above
    #         'action_url': reverse("admin:myuser_send_default_email", args=[user.pk]),
    #         'opts': self.model._meta, # Needed for admin template context
    #     })

    #     # Render the custom template located in 'templates/admin/default_email_confirm.html'
    #     return render(request, "default_email_confirm.html", context)


    # ===========================
    # HELPER: Executes the email sending logic
    # ===========================
    def _execute_default_email(self, request, user):
        subject = "Admin Notification"
        html = f"<p>Hello {user.email}, this is a default admin email.</p>"
        text = f"Hello {user.email}, this is a default admin email."

        try:
            msg = EmailMultiAlternatives(
                subject=subject, body=text, from_email="noreply@example.com", to=[user.email],
            )
            msg.attach_alternative(html, "text/html")
            msg.send()
            
            # Log SUCCESS
            EmailLog.objects.create(user=user, subject=subject, status='S', email_type='default')
            messages.success(request, f"Default email sent to {user.email}")
            
        except Exception as e:
            # Log FAILURE
            EmailLog.objects.create(user=user, subject=subject, status='F', error_message=str(e), email_type='default')
            messages.error(request, f"Failed to send default email to {user.email}: {e}")
        
        # KEY STEP: Close the popup window and refresh the parent page using JavaScript
        # This is what makes it feel like a Django admin action popup.
        return HttpResponse('<script type="text/javascript">window.close(); opener.location.reload(true);</script>')
    # ---------------------------------------------
    # NEW: Dedicated Bulk Form and Processing View
    # ---------------------------------------------
    def bulk_custom_email_form_view(self, request):
        # 1. Get user IDs from the URL query parameter (GET or POST)
        # Use request.GET for initial load, request.POST for form submission
        user_id_string = request.GET.get('ids') or request.POST.get('user_ids')
        
        if not user_id_string:
            messages.error(request, "No users selected for the bulk action.")
            return redirect("admin:api_myuser_changelist")

        user_ids = [int(i) for i in user_id_string.split(',') if i.isdigit()]
        queryset = MyUser.objects.filter(pk__in=user_ids)
        
        if not queryset.exists():
            messages.error(request, "Selected users not found.")
            return redirect("admin:api_myuser_changelist")


        if request.method == "POST":
            # 2. Handle POST Request (Send Emails)
            subject = request.POST.get("subject")
            message = request.POST.get("message")

            if not subject or not message:
                messages.error(request, "Subject and message are required.")
                # Redirect back to the form, preserving the IDs
                return redirect(f"{request.path}?ids={user_id_string}")

            emails_sent = 0
            for user in queryset:
                try:
                    # Uses the same context and template rendering as your single-user view
                    context = {
                        "user": user, 
                        "subject": subject,
                        "message": message,
                    }
                    html_body = render_to_string("templatesCustom.html", context)
                    text_body = strip_tags(html_body)

                    msg = EmailMultiAlternatives(
                        subject=subject,
                        body=text_body,
                        from_email="noreply@example.com",
                        to=[user.email],
                    )
                    msg.attach_alternative(html_body, "text/html")
                    msg.send()
                    # Log SUCCESS
                    EmailLog.objects.create(
                        user=user, subject=subject, status='S', email_type='bulk_custom'
                    )
                    emails_sent += 1
                except Exception as e:
                    # In a real app, you would log this error
                    # Log FAILURE
                    EmailLog.objects.create(
                        user=user, subject=subject, status='F', error_message=str(e), email_type='bulk_custom'
                    )
                    print(f"Failed to send bulk custom email to {user.email}: {e}")
            
            messages.success(request, f"Successfully sent custom emails to **{emails_sent}** users.")
            return redirect("admin:api_myuser_changelist")


        # 3. Handle GET Request (Display Form)
        context = self.admin_site.each_context(request)
        context.update({
            "title": f"Send Bulk Custom Email to {queryset.count()} Users",
            "queryset": queryset,
            "user_ids": user_id_string, # Pass IDs to be preserved in the POST
            # Use the existing preview URL, but pass the IDs as a query parameter
            "preview_url": reverse("admin:myuser_preview_email", args=[queryset.first().pk]) if queryset.first() else "#",
            "is_bulk": True # Flag to adjust template logic if needed
        })
        # You need to create this template file (bulk_email_form_template.html)
        return render(request, "bulk_email_form_template.html", context)
    # ===========================
    # 1️⃣ DEFAULT EMAIL (INSTANT) (UPDATED TO LOG)
    # ===========================
    def send_default_email(self, request, user_id):
        user = MyUser.objects.get(pk=user_id)
        subject = "Admin Notification"
        html = f"<p>Hello {user.email}, this is a default admin email.</p>"
        text = f"Hello {user.email}, this is a default admin email."

        try:
            msg = EmailMultiAlternatives(
                subject=subject, body=text, from_email="noreply@example.com", to=[user.email],
            )
            msg.attach_alternative(html, "text/html")
            msg.send()
            
            # Log SUCCESS
            EmailLog.objects.create(user=user, subject=subject, status='S', email_type='default')
            messages.success(request, f"Default email sent to {user.email}")
            
        except Exception as e:
            # Log FAILURE
            EmailLog.objects.create(user=user, subject=subject, status='F', error_message=str(e), email_type='default')
            messages.error(request, f"Failed to send default email to {user.email}: {e}")

        return redirect(f"/admin/api/myuser/{user_id}/change/")

    # ===========================
    # 2️⃣ CUSTOM EMAIL (FORM) (UPDATED TO LOG)
    # ===========================
    def send_custom_email(self, request, user_id):
        user = MyUser.objects.get(pk=user_id)

        if request.method == "POST":
            subject = request.POST.get("subject")
            message = request.POST.get("message")

            if not subject or not message:
                messages.error(request, "Subject and message are required.")
                return redirect(request.path)

            context = {"user": user, "subject": subject, "message": message,}
            html_body = render_to_string("templatesCustom.html", context)
            text_body = strip_tags(html_body)

            try:
                msg = EmailMultiAlternatives(
                    subject=subject, body=text_body, from_email="noreply@example.com", to=[user.email],
                )
                msg.attach_alternative(html_body, "text/html")
                msg.send()
                
                # Log SUCCESS
                EmailLog.objects.create(user=user, subject=subject, status='S', email_type='custom')
                messages.success(request, f"Custom email sent to {user.email}")
                
            except Exception as e:
                # Log FAILURE
                EmailLog.objects.create(user=user, subject=subject, status='F', error_message=str(e), email_type='custom')
                messages.error(request, f"Failed to send custom email to {user.email}: {e}")

            return redirect(f"/admin/api/myuser/{user_id}/change/")

        return render(
            request,
            "email_custom.html",
            {"user": user, "title": "Send Custom Email", "preview_url": f"/admin/api/myuser/{user.id}/preview-email/",},
        )

    # ===========================
    # NEW: Email Status Badge Method
    # ===========================
    def last_email_status_badge(self, obj):
        try:
            # We assume a reverse relation on MyUser named 'email_logs' is configured
            latest_log = obj.email_logs.latest('timestamp') 
        except EmailLog.DoesNotExist:
            return format_html('<span style="color:#999;font-weight:bold;">No Data</span>')

        status = latest_log.status
        subject = latest_log.subject
        timestamp_str = latest_log.timestamp.strftime('%Y-%m-%d %H:%M')
        
        if status == 'S':
            color = '#388E3C' # Green
            icon = '🟢 Sent'
            title = f"Sent: {subject} ({timestamp_str})"
        elif status == 'F':
            color = '#D32F2F' # Red
            icon = '🔴 Failed'
            # Display truncated error message on hover
            error_preview = latest_log.error_message[:50] + '...' if latest_log.error_message else 'No Error Details.'
            title = f"Failed: {subject} ({timestamp_str}). Error: {error_preview}" 
        else: # Should ideally not happen if only S and F are used for sending status
            color = '#FFA000' 
            icon = '🟡 Status Unknown'
            title = f"Status Unknown: {subject} ({timestamp_str})"
            
        return format_html(
            '<span title="{}" style="color:{};font-weight:bold;">{}</span>',
            title,
            color,
            icon
        )

    last_email_status_badge.short_description = "Email Status"
    # Allows sorting the admin list by the timestamp of the last email
    last_email_status_badge.admin_order_field = '-email_logs__timestamp' 

    # ===========================
    # BUTTONS and Preview (No change)
    # ===========================
    def send_default_email_button(self, obj):
        # We need the full URL and the user's email to pass to the modal script
        url = reverse('admin:myuser_send_default_email', args=[obj.pk])
        
        return format_html(
            # Add a unique class (send-default-email) and store the necessary data attributes
            '<a class="button send-default-email" data-url="{}" data-email="{}" '
            'style="background:#d32f2f;color:white;padding:6px 10px;'
            'border-radius:4px;text-decoration:none;font-weight:600; cursor: pointer;">Quick Send</a>',
            url,
            obj.email
        )
    #ini tanpa modal js
        # url = reverse("admin:myuser_default_email_confirm", args=[obj.pk])
        # return format_html(
        #     '<a class="button" '
        #     'style="background:#d32f2f;color:white;padding:6px 10px;'
        #     'border-radius:4px;text-decoration:none;font-weight:600;" '
        #     'href="{}?_popup=1" target="_blank">'
        #     'Quick Send</a>',
        #     url
        # )
    send_default_email_button.short_description = "Quick Email"

    # Add the template for the changelist
    # change_list_template = "myuser_changelist_with_modal.html"




    # def send_default_email_button(self, obj):
    #     # Now links to the confirmation view and opens in a new window/tab
    #     return format_html(
    #         '<a style="background:#d32f2f;color:white;padding:6px 10px;'
    #         'border-radius:4px;text-decoration:none;font-weight:600;" '
    #         # Use ?_popup=1 query parameter to ensure Django includes popup-related CSS/JS
    #         'href="{}/send-default-email/?_popup=1" target="_blank">Quick Send</a>', 
    #         obj.id
    #     )
    # send_default_email_button.short_description = "Quick Email"



    # def send_default_email_button(self, obj):
    #     confirmation_message = "Are you sure you want to send the **DEFAULT** email to {}? This action is instant.".format(obj.email)
    #     # ... (Existing code) ...
    #     return format_html(
    #         '<a style="background:#d32f2f;color:white;padding:6px 10px;'
    #         'border-radius:4px;text-decoration:none;font-weight:600;" '
    #         # INJECTION POINT: using {1} for confirmation_message and {0} for obj.id
    #         'href="{0}/send-default-email/" onclick="return confirm(\'{1}\');">Quick Send</a>', 
    #         obj.id, confirmation_message
    #         )
    # send_default_email_button.short_description = "Quick Email"
    

    def send_custom_email_button(self, obj):
        # ... (Existing code) ...
        return format_html(
            '<a style="background:#1976d2;color:white;padding:6px 10px;'
            'border-radius:4px;text-decoration:none;font-weight:600;" '
            'href="{}/send-custom-email/">Custom</a>', obj.id)
    send_custom_email_button.short_description = "Custom Email"

    def preview_custom_email(self, request, user_id):
        # ... (Existing code) ...
        user = MyUser.objects.get(pk=user_id)
        subject = request.GET.get("subject", "Email Preview")
        message = request.GET.get("message", "Your email content will appear here.")
        context = {"user": user, "subject": subject, "message": message}
        html_body = render_to_string("templatesCustom.html", context)
        return render(request, "emailPreview.html", {"html_body": html_body, "title": subject})

    def profile_link(self, obj):
        if hasattr(obj, "profile"):
            url = reverse("admin:api_profile_change", args=[obj.profile.id])
            return format_html('<a href="{}">View Profile</a>', url)
        return "—"

    profile_link.short_description = "Profile"

    def changelist_view(self, request, extra_context=None):
        from django.utils import timezone
        from datetime import timedelta
        from django.db.models import Count
        from django.db.models.functions import TruncDate

        today = timezone.localdate()
        start_date = today - timedelta(days=6)

        messages_chart = (
            Message.objects
            .filter(timestamp__date__gte=start_date)
            .annotate(day=TruncDate("timestamp"))
            .values("day")
            .annotate(count=Count("id"))
            .order_by("day")
        )

        emails_chart = (
            EmailLog.objects
            .filter(status="S", timestamp__date__gte=start_date)
            .annotate(day=TruncDate("timestamp"))
            .values("day")
            .annotate(count=Count("id"))
            .order_by("day")
        )

        extra_context = extra_context or {}
        extra_context["analytics"] = {
            "total_users": MyUser.objects.count(),
            "active_users": MyUser.objects.filter(is_active=True).count(),
            "messages_today": Message.objects.filter(timestamp__date=today).count(),
            "emails_today": EmailLog.objects.filter(status="S", timestamp__date=today).count(),
            "appointments_today": Calendars.objects.filter(start=today).count(),
            "active_appointments": Calendars.objects.filter(
                start__lte=today, end__gte=today
            ).count(),
            "messages_chart": [
                {"day": m["day"].strftime("%Y-%m-%d"), "count": m["count"]}
                for m in messages_chart
            ],
            "emails_chart": [
                {"day": e["day"].strftime("%Y-%m-%d"), "count": e["count"]}
                for e in emails_chart
            ],
        }

        return super().changelist_view(request, extra_context=extra_context)

    # change_list_template = "myuser_activity.html"
    # change_list_template = "changelist.html"
    change_list_template = "myuser_changelist_with_modal.html"


admin.site.register(MyUser, MyUserAdmin)
admin.site.register(EmailLog)

class ProfileAdmin(admin.ModelAdmin):
    list_display = ('email', 'firstName', 'lastName', 'role', 'location', 'send_email_button')
    inlines = [ExperienceInline, EducationInline]
    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path(
                '<int:profile_id>/send-email/',
                self.admin_site.admin_view(self.send_email_view),
                name='send_manual_email_profile',
            ),
        ]
        return custom_urls + urls

    def send_email_view(self, request, profile_id):
        profile = Profile.objects.get(pk=profile_id)

        context = {
            "email": profile.email,
            "name": f"{profile.firstName} {profile.lastName}".strip(),
        }

        html = render_to_string("email.html", context)
        text = strip_tags(html)

        try:
            msg = EmailMultiAlternatives(
                subject="Manual Email from Admin",
                body=text,
                from_email="noreply@example.com",
                to=[profile.email],
            )
            msg.attach_alternative(html, "text/html")
            msg.send()

            # ✅ LOG IT
            EmailLog.objects.create(
                user=profile.user,          # IMPORTANT
                subject="Manual Email from Admin",
                status="S",
                email_type="profile_manual"
            )

            messages.success(request, f"Email sent to {profile.email}")

        except Exception as e:
            EmailLog.objects.create(
                user=profile.user,
                subject="Manual Email from Admin",
                status="F",
                error_message=str(e),
                email_type="profile_manual"
            )
            messages.error(request, f"Failed to send email: {e}")

        return redirect(f"/admin/api/profile/{profile_id}/change/")


    def send_email_button(self, obj):
        url = reverse("admin:send_manual_email_profile", args=[obj.id])
        return format_html(
            '<a class="button send-profile-email" '
            'data-url="{}" data-email="{}" '
            'style="background:red;color:white;padding:6px 12px;'
            'border-radius:4px;text-decoration:none;font-weight:600;cursor:pointer;">'
            'Send Email</a>',
            url,
            obj.email
        )


    send_email_button.short_description = "Send Email"
    change_list_template = "modal.html"

admin.site.register(Profile, ProfileAdmin)

