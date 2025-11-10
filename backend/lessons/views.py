import logging
from rest_framework import generics, filters, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework import permissions, status
from rest_framework.response import Response
from django.http import JsonResponse
from .models import CourseEnrollment, Subscription, Payment
from .serializers import CourseEnrollmentSerializer, SubscriptionSerializer, PaymentSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q
from django.utils import timezone
from datetime import timedelta
from .models import Category, Lesson, TextBlock, VideoBlock, QuizBlock, ImageBlock, AudioBlock, InteractiveBlock, CodeBlock, LinkBlock, Section
from .serializers import (
    CategorySerializer,
    LessonSerializer,
    TextBlockSerializer,
    VideoBlockSerializer,
    QuizBlockSerializer,
    ImageBlockSerializer,
    AudioBlockSerializer,
    InteractiveBlockSerializer,
    CodeBlockSerializer,
    LinkBlockSerializer,
    SectionSerializer,
)
from .mpesa import MpesaIntegration

# -------------------- WELCOME ENDPOINT --------------------
@api_view(['GET'])
@permission_classes([AllowAny])
def welcome_view(request):
    """
    Welcome endpoint that logs request method and path, returns JSON welcome message
    """
    logger = logging.getLogger(__name__)
    logger.info(f"Request received: {request.method} {request.path}")
    return JsonResponse({"message": "Welcome to the Safari School API!"})

# -------------------- CATEGORY --------------------
class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAuthenticated()]
        return [AllowAny()]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

class CategoryDetailView(generics.RetrieveAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    lookup_field = 'id'

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

# -------------------- LESSONS --------------------
class LessonListView(generics.ListAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [AllowAny]  # Add this for public access, or [permissions.IsAuthenticated] for private
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category__id', 'difficulty', 'locked', 'new']
    search_fields = ['title', 'subtitle', 'description']
    ordering_fields = ['students', 'rating', 'duration', 'created_at']

    def get_queryset(self):
        queryset = super().get_queryset()
        search = self.request.query_params.get('search', '')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(subtitle__icontains=search)
            )
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category__id=category)
        difficulty = self.request.query_params.get('difficulty')
        if difficulty and difficulty != 'all':
            queryset = queryset.filter(difficulty=difficulty)
        sort_by = self.request.query_params.get('sort_by', 'popular')
        if sort_by == 'popular':
            queryset = queryset.order_by('-students')
        elif sort_by == 'rating':
            queryset = queryset.order_by('-rating')
        elif sort_by == 'duration':
            queryset = queryset.order_by('duration')
        elif sort_by == 'newest':
            queryset = queryset.order_by('-created_at')
        return queryset

class LessonDetailView(generics.RetrieveAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [AllowAny]  # Add this
    lookup_field = 'slug'

class LessonCreateView(generics.CreateAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer

    def perform_create(self, serializer):
        serializer.save()

class LessonUpdateView(generics.UpdateAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    lookup_field = 'slug'


#.....................Section.............................
class SectionCreateView(generics.CreateAPIView):
    queryset = Section.objects.all()
    serializer_class = SectionSerializer
    permission_classes = [IsAuthenticated]

# -------------------- CONTENT BLOCKS --------------------
# All content block create views
class TextBlockCreateView(generics.CreateAPIView):
    queryset = TextBlock.objects.all()
    serializer_class = TextBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class VideoBlockCreateView(generics.CreateAPIView):
    queryset = VideoBlock.objects.all()
    serializer_class = VideoBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class QuizBlockCreateView(generics.CreateAPIView):
    queryset = QuizBlock.objects.all()
    serializer_class = QuizBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class ImageBlockCreateView(generics.CreateAPIView):
    queryset = ImageBlock.objects.all()
    serializer_class = ImageBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class AudioBlockCreateView(generics.CreateAPIView):
    queryset = AudioBlock.objects.all()
    serializer_class = AudioBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class InteractiveBlockCreateView(generics.CreateAPIView):
    queryset = InteractiveBlock.objects.all()
    serializer_class = InteractiveBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class CodeBlockCreateView(generics.CreateAPIView):
    queryset = CodeBlock.objects.all()
    serializer_class = CodeBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

class LinkBlockCreateView(generics.CreateAPIView):
    queryset = LinkBlock.objects.all()
    serializer_class = LinkBlockSerializer

    def perform_create(self, serializer):
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            return Response({'error': 'Lesson ID required'}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(lesson_id=lesson_id)

# Content block update views
class TextBlockUpdateView(generics.UpdateAPIView):
    queryset = TextBlock.objects.all()
    serializer_class = TextBlockSerializer
    lookup_field = 'id'

class VideoBlockUpdateView(generics.UpdateAPIView):
    queryset = VideoBlock.objects.all()
    serializer_class = VideoBlockSerializer
    lookup_field = 'id'

class QuizBlockUpdateView(generics.UpdateAPIView):
    queryset = QuizBlock.objects.all()
    serializer_class = QuizBlockSerializer
    lookup_field = 'id'

class ImageBlockUpdateView(generics.UpdateAPIView):
    queryset = ImageBlock.objects.all()
    serializer_class = ImageBlockSerializer
    lookup_field = 'id'

class AudioBlockUpdateView(generics.UpdateAPIView):
    queryset = AudioBlock.objects.all()
    serializer_class = AudioBlockSerializer
    lookup_field = 'id'

class InteractiveBlockUpdateView(generics.UpdateAPIView):
    queryset = InteractiveBlock.objects.all()
    serializer_class = InteractiveBlockSerializer
    lookup_field = 'id'

class CodeBlockUpdateView(generics.UpdateAPIView):
    queryset = CodeBlock.objects.all()
    serializer_class = CodeBlockSerializer
    lookup_field = 'id'

class LinkBlockUpdateView(generics.UpdateAPIView):
    queryset = LinkBlock.objects.all()
    serializer_class = LinkBlockSerializer
    lookup_field = 'id'

# Content block delete views
class TextBlockDeleteView(generics.DestroyAPIView):
    queryset = TextBlock.objects.all()
    serializer_class = TextBlockSerializer
    lookup_field = 'id'

class VideoBlockDeleteView(generics.DestroyAPIView):
    queryset = VideoBlock.objects.all()
    serializer_class = VideoBlockSerializer
    lookup_field = 'id'

class QuizBlockDeleteView(generics.DestroyAPIView):
    queryset = QuizBlock.objects.all()
    serializer_class = QuizBlockSerializer
    lookup_field = 'id'

class ImageBlockDeleteView(generics.DestroyAPIView):
    queryset = ImageBlock.objects.all()
    serializer_class = ImageBlockSerializer
    lookup_field = 'id'

class AudioBlockDeleteView(generics.DestroyAPIView):
    queryset = AudioBlock.objects.all()
    serializer_class = AudioBlockSerializer
    lookup_field = 'id'

class InteractiveBlockDeleteView(generics.DestroyAPIView):
    queryset = InteractiveBlock.objects.all()
    serializer_class = InteractiveBlockSerializer
    lookup_field = 'id'

class CodeBlockDeleteView(generics.DestroyAPIView):
    queryset = CodeBlock.objects.all()
    serializer_class = CodeBlockSerializer
    lookup_field = 'id'

class LinkBlockDeleteView(generics.DestroyAPIView):
    queryset = LinkBlock.objects.all()
    serializer_class = LinkBlockSerializer
    lookup_field = 'id'

# -------------------- LESSON CONTENT MANAGEMENT --------------------
@api_view(['GET'])
def get_lesson_content_blocks(request, slug):
    """
    Get all content blocks for a specific lesson through its sections
    """
    try:
        lesson = Lesson.objects.prefetch_related(
            'sections__text_blocks',
            'sections__video_blocks', 
            'sections__quiz_blocks',
            'sections__image_blocks',
            'sections__audio_blocks',
            'sections__interactive_blocks',
            'sections__code_blocks',
            'sections__link_blocks'
        ).get(slug=slug)
        
        # Initialize empty lists for each block type
        text_blocks = []
        video_blocks = []
        quiz_blocks = []
        image_blocks = []
        audio_blocks = []
        interactive_blocks = []
        code_blocks = []
        link_blocks = []
        
        # Collect all blocks from all sections
        for section in lesson.sections.all():
            text_blocks.extend(section.text_blocks.all())
            video_blocks.extend(section.video_blocks.all())
            quiz_blocks.extend(section.quiz_blocks.all())
            image_blocks.extend(section.image_blocks.all())
            audio_blocks.extend(section.audio_blocks.all())
            interactive_blocks.extend(section.interactive_blocks.all())
            code_blocks.extend(section.code_blocks.all())
            link_blocks.extend(section.link_blocks.all())
        
        # Sort blocks by position
        def sort_by_position(blocks):
            return sorted(blocks, key=lambda x: x.position)
        
        content_blocks = {
            'text_blocks': TextBlockSerializer(sort_by_position(text_blocks), many=True).data,
            'video_blocks': VideoBlockSerializer(sort_by_position(video_blocks), many=True).data,
            'quiz_blocks': QuizBlockSerializer(sort_by_position(quiz_blocks), many=True).data,
            'image_blocks': ImageBlockSerializer(sort_by_position(image_blocks), many=True).data,
            'audio_blocks': AudioBlockSerializer(sort_by_position(audio_blocks), many=True).data,
            'interactive_blocks': InteractiveBlockSerializer(sort_by_position(interactive_blocks), many=True).data,
            'code_blocks': CodeBlockSerializer(sort_by_position(code_blocks), many=True).data,
            'link_blocks': LinkBlockSerializer(sort_by_position(link_blocks), many=True).data,
        }
        
        return Response(content_blocks, status=status.HTTP_200_OK)
        
    except Lesson.DoesNotExist:
        return Response({"error": "Lesson not found"}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def create_lesson_with_content(request):
    """
    Create a lesson with initial content blocks
    """
    try:
        # Create the lesson first
        lesson_serializer = LessonSerializer(data=request.data.get('lesson', {}))
        if lesson_serializer.is_valid():
            lesson = lesson_serializer.save()
            
            # Create content blocks if provided
            content_blocks = request.data.get('content_blocks', {})
            created_blocks = {}
            
            # Text blocks
            for block_data in content_blocks.get('text_blocks', []):
                block_data['lesson'] = lesson.id
                serializer = TextBlockSerializer(data=block_data)
                if serializer.is_valid():
                    serializer.save()
                    created_blocks.setdefault('text_blocks', []).append(serializer.data)
            
            # Video blocks
            for block_data in content_blocks.get('video_blocks', []):
                block_data['lesson'] = lesson.id
                serializer = VideoBlockSerializer(data=block_data)
                if serializer.is_valid():
                    serializer.save()
                    created_blocks.setdefault('video_blocks', []).append(serializer.data)
            
            # Add similar blocks for other types as needed...
            
            return Response({
                'lesson': LessonSerializer(lesson).data,
                'content_blocks': created_blocks
            }, status=status.HTTP_201_CREATED)
        else:
            return Response(lesson_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

 # -------------------- ENROLLMENT --------------------
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def enroll_course(request, category_id):
    """
    Enroll user in a course
    """
    try:
        category = Category.objects.get(id=category_id)
        
        # Check if already enrolled
        enrollment, created = CourseEnrollment.objects.get_or_create(
            user=request.user,
            course=category
        )
        
        if created:
            # Update total students count
            category.total_students = (category.total_students or 0) + 1
            category.save()
            
            # Auto-enroll in all lessons in this category
            lessons = Lesson.objects.filter(category=category)
            for lesson in lessons:
                lesson.enrolled.add(request.user)
            
            return Response({
                'message': 'Successfully enrolled in course',
                'enrolled': True
            }, status=status.HTTP_201_CREATED)
        else:
            return Response({
                'message': 'Already enrolled in this course',
                'enrolled': True
            }, status=status.HTTP_200_OK)
            
    except Category.DoesNotExist:
        return Response({'error': 'Course not found'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# -------------------- LOCK / UNLOCK LESSON --------------------
@api_view(['POST'])
def toggle_lock_lesson(request, slug):
    lesson = Lesson.objects.get(slug=slug)
    lesson.locked = not lesson.locked
    lesson.save()
    return Response({'locked': lesson.locked}, status=status.HTTP_200_OK)

# -------------------- PROGRESS TRACKING --------------------
@api_view(['POST'])
def mark_lesson_complete(request, slug):
    lesson = Lesson.objects.get(slug=slug)
    user = request.user
    if user.is_authenticated:
        lesson.completed_by.add(user)
        lesson.save()
        return Response({'message': 'Lesson marked as complete'}, status=status.HTTP_200_OK)
    return Response({'error': 'Authentication required'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['GET'])
def get_user_progress(request, category_id):
    """
    Get user progress for lessons in a category
    """
    try:
        user = request.user
        if not user.is_authenticated:
            return Response({'error': 'Authentication required'}, status=status.HTTP_401_UNAUTHORIZED)
            
        category = Category.objects.get(pk=category_id)
        lessons = Lesson.objects.filter(category=category)
        
        progress_data = {
            'category_id': category_id,
            'category_name': category.name,
            'total_lessons': lessons.count(),
            'completed_lessons': lessons.filter(completed_by=user).count(),
            'enrolled_lessons': lessons.filter(enrolled=user).count(),
            'is_enrolled': lessons.filter(enrolled=user).exists(),
            'progress_percentage': 0
        }
        
        if progress_data['total_lessons'] > 0:
            progress_data['progress_percentage'] = round(
                (progress_data['completed_lessons'] / progress_data['total_lessons']) * 100, 2
            )
        
        return Response(progress_data, status=status.HTTP_200_OK)
        
    except Category.DoesNotExist:
        return Response({"error": "Category not found"}, status=status.HTTP_404_NOT_FOUND)

# -------------------- CATEGORY LESSONS --------------------
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])  # Auth required for progress tracking
def get_category_lessons(request, category_id):
    """
    Return all lessons under a specific category (UUID supported).
    """
    try:
        category = Category.objects.get(pk=category_id)
        lessons = Lesson.objects.filter(category=category).order_by('created_at')
        serializer = LessonSerializer(lessons, many=True)
        return Response({
            "id": str(category.id),
            "name": category.name,
            "description": category.description,
            "icon": category.icon,
            "color": category.color,
            "total_students": category.total_students,
            "lessons_count": lessons.count(),
            "lessons": serializer.data
        }, status=status.HTTP_200_OK)
    except Category.DoesNotExist:
        return Response({"error": "Category not found"}, status=status.HTTP_404_NOT_FOUND)


# -------------------- SUBSCRIPTION VIEWS --------------------
class SubscriptionDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = SubscriptionSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return Subscription.objects.get_or_create(user=self.request.user)[0]


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_subscription(request):
    """
    Create or update user subscription
    """
    try:
        subscription_type = request.data.get('subscription_type', 'monthly')
        phone_number = request.data.get('phone_number')

        if not phone_number:
            return Response({'error': 'Phone number is required'}, status=status.HTTP_400_BAD_REQUEST)

        # Pricing - only monthly subscription for the whole app
        prices = {
            'monthly': 650,
        }

        amount = prices.get(subscription_type, 650)

        # Get or create subscription
        subscription, created = Subscription.objects.get_or_create(
            user=request.user,
            defaults={'subscription_type': subscription_type}
        )

        if not created:
            subscription.subscription_type = subscription_type
            subscription.save()

        # Create payment record
        payment = Payment.objects.create(
            user=request.user,
            subscription=subscription,
            amount=amount,
            payment_method='mpesa',
            description=f'{subscription_type.capitalize()} subscription payment'
        )

        # Initiate M-Pesa STK Push
        mpesa = MpesaIntegration()
        stk_result = mpesa.initiate_stk_push(
            phone_number=phone_number,
            amount=amount,
            account_reference=f"SUB-{request.user.id}",
            transaction_desc=f"Safari School {subscription_type} subscription"
        )

        if stk_result['success']:
            # Update payment with transaction ID
            payment.transaction_id = stk_result['checkout_request_id']
            payment.save()

            return Response({
                'message': 'Payment initiated. Please check your phone.',
                'checkout_request_id': stk_result['checkout_request_id'],
                'customer_message': stk_result['customer_message']
            }, status=status.HTTP_200_OK)
        else:
            payment.status = 'failed'
            payment.save()
            return Response({
                'error': 'Failed to initiate payment',
                'details': stk_result['error']
            }, status=status.HTTP_400_BAD_REQUEST)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([AllowAny])
def mpesa_callback(request):
    """
    Handle M-Pesa callback
    """
    try:
        callback_data = request.data
        mpesa = MpesaIntegration()
        result = mpesa.process_callback(callback_data)

        if result['success']:
            return Response({'message': 'Callback processed successfully'}, status=status.HTTP_200_OK)
        else:
            return Response({'error': result['error']}, status=status.HTTP_400_BAD_REQUEST)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# -------------------- PAYMENT VIEWS --------------------
class PaymentListView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Payment.objects.filter(user=self.request.user).order_by('-created_at')


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def check_payment_status(request):
    """
    Check payment status
    """
    try:
        checkout_request_id = request.data.get('checkout_request_id')

        if not checkout_request_id:
            return Response({'error': 'Checkout request ID is required'}, status=status.HTTP_400_BAD_REQUEST)

        mpesa = MpesaIntegration()
        result = mpesa.check_payment_status(checkout_request_id)

        if result['success']:
            # Update payment status based on result
            try:
                payment = Payment.objects.get(transaction_id=checkout_request_id)
                if result['result_code'] == '0':
                    payment.status = 'completed'
                    if payment.subscription:
                        payment.subscription.status = 'active'
                        payment.subscription.save()
                else:
                    payment.status = 'failed'
                payment.save()
            except Payment.DoesNotExist:
                pass

            return Response(result, status=status.HTTP_200_OK)
        else:
            return Response({'error': result['error']}, status=status.HTTP_400_BAD_REQUEST)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
