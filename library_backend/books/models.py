from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    isbn = models.CharField(max_length=20, unique=True)
    quantity = models.IntegerField(default=1)
    available = models.IntegerField(default=1)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='books/', blank=True, null=True)
    published_year = models.IntegerField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} by {self.author}"

    class Meta:
        ordering = ['-created_at']
