from django.urls import path
from . import views

urlpatterns = [
    path('borrow/', views.borrow_book),
    path('return/<int:pk>/', views.return_book),
    path('my-books/', views.my_books),
    path('all-borrows/', views.all_borrows),
]
