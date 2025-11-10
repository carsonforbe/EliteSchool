from django.urls import path
from . import views

urlpatterns = [
    # -------------------- WELCOME --------------------
    path('welcome/', views.welcome_view, name='welcome'),

    # -------------------- CATEGORY --------------------
    path('categories/', views.CategoryListCreateView.as_view(), name='category-list'),
    path('categories/<uuid:id>/', views.CategoryDetailView.as_view(), name='category-detail'),
    path('categories/<uuid:category_id>/lessons/', views.get_category_lessons, name='category-lessons'),

    # -------------------- LESSONS --------------------
    path('lessons/', views.LessonListView.as_view(), name='lesson-list'),
    path('lessons/create/', views.LessonCreateView.as_view(), name='lesson-create'),
    path('lessons/create-with-content/', views.create_lesson_with_content, name='lesson-create-with-content'),
    path('lessons/<slug:slug>/', views.LessonDetailView.as_view(), name='lesson-detail'),
    path('lessons/<slug:slug>/update/', views.LessonUpdateView.as_view(), name='lesson-update'),
    path('courses/<uuid:category_id>/enroll/', views.enroll_course, name='enroll-course'),
    path('lessons/<slug:slug>/complete/', views.mark_lesson_complete, name='mark-lesson-complete'),
    path('lessons/<slug:slug>/lock/', views.toggle_lock_lesson, name='toggle-lock-lesson'),
    path('lessons/<slug:slug>/content/', views.get_lesson_content_blocks, name='lesson-content'),
    path('sections/create/', views.SectionCreateView.as_view(), name='section-create'),

    # -------------------- PROGRESS --------------------
    path('user-progress/category/<uuid:category_id>/', views.get_user_progress, name='user-progress'),

    # -------------------- SUBSCRIPTION --------------------
    path('subscription/', views.SubscriptionDetailView.as_view(), name='subscription-detail'),
    path('subscription/create/', views.create_subscription, name='create-subscription'),
    path('subscription/payments/', views.PaymentListView.as_view(), name='payment-list'),
    path('subscription/check-payment/', views.check_payment_status, name='check-payment-status'),

    # -------------------- M-PESA --------------------
    path('mpesa/callback/', views.mpesa_callback, name='mpesa-callback'),

    # -------------------- TEXT BLOCKS --------------------
    path('blocks/text/create/', views.TextBlockCreateView.as_view(), name='textblock-create'),
    path('blocks/text/<int:id>/update/', views.TextBlockUpdateView.as_view(), name='textblock-update'),
    path('blocks/text/<int:id>/delete/', views.TextBlockDeleteView.as_view(), name='textblock-delete'),

    # -------------------- VIDEO BLOCKS --------------------
    path('blocks/video/create/', views.VideoBlockCreateView.as_view(), name='videoblock-create'),
    path('blocks/video/<int:id>/update/', views.VideoBlockUpdateView.as_view(), name='videoblock-update'),
    path('blocks/video/<int:id>/delete/', views.VideoBlockDeleteView.as_view(), name='videoblock-delete'),

    # -------------------- QUIZ BLOCKS --------------------
    path('blocks/quiz/create/', views.QuizBlockCreateView.as_view(), name='quizblock-create'),
    path('blocks/quiz/<int:id>/update/', views.QuizBlockUpdateView.as_view(), name='quizblock-update'),
    path('blocks/quiz/<int:id>/delete/', views.QuizBlockDeleteView.as_view(), name='quizblock-delete'),

    # -------------------- IMAGE BLOCKS --------------------
    path('blocks/image/create/', views.ImageBlockCreateView.as_view(), name='imageblock-create'),
    path('blocks/image/<int:id>/update/', views.ImageBlockUpdateView.as_view(), name='imageblock-update'),
    path('blocks/image/<int:id>/delete/', views.ImageBlockDeleteView.as_view(), name='imageblock-delete'),

    # -------------------- AUDIO BLOCKS --------------------
    path('blocks/audio/create/', views.AudioBlockCreateView.as_view(), name='audioblock-create'),
    path('blocks/audio/<int:id>/update/', views.AudioBlockUpdateView.as_view(), name='audioblock-update'),
    path('blocks/audio/<int:id>/delete/', views.AudioBlockDeleteView.as_view(), name='audioblock-delete'),

    # -------------------- INTERACTIVE BLOCKS --------------------
    path('blocks/interactive/create/', views.InteractiveBlockCreateView.as_view(), name='interactiveblock-create'),
    path('blocks/interactive/<int:id>/update/', views.InteractiveBlockUpdateView.as_view(), name='interactiveblock-update'),
    path('blocks/interactive/<int:id>/delete/', views.InteractiveBlockDeleteView.as_view(), name='interactiveblock-delete'),

    # -------------------- CODE BLOCKS --------------------
    path('blocks/code/create/', views.CodeBlockCreateView.as_view(), name='codeblock-create'),
    path('blocks/code/<int:id>/update/', views.CodeBlockUpdateView.as_view(), name='codeblock-update'),
    path('blocks/code/<int:id>/delete/', views.CodeBlockUpdateView.as_view(), name='codeblock-delete'),

    # -------------------- LINK BLOCKS --------------------
    path('blocks/link/create/', views.LinkBlockCreateView.as_view(), name='linkblock-create'),
    path('blocks/link/<int:id>/update/', views.LinkBlockUpdateView.as_view(), name='linkblock-update'),
    path('blocks/link/<int:id>/delete/', views.LinkBlockDeleteView.as_view(), name='linkblock-delete'),
]
