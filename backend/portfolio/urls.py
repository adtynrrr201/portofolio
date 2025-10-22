from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from portfolio.api.views import health_check

urlpatterns = [
    path('admin/', admin.site.urls),
    path('health/', health_check),
    path('api/', include('portfolio.api.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)