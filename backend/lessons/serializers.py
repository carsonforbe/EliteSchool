from rest_framework import serializers
from .models import (
    Category,
    Lesson,
    Section,
    VideoBlock,
    TextBlock,
    QuizBlock,
    ImageBlock,
    AudioBlock,
    InteractiveBlock,
    CodeBlock,
    LinkBlock,
    CourseEnrollment,
    LessonRating,
    Subscription,
    Payment,
)

# -------------------- CATEGORY --------------------
class CategorySerializer(serializers.ModelSerializer):
    enrolled = serializers.SerializerMethodField()
    lessons_count = serializers.ReadOnlyField()

    class Meta:
        model = Category
        fields = '__all__'

    def get_enrolled(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return CourseEnrollment.objects.filter(
                user=request.user, 
                course=obj
            ).exists()
        return False


#.....................Section................................
class SectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Section
        fields = '__all__'

# -------------------- COURSE ENROLLMENT --------------------
class CourseEnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseEnrollment
        fields = '__all__'


# -------------------- LESSON RATING --------------------
class LessonRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonRating
        fields = '__all__'


# -------------------- CONTENT BLOCK SERIALIZERS --------------------
class VideoBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = VideoBlock
        fields = '__all__'


class TextBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = TextBlock
        fields = '__all__'


class QuizBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizBlock
        fields = '__all__'


class ImageBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImageBlock
        fields = '__all__'


class AudioBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = AudioBlock
        fields = '__all__'


class InteractiveBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = InteractiveBlock
        fields = '__all__'


class CodeBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = CodeBlock
        fields = '__all__'


class LinkBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = LinkBlock
        fields = '__all__'


# -------------------- SECTION --------------------
class SectionSerializer(serializers.ModelSerializer):
    blocks = serializers.SerializerMethodField()

    class Meta:
        model = Section
        fields = ['id', 'title', 'description', 'position', 'blocks']

    def get_blocks(self, obj):
        blocks = []
        for model, serializer in [
            (VideoBlock, VideoBlockSerializer),
            (TextBlock, TextBlockSerializer),
            (QuizBlock, QuizBlockSerializer),
            (ImageBlock, ImageBlockSerializer),
            (AudioBlock, AudioBlockSerializer),
            (InteractiveBlock, InteractiveBlockSerializer),
            (CodeBlock, CodeBlockSerializer),
            (LinkBlock, LinkBlockSerializer),
        ]:
            items = model.objects.filter(section=obj)
            blocks.extend(serializer(items, many=True).data)
        blocks.sort(key=lambda b: b.get("position", 0))
        return blocks


# -------------------- LESSON --------------------
class LessonSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True
    )
    sections = SectionSerializer(many=True, read_only=True)

    class Meta:
        model = Lesson
        fields = '__all__'


# -------------------- POLYMORPHIC CONTENT SERIALIZER --------------------
class ContentBlockSerializer(serializers.Serializer):
    """
    Handles serialization for all block types dynamically.
    Used inside LessonSerializer and for flexible API responses.
    """

    def to_representation(self, instance):
        if hasattr(instance, "type"):
            if instance.type == "video":
                return VideoBlockSerializer(instance).data
            elif instance.type == "text":
                return TextBlockSerializer(instance).data
            elif instance.type == "quiz":
                return QuizBlockSerializer(instance).data
            elif instance.type == "image":
                return ImageBlockSerializer(instance).data
            elif instance.type == "audio":
                return AudioBlockSerializer(instance).data
            elif instance.type == "interactive":
                return InteractiveBlockSerializer(instance).data
            elif instance.type == "code":
                return CodeBlockSerializer(instance).data
            elif instance.type == "link":
                return LinkBlockSerializer(instance).data
        return super().to_representation(instance)


# -------------------- SUBSCRIPTION SERIALIZER --------------------
class SubscriptionSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    is_active = serializers.SerializerMethodField()

    class Meta:
        model = Subscription
        fields = '__all__'
        read_only_fields = ['user', 'start_date', 'created_at', 'updated_at']

    def get_is_active(self, obj):
        return obj.is_active()


# -------------------- PAYMENT SERIALIZER --------------------
class PaymentSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    subscription_type = serializers.CharField(source='subscription.subscription_type', read_only=True)

    class Meta:
        model = Payment
        fields = '__all__'
        read_only_fields = ['user', 'transaction_id', 'mpesa_receipt_number', 'mpesa_transaction_date', 'created_at', 'updated_at']
