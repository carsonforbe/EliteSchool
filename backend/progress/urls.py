# [file name]: progress/urls.py
from django.urls import path
from . import views

urlpatterns = [
    # Progress overview
    path('overview/', views.get_user_progress_overview, name='progress-overview'),
    path('activity/<int:days>/', views.get_learning_activity, name='learning-activity'),
    
    # Course progress
    path('courses/', views.get_user_courses_progress, name='user-courses-progress'),
    path('courses/list/', views.CourseProgressListView.as_view(), name='course-progress-list'),
    path('courses/<uuid:category_id>/', views.get_course_progress, name='course-progress'),
    
    # Lesson progress
    path('lessons/', views.LessonProgressListView.as_view(), name='lesson-progress-list'),
    path('lessons/<str:lesson_slug>/', views.get_lesson_progress, name='lesson-progress'),
    path('lessons/<str:lesson_slug>/start/', views.start_lesson, name='start-lesson'),
    path('lessons/<str:lesson_slug>/complete/', views.complete_lesson, name='complete-lesson'),
    path('lessons/<str:lesson_slug>/time/', views.update_lesson_time, name='update-lesson-time'),
    path('lessons/<str:lesson_slug>/blocks/', views.update_block_progress, name='update-block-progress'),
]