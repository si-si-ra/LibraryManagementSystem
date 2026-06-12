from rest_framework import serializers
from .models import Borrow
from books.serializers import BookSerializer
from accounts.serializers import UserSerializer

class BorrowSerializer(serializers.ModelSerializer):
    book_detail = BookSerializer(source='book', read_only=True)
    user_detail = UserSerializer(source='user', read_only=True)

    class Meta:
        model = Borrow
        fields = '__all__'
        extra_kwargs = {'user': {'read_only': True}}
