"""Root URL configuration for Clarity API."""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", include("docs_engine.urls")),
]