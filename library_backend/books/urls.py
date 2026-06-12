from django.urls import path
from . import views

urlpatterns = [
    path('books/', views.books_list),
    path('books/create/', views.book_create),
    path('books/<int:pk>/', views.book_detail),
    path('books/<int:pk>/update/', views.book_update),
    path('books/<int:pk>/delete/', views.book_delete),
    path('categories/', views.categories_list),
]
