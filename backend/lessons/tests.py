
from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from .models import Category, CourseEnrollment
from django.contrib.auth import get_user_model

class CourseEnrollmentTestCase(TestCase):
	def setUp(self):
		self.user = get_user_model().objects.create_user(username='testuser', password='testpass')
		self.category = Category.objects.create(name='Test Course')
		self.client = APIClient()
		self.client.force_authenticate(user=self.user)

	def test_enroll_course(self):
		url = reverse('enroll-course', kwargs={'category_id': str(self.category.id)})
		response = self.client.post(url)
		self.assertEqual(response.status_code, 200)
		self.assertTrue(CourseEnrollment.objects.filter(user=self.user, course=self.category).exists())
