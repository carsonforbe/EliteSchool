# [file name]: progress/serializers.py
from rest_framework import serializers
from .models import CourseProgress, LessonProgress, BlockProgress, UserLearningStats


class BlockProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlockProgress
        fields = '__all__'
        read_only_fields = ('id', 'user', 'created_at')


class LessonProgressSerializer(serializers.ModelSerializer):
    lesson_title = serializers.CharField(source='lesson.title', read_only=True)
    lesson_duration = serializers.IntegerField(source='lesson.duration', read_only=True)
    lesson_difficulty = serializers.CharField(source='lesson.difficulty', read_only=True)

    class Meta:
        model = LessonProgress
        fields = '__all__'
        read_only_fields = ('id', 'user', 'started_at', 'course_progress')


class CourseProgressSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_icon = serializers.CharField(source='category.icon', read_only=True)
    category_color = serializers.CharField(source='category.color', read_only=True)
    lesson_progress = LessonProgressSerializer(many=True, read_only=True)

    class Meta:
        model = CourseProgress
        fields = '__all__'
        read_only_fields = ('id', 'user', 'enrolled_at', 'last_accessed')


class UserLearningStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserLearningStats
        fields = '__all__'
        read_only_fields = ('id', 'user', 'created_at', 'updated_at')


class ProgressOverviewSerializer(serializers.Serializer):
    total_courses_enrolled = serializers.IntegerField()
    total_courses_completed = serializers.IntegerField()
    total_lessons_completed = serializers.IntegerField()
    total_time_spent = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    average_quiz_score = serializers.DecimalField(max_digits=5, decimal_places=2)
    recent_activity = serializers.ListField(child=serializers.DictField())


class LearningActivitySerializer(serializers.Serializer):
    date = serializers.DateField()
    time_spent = serializers.IntegerField()
    lessons_completed = serializers.IntegerField()
    activity_type = serializers.CharField()