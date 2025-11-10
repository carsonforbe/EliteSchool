from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils.text import slugify
from django.utils import timezone
import uuid


# =======================================================
# CATEGORY MODEL
# =======================================================
class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False, null=False)
    name = models.CharField(max_length=100, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    icon = models.CharField(max_length=10, null=True, blank=True)  # Emoji or icon code
    color = models.CharField(max_length=50, null=True, blank=True)  # CSS gradient or color
    text_color = models.CharField(max_length=20, null=True, blank=True)
    lessons_count = models.IntegerField(default=0, null=True, blank=True)
    total_students = models.IntegerField(default=0, null=True, blank=True)
    unlocked = models.BooleanField(default=True, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, null=True)

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name or "Unnamed Category"

    def save(self, *args, **kwargs):
        if self.pk:
            self.lessons_count = self.lessons.count()
        super().save(*args, **kwargs)


# =======================================================
# LESSON MODEL
# =======================================================
class Lesson(models.Model):
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False, null=False)
    title = models.CharField(max_length=200, null=True, blank=True)
    subtitle = models.CharField(max_length=200, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, related_name='lessons', null=True, blank=True)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES, default='beginner', null=True, blank=True)
    duration = models.PositiveIntegerField(default=15, null=True, blank=True)
    rating = models.DecimalField(
        max_digits=3,
        decimal_places=1,
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(5)],
        null=True,
        blank=True
    )
    students = models.PositiveIntegerField(default=0, null=True, blank=True)
    thumbnail = models.CharField(max_length=10, default='📚', null=True, blank=True)
    color = models.CharField(max_length=50, default='bg-white', null=True, blank=True)
    completed = models.BooleanField(default=False, null=True, blank=True)
    interactive = models.BooleanField(default=False, null=True, blank=True)
    has_audio = models.BooleanField(default=False, null=True, blank=True)
    enrolled = models.ManyToManyField(settings.AUTH_USER_MODEL, blank=True, related_name='enrolled_lessons')
    completed_by = models.ManyToManyField(settings.AUTH_USER_MODEL, blank=True, related_name='completed_lessons')
    new = models.BooleanField(default=False, null=True, blank=True)
    locked = models.BooleanField(default=False, null=True, blank=True)
    slug = models.SlugField(unique=True, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, null=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title or "Untitled Lesson"

    def save(self, *args, **kwargs):
        if not self.slug and self.title:
            self.slug = slugify(self.title)
        self.students = self.enrolled.count()
        super().save(*args, **kwargs)

    def get_all_content_blocks(self):
        all_blocks = []
        for section in self.sections.all():
            all_blocks.extend(section.get_content_blocks())
        return all_blocks


# =======================================================
# SECTION MODEL
# =======================================================
class Section(models.Model):
    title = models.CharField(max_length=200, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    position = models.PositiveIntegerField(default=0, null=True, blank=True)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='sections', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True, null=True)

    class Meta:
        ordering = ['position']
        verbose_name = "Section"
        verbose_name_plural = "Sections"

    def __str__(self):
        return self.title or f"Section {self.position} in {self.lesson.title if self.lesson else 'Untitled'}"

    def get_content_blocks(self):
        blocks = []
        blocks.extend(self.text_blocks.all())
        blocks.extend(self.video_blocks.all())
        blocks.extend(self.quiz_blocks.all())
        blocks.extend(self.image_blocks.all())
        blocks.extend(self.audio_blocks.all())
        blocks.extend(self.interactive_blocks.all())
        blocks.extend(self.code_blocks.all())
        blocks.extend(self.link_blocks.all())
        blocks.sort(key=lambda b: b.position)
        return blocks


# =======================================================
# ABSTRACT BASE CLASS FOR CONTENT BLOCKS
# =======================================================
class ContentBlock(models.Model):
    CONTENT_TYPES = [
        ('video', 'Video'),
        ('text', 'Text'),
        ('quiz', 'Quiz'),
        ('image', 'Image'),
        ('audio', 'Audio'),
        ('interactive', 'Interactive'),
        ('code', 'Code'),
        ('link', 'Link'),
    ]

    type = models.CharField(max_length=20, choices=CONTENT_TYPES, null=True, blank=True)
    position = models.PositiveIntegerField(default=0, null=True, blank=True)
    settings = models.JSONField(default=dict, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        abstract = True
        ordering = ['position']

    def __str__(self):
        return f"{self.type.capitalize() if self.type else 'Content'} Block"


# =======================================================
# CONTENT BLOCK SUBCLASSES
# =======================================================
class VideoBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='video_blocks', null=True, blank=True)
    url = models.URLField(null=True, blank=True)
    title = models.CharField(max_length=200, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    duration = models.PositiveIntegerField(default=0, null=True, blank=True)

    def __str__(self):
        return f"Video: {self.title or 'Untitled'}"


class TextBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='text_blocks', null=True, blank=True)
    content = models.TextField(null=True, blank=True)
    format = models.CharField(max_length=20, default='markdown', null=True, blank=True)

    def __str__(self):
        return f"Text Block"


class QuizBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='quiz_blocks', null=True, blank=True)
    QUESTION_TYPES = [
        ('multiple_choice', 'Multiple Choice'),
        ('open_ended', 'Open Ended'),
    ]
    question = models.TextField(null=True, blank=True)
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES, default='multiple_choice', null=True, blank=True)
    options = models.JSONField(default=list, null=True, blank=True)
    correct_answer = models.IntegerField(default=0, null=True, blank=True)
    explanation = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Quiz: {self.question[:50]}..." if self.question else "Quiz Block"


class ImageBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='image_blocks', null=True, blank=True)
    url = models.URLField(null=True, blank=True)
    caption = models.CharField(max_length=200, null=True, blank=True)
    alt_text = models.CharField(max_length=200, null=True, blank=True)

    def __str__(self):
        return f"Image Block"


class AudioBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='audio_blocks', null=True, blank=True)
    url = models.URLField(null=True, blank=True)
    title = models.CharField(max_length=200, null=True, blank=True)
    transcript = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Audio Block"


class InteractiveBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='interactive_blocks', null=True, blank=True)
    activity_type = models.CharField(max_length=50, default='drag_drop', null=True, blank=True)
    data = models.JSONField(default=dict, null=True, blank=True)
    instructions = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Interactive Block"


class CodeBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='code_blocks', null=True, blank=True)
    language = models.CharField(max_length=20, default='javascript', null=True, blank=True)
    code = models.TextField(null=True, blank=True)
    test_cases = models.JSONField(default=list, null=True, blank=True)

    def __str__(self):
        return f"Code Block"


class LinkBlock(ContentBlock):
    section = models.ForeignKey(Section, on_delete=models.CASCADE, related_name='link_blocks', null=True, blank=True)
    url = models.URLField(null=True, blank=True)
    title = models.CharField(max_length=200, null=True, blank=True)
    description = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Link Block"


# =======================================================

# COURSE ENROLLMENT MODEL
# =======================================================
class CourseEnrollment(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="course_enrollments")
    course = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="enrollments")
    enrolled_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('user', 'course')
        verbose_name = "Course Enrollment"
        verbose_name_plural = "Course Enrollments"

    def __str__(self):
        return f"{self.user.username} enrolled in {self.course.name}"


# =======================================================
# SUBSCRIPTION MODEL
# =======================================================
class Subscription(models.Model):
    SUBSCRIPTION_TYPES = [
        ('monthly', 'Monthly'),
    ]

    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('cancelled', 'Cancelled'),
        ('expired', 'Expired'),
    ]

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='subscription')
    subscription_type = models.CharField(max_length=20, choices=SUBSCRIPTION_TYPES, default='monthly')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inactive')
    start_date = models.DateTimeField(auto_now_add=True)
    end_date = models.DateTimeField(null=True, blank=True)
    auto_renew = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Subscription"
        verbose_name_plural = "Subscriptions"

    def __str__(self):
        return f"{self.user.username} - {self.subscription_type} ({self.status})"

    def is_active(self):
        return self.status == 'active' and (self.end_date is None or self.end_date > timezone.now())


# =======================================================
# PAYMENT MODEL
# =======================================================
class Payment(models.Model):
    PAYMENT_METHODS = [
        ('mpesa', 'M-Pesa'),
        ('card', 'Credit Card'),
        ('paypal', 'PayPal'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
        ('refunded', 'Refunded'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='payments')
    subscription = models.ForeignKey(Subscription, on_delete=models.SET_NULL, null=True, blank=True, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='KES')
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHODS, default='mpesa')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    transaction_id = models.CharField(max_length=100, unique=True, null=True, blank=True)
    mpesa_receipt_number = models.CharField(max_length=20, null=True, blank=True)
    mpesa_transaction_date = models.DateTimeField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Payment"
        verbose_name_plural = "Payments"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.amount} {self.currency} ({self.status})"


# =======================================================
# LESSON RATING MODEL
# =======================================================
class LessonRating(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="lesson_ratings", null=True, blank=True)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name="ratings", null=True, blank=True)
    rating = models.DecimalField(
        max_digits=3,
        decimal_places=1,
        validators=[MinValueValidator(0), MaxValueValidator(5)],
        null=True,
        blank=True
    )
    review = models.TextField(null=True, blank=True)
    rated_at = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        unique_together = ('user', 'lesson')
        verbose_name = "Lesson Rating"
        verbose_name_plural = "Lesson Ratings"

    def __str__(self):
        return f"{self.user.username if self.user else 'User'} rated {self.lesson.title if self.lesson else 'Lesson'}: {self.rating}"
    


