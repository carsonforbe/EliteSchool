from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone

class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ('student', 'Student'),
        ('teacher', 'Teacher'),
        ('parent', 'Parent'),
        ('admin', 'Administrator'),
    )
    
    email = models.EmailField(unique=True)
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES, default='student')
    date_of_birth = models.DateField(null=True, blank=True)
    profile_picture = models.ImageField(upload_to='profiles/', null=True, blank=True)
    phone_number = models.CharField(max_length=20, blank=True)
    bio = models.TextField(max_length=500, blank=True)
    school = models.CharField(max_length=100, blank=True)
    grade_level = models.CharField(max_length=50, blank=True)
    
    # Email as username
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name']
    
    def __str__(self):
        return self.email

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    points = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    experience = models.IntegerField(default=0)
    streak_days = models.IntegerField(default=0)
    last_activity = models.DateTimeField(default=timezone.now)
    total_learning_time = models.IntegerField(default=0)  # in minutes
    achievements_unlocked = models.IntegerField(default=0)
    
    # Preferences
    theme = models.CharField(max_length=20, default='light')
    language = models.CharField(max_length=10, default='en')
    notifications_enabled = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.user.email} Profile"
    
    @property
    def next_level_experience(self):
        return self.level * 1000
    
    @property
    def rank(self):
        if self.level >= 10:
            return "Master Explorer"
        elif self.level >= 7:
            return "Advanced Explorer"
        elif self.level >= 5:
            return "Explorer"
        elif self.level >= 3:
            return "Beginner Explorer"
        else:
            return "New Explorer"