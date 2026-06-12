import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User
from books.models import Book

# Create admin
if not User.objects.filter(username='admin').exists():
    admin = User.objects.create_superuser(username='admin', email='admin@library.com', password='admin123', role='admin', first_name='Library', last_name='Admin')
    print("Admin created: admin / admin123")

# Create test user
if not User.objects.filter(username='john').exists():
    user = User.objects.create_user(username='john', email='john@example.com', password='john123', role='user', first_name='John', last_name='Doe')
    print("User created: john / john123")

# Sample books
books = [
    {'title': 'Clean Code', 'author': 'Robert C. Martin', 'category': 'Programming', 'isbn': '9780132350884', 'quantity': 5, 'available': 5, 'description': 'A Handbook of Agile Software Craftsmanship. A guide to writing clean, maintainable code.', 'published_year': 2008},
    {'title': 'The Pragmatic Programmer', 'author': 'Andrew Hunt', 'category': 'Programming', 'isbn': '9780201616224', 'quantity': 3, 'available': 3, 'description': 'From Journeyman to Master. Your journey to mastery.', 'published_year': 1999},
    {'title': 'Design Patterns', 'author': 'Gang of Four', 'category': 'Software Engineering', 'isbn': '9780201633610', 'quantity': 4, 'available': 4, 'description': 'Elements of Reusable Object-Oriented Software. The classic design patterns book.', 'published_year': 1994},
    {'title': 'Introduction to Algorithms', 'author': 'Thomas H. Cormen', 'category': 'Computer Science', 'isbn': '9780262033848', 'quantity': 6, 'available': 6, 'description': 'Comprehensive introduction to algorithms, widely used as a textbook.', 'published_year': 2009},
    {'title': 'Python Crash Course', 'author': 'Eric Matthes', 'category': 'Programming', 'isbn': '9781593279288', 'quantity': 8, 'available': 8, 'description': 'A hands-on, project-based introduction to programming in Python.', 'published_year': 2019},
    {'title': 'Deep Learning', 'author': 'Ian Goodfellow', 'category': 'Artificial Intelligence', 'isbn': '9780262035613', 'quantity': 3, 'available': 3, 'description': 'The definitive textbook on deep learning by industry experts.', 'published_year': 2016},
    {'title': 'The Art of War', 'author': 'Sun Tzu', 'category': 'Philosophy', 'isbn': '9780140439199', 'quantity': 10, 'available': 10, 'description': 'Ancient Chinese military treatise applied to modern business strategy.', 'published_year': 500},
    {'title': 'Atomic Habits', 'author': 'James Clear', 'category': 'Self Help', 'isbn': '9780735211292', 'quantity': 7, 'available': 7, 'description': 'An easy and proven way to build good habits and break bad ones.', 'published_year': 2018},
    {'title': 'Django for Professionals', 'author': 'William S. Vincent', 'category': 'Programming', 'isbn': '9781735467221', 'quantity': 4, 'available': 4, 'description': 'Production websites with Python and Django. Build real-world applications.', 'published_year': 2020},
    {'title': 'Two Scoops of Django', 'author': 'Audrey Roy Greenfeld', 'category': 'Programming', 'isbn': '9780692916773', 'quantity': 3, 'available': 3, 'description': 'Best practices for Django web framework developers.', 'published_year': 2017},
]

for b in books:
    if not Book.objects.filter(isbn=b['isbn']).exists():
        Book.objects.create(**b)
        print(f"Created: {b['title']}")

print("\nSeed complete!")
