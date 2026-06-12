from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('accounts.urls')),
    path('api/', include('books.urls')),
    path('api/', include('borrow.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# JWT Token refresh endpoint
from rest_framework_simplejwt.views import TokenRefreshView
urlpatterns += [path('api/token/refresh/', TokenRefreshView.as_view())]
