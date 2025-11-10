from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Sum, Count, Avg, Q
from datetime import timedelta
from .models import CourseProgress, LessonProgress, BlockProgress, UserLearningStats
from .serializers import (
    CourseProgressSerializer,
    LessonProgressSerializer,
    BlockProgressSerializer,
    UserLearningStatsSerializer,
    ProgressOverviewSerializer,
    LearningActivitySerializer
)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_progress_overview(request):
    """
    Get comprehensive progress overview for the authenticated user
    """
    user = request.user
    
    # Get or create user learning stats
    stats, created = UserLearningStats.objects.get_or_create(user=user)
    
    # Calculate current streak
    today = timezone.now().date()
    current_streak = 0
    date_to_check = today
    
    while True:
        has_activity = LessonProgress.objects.filter(
            user=user,
            last_accessed__date=date_to_check
        ).exists()
        
        if has_activity:
            current_streak += 1
            date_to_check -= timedelta(days=1)
        else:
            break
    
    stats.current_streak = current_streak
    if current_streak > stats.longest_streak:
        stats.longest_streak = current_streak
    stats.save()
    
    # Recent activity (last 7 days)
    recent_activity = []
    for i in range(7):
        date = today - timedelta(days=i)
        day_activity = LessonProgress.objects.filter(
            user=user,
            last_accessed__date=date
        ).aggregate(
            time_spent=Sum('time_spent'),
            lessons_completed=Count('id', filter=Q(is_completed=True))
        )
        
        recent_activity.append({
            'date': date,
            'time_spent': day_activity['time_spent'] or 0,
            'lessons_completed': day_activity['lessons_completed'] or 0,
            'activity_type': 'learning' if day_activity['time_spent'] else 'none'
        })
    
    overview_data = {
        'total_courses_enrolled': stats.total_courses_enrolled,
        'total_courses_completed': stats.total_courses_completed,
        'total_lessons_completed': stats.total_lessons_completed,
        'total_time_spent': stats.total_time_spent,
        'current_streak': stats.current_streak,
        'longest_streak': stats.longest_streak,
        'average_quiz_score': stats.average_quiz_score,
        'recent_activity': recent_activity
    }
    
    serializer = ProgressOverviewSerializer(overview_data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_course_progress(request, category_id):
    """
    Get detailed progress for a specific course
    """
    try:
        course_progress = CourseProgress.objects.get(
            user=request.user,
            category_id=category_id
        )
        serializer = CourseProgressSerializer(course_progress)
        return Response(serializer.data)
    except CourseProgress.DoesNotExist:
        return Response(
            {"error": "Course progress not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_lesson_progress(request, lesson_slug):
    """
    Get progress for a specific lesson
    """
    try:
        lesson_progress = LessonProgress.objects.get(
            user=request.user,
            lesson__slug=lesson_slug
        )
        serializer = LessonProgressSerializer(lesson_progress)
        return Response(serializer.data)
    except LessonProgress.DoesNotExist:
        return Response(
            {"error": "Lesson progress not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_lesson(request, lesson_slug):
    """
    Start a lesson - create lesson progress record
    """
    try:
        from lessons.models import Lesson  # Import from your lessons app
        
        lesson = Lesson.objects.get(slug=lesson_slug)
        course_progress = CourseProgress.objects.filter(
            user=request.user,
            category=lesson.category
        ).first()
        
        # Create or get lesson progress
        lesson_progress, created = LessonProgress.objects.get_or_create(
            user=request.user,
            lesson=lesson,
            defaults={
                'course_progress': course_progress,
                'started_at': timezone.now()
            }
        )
        
        if created:
            lesson_progress.attempts += 1
            lesson_progress.save()
        
        serializer = LessonProgressSerializer(lesson_progress)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        
    except Lesson.DoesNotExist:
        return Response(
            {"error": "Lesson not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def complete_lesson(request, lesson_slug):
    """
    Mark a lesson as completed
    """
    try:
        lesson_progress = LessonProgress.objects.get(
            user=request.user,
            lesson__slug=lesson_slug
        )
        
        if not lesson_progress.is_completed:
            lesson_progress.is_completed = True
            lesson_progress.completed_at = timezone.now()
            lesson_progress.save()
            
            # Update user stats
            stats, created = UserLearningStats.objects.get_or_create(user=request.user)
            stats.total_lessons_completed += 1
            stats.save()
        
        serializer = LessonProgressSerializer(lesson_progress)
        return Response(serializer.data)
        
    except LessonProgress.DoesNotExist:
        return Response(
            {"error": "Lesson progress not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_lesson_time(request, lesson_slug):
    """
    Update time spent on a lesson
    """
    try:
        time_spent = request.data.get('time_spent', 0)
        
        lesson_progress = LessonProgress.objects.get(
            user=request.user,
            lesson__slug=lesson_slug
        )
        
        lesson_progress.time_spent += int(time_spent)
        lesson_progress.last_accessed = timezone.now()
        lesson_progress.save()
        
        # Update course progress total time
        if lesson_progress.course_progress:
            course_progress = lesson_progress.course_progress
            course_progress.time_spent += int(time_spent)
            course_progress.save()
        
        # Update user stats
        stats, created = UserLearningStats.objects.get_or_create(user=request.user)
        stats.total_time_spent += int(time_spent)
        stats.last_learning_activity = timezone.now()
        stats.save()
        
        return Response({"message": "Time updated successfully"})
        
    except LessonProgress.DoesNotExist:
        return Response(
            {"error": "Lesson progress not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_block_progress(request, lesson_slug):
    """
    Update progress for a specific content block
    """
    try:
        block_type = request.data.get('block_type')
        block_id = request.data.get('block_id')
        is_completed = request.data.get('is_completed', False)
        time_spent = request.data.get('time_spent', 0)
        data = request.data.get('data', {})
        
        lesson_progress = LessonProgress.objects.get(
            user=request.user,
            lesson__slug=lesson_slug
        )
        
        block_progress, created = BlockProgress.objects.get_or_create(
            user=request.user,
            lesson_progress=lesson_progress,
            block_id=block_id,
            defaults={
                'block_type': block_type,
                'content_type': f'lessons.{block_type.capitalize()}Block',
                'is_completed': is_completed,
                'time_spent': time_spent,
                'data': data
            }
        )
        
        if not created:
            block_progress.is_completed = is_completed
            block_progress.time_spent += int(time_spent)
            block_progress.data = data
            if is_completed and not block_progress.completed_at:
                block_progress.completed_at = timezone.now()
            block_progress.save()
        
        serializer = BlockProgressSerializer(block_progress)
        return Response(serializer.data)
        
    except LessonProgress.DoesNotExist:
        return Response(
            {"error": "Lesson progress not found"}, 
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_courses_progress(request):
    """
    Get progress for all enrolled courses
    """
    course_progress = CourseProgress.objects.filter(user=request.user)
    serializer = CourseProgressSerializer(course_progress, many=True)
    return Response(serializer.data)


class CourseProgressListView(generics.ListAPIView):
    serializer_class = CourseProgressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CourseProgress.objects.filter(user=self.request.user)


class LessonProgressListView(generics.ListAPIView):
    serializer_class = LessonProgressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return LessonProgress.objects.filter(user=self.request.user)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_learning_activity(request, days=30):
    """
    Get learning activity for the last N days
    """
    end_date = timezone.now().date()
    start_date = end_date - timedelta(days=int(days))
    
    activity_data = []
    current_date = start_date
    
    while current_date <= end_date:
        day_activity = LessonProgress.objects.filter(
            user=request.user,
            last_accessed__date=current_date
        ).aggregate(
            time_spent=Sum('time_spent'),
            lessons_completed=Count('id', filter=Q(is_completed=True))
        )
        
        activity_data.append({
            'date': current_date,
            'time_spent': day_activity['time_spent'] or 0,
            'lessons_completed': day_activity['lessons_completed'] or 0,
            'activity_type': 'learning' if day_activity['time_spent'] else 'none'
        })
        
        current_date += timedelta(days=1)
    
    serializer = LearningActivitySerializer(activity_data, many=True)
    return Response(serializer.data)