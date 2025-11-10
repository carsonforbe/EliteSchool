from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.register_user, name='signup'),
    path('login/', views.login_user, name='login'),
    path('logout/', views.logout_user, name='logout'),
    path('me/', views.get_current_user, name='current_user'),
    path('me/update/', views.update_user_profile, name='update_user'),
    path('me/stats/', views.user_stats, name='user_stats'),
]