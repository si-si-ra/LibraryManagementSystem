from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from datetime import date, timedelta
from .models import Borrow
from .serializers import BorrowSerializer
from books.models import Book

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def borrow_book(request):
    book_id = request.data.get('book_id')
    try:
        book = Book.objects.get(pk=book_id)
    except Book.DoesNotExist:
        return Response({'error': 'Book not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if book.available <= 0:
        return Response({'error': 'Book not available'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Check if user already borrowed this book
    existing = Borrow.objects.filter(user=request.user, book=book, status='Borrowed').first()
    if existing:
        return Response({'error': 'You already have this book borrowed'}, status=status.HTTP_400_BAD_REQUEST)
    
    borrow = Borrow.objects.create(
        user=request.user,
        book=book,
        due_date=date.today() + timedelta(days=14)
    )
    book.available -= 1
    book.save()
    return Response(BorrowSerializer(borrow).data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def return_book(request, pk):
    try:
        borrow = Borrow.objects.get(pk=pk)
    except Borrow.DoesNotExist:
        return Response({'error': 'Borrow record not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if borrow.user != request.user and request.user.role != 'admin':
        return Response({'error': 'Not authorized'}, status=status.HTTP_403_FORBIDDEN)
    
    if borrow.status == 'Returned':
        return Response({'error': 'Book already returned'}, status=status.HTTP_400_BAD_REQUEST)
    
    borrow.return_date = date.today()
    borrow.status = 'Returned'
    borrow.save()
    borrow.book.available += 1
    borrow.book.save()
    return Response(BorrowSerializer(borrow).data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_books(request):
    borrows = Borrow.objects.filter(user=request.user).select_related('book')
    return Response(BorrowSerializer(borrows, many=True).data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_borrows(request):
    if request.user.role != 'admin':
        return Response({'error': 'Admin only'}, status=status.HTTP_403_FORBIDDEN)
    borrows = Borrow.objects.select_related('book', 'user').all()
    return Response(BorrowSerializer(borrows, many=True).data)
