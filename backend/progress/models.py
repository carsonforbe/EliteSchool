from django.db import models
from django.conf import settings
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid


# -------------------------------
# COURSE PROGRESS
# -------------------------------
class CourseProgress(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="course_progress"
    )
    category = models.ForeignKey(
        'lessons.Category',
        on_delete=models.CASCADE,
        related_name="progress"
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    progress_percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    total_lessons = models.PositiveIntegerField(default=0)
    completed_lessons = models.PositiveIntegerField(default=0)
    time_spent = models.PositiveIntegerField(default=0)  # in minutes
    last_accessed = models.DateTimeField(auto_now=True)
    is_completed = models.BooleanField(default=False)

    class Meta:
        unique_together = ('user', 'category')
        verbose_name = "Course Progress"
        verbose_name_plural = "Course Progress"

    def __str__(self):
        return f"{self.user.username} - {self.category.name} ({self.progress_percentage}%)"

    def save(self, *args, **kwargs):
        # Calculate progress percentage
        if self.total_lessons > 0:
            self.progress_percentage = (self.completed_lessons / self.total_lessons) * 100
            self.is_completed = self.progress_percentage >= 100
        super().save(*args, **kwargs)


# -------------------------------
# LESSON PROGRESS
# -------------------------------
class LessonProgress(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="lesson_progress"
    )
    lesson = models.ForeignKey(
        'lessons.Lesson',
        on_delete=models.CASCADE,
        related_name="progress"
    )
    # Nullable foreign key; provide default=None so Django won’t complain
    course_progress = models.ForeignKey(
        CourseProgress,
        on_delete=models.CASCADE,
        related_name="lesson_progress",
        null=True,
        blank=True,
        default=None
    )
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    last_accessed = models.DateTimeField(auto_now=True)
    is_completed = models.BooleanField(default=False)
    time_spent = models.PositiveIntegerField(default=0)  # in minutes
    last_position = models.PositiveIntegerField(default=0)  # track where user left off
    attempts = models.PositiveIntegerField(default=0)  # number of attempts for the lesson
    score = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        null=True,
        blank=True
    )

    class Meta:
        unique_together = ('user', 'lesson')
        verbose_name = "Lesson Progress"
        verbose_name_plural = "Lesson Progress"

    def __str__(self):
        status = "Completed" if self.is_completed else "In Progress"
        return f"{self.user.username} - {self.lesson.title} ({status})"

    def save(self, *args, **kwargs):
        # Mark completion timestamp
        if self.is_completed and not self.completed_at:
            self.completed_at = timezone.now()

        # Update related CourseProgress automatically
        if self.course_progress:
            course_progress = self.course_progress
            if self.is_completed:
                course_progress.completed_lessons = LessonProgress.objects.filter(
                    user=self.user,
                    course_progress=course_progress,
                    is_completed=True
                ).count()
            course_progress.save()

        super().save(*args, **kwargs)


# -------------------------------
# BLOCK PROGRESS
# -------------------------------
class BlockProgress(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="block_progress"
    )
    lesson_progress = models.ForeignKey(
        LessonProgress,
        on_delete=models.CASCADE,
        related_name="block_progress"
    )
    block_type = models.CharField(max_length=20)  # video, text, quiz, etc.
    block_id = models.UUIDField()  # ID of the specific content block
    content_type = models.CharField(max_length=50)  # app_label.model (e.g., lessons.VideoBlock)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    time_spent = models.PositiveIntegerField(default=0)  # in seconds
    data = models.JSONField(default=dict, blank=True)  # store quiz answers, code submissions, etc.

    class Meta:
        unique_together = ('user', 'lesson_progress', 'block_id')
        verbose_name = "Block Progress"
        verbose_name_plural = "Block Progress"

    def __str__(self):
        return f"{self.user.username} - {self.block_type} Block ({'Completed' if self.is_completed else 'In Progress'})"


# -------------------------------
# USER LEARNING STATS
# -------------------------------
class UserLearningStats(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="learning_stats"
    )
    total_courses_enrolled = models.PositiveIntegerField(default=0)
    total_courses_completed = models.PositiveIntegerField(default=0)
    total_lessons_completed = models.PositiveIntegerField(default=0)
    total_time_spent = models.PositiveIntegerField(default=0)  # in minutes
    current_streak = models.PositiveIntegerField(default=0)  # consecutive days of learning
    longest_streak = models.PositiveIntegerField(default=0)
    last_learning_activity = models.DateTimeField(null=True, blank=True)
    average_quiz_score = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "User Learning Stats"
        verbose_name_plural = "User Learning Stats"

    def __str__(self):
        return f"Learning Stats - {self.user.username}"
