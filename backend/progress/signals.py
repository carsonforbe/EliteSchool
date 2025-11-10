from django.db.models import Avg
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from lessons.models import CourseEnrollment, LessonRating
from .models import CourseProgress, UserLearningStats


@receiver(post_save, sender=CourseEnrollment)
def create_course_progress(sender, instance, created, **kwargs):
    """
    Create CourseProgress when a user enrolls in a course
    """
    if created:
        from lessons.models import Lesson
        total_lessons = Lesson.objects.filter(category=instance.course).count()
        
        CourseProgress.objects.create(
            user=instance.user,
            category=instance.course,
            total_lessons=total_lessons
        )
        
        # Update user stats
        stats, created = UserLearningStats.objects.get_or_create(user=instance.user)
        stats.total_courses_enrolled += 1
        stats.save()


@receiver(post_save, sender=LessonRating)
def update_quiz_stats(sender, instance, created, **kwargs):
    """
    Update user quiz statistics when a lesson is rated
    """
    if created and instance.rating:
        stats, created = UserLearningStats.objects.get_or_create(user=instance.user)
        
        # Calculate average quiz score
        from lessons.models import LessonRating
        avg_score = LessonRating.objects.filter(user=instance.user).aggregate(
            avg_score=Avg('rating')
        )['avg_score'] or 0
        
        stats.average_quiz_score = avg_score * 20  # Convert 0-5 to 0-100
        stats.save()