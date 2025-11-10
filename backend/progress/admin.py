# [file name]: progress/admin.py
from django.contrib import admin
from .models import CourseProgress, LessonProgress, BlockProgress, UserLearningStats


@admin.register(CourseProgress)
class CourseProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'category', 'progress_percentage', 'is_completed', 'last_accessed']
    list_filter = ['is_completed', 'category', 'last_accessed']
    search_fields = ['user__username', 'category__name']
    readonly_fields = ['enrolled_at', 'last_accessed']


@admin.register(LessonProgress)
class LessonProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'lesson', 'is_completed', 'time_spent', 'score', 'last_accessed']
    list_filter = ['is_completed', 'lesson__category', 'started_at']
    search_fields = ['user__username', 'lesson__title']
    readonly_fields = ['started_at', 'last_accessed']


@admin.register(BlockProgress)
class BlockProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'block_type', 'is_completed', 'time_spent']
    list_filter = ['block_type', 'is_completed']
    search_fields = ['user__username', 'block_id']
    readonly_fields = ['completed_at']


@admin.register(UserLearningStats)
class UserLearningStatsAdmin(admin.ModelAdmin):
    list_display = ['user', 'total_courses_completed', 'total_lessons_completed', 'current_streak']
    readonly_fields = ['created_at', 'updated_at']