"""URL patterns for the docs_engine app.

Mounted at ``/api/v1/`` by the root URLconf.
"""
from django.urls import path

from .views import DocumentationDetailView, GenerateDocumentationView

urlpatterns = [
    path("generate/", GenerateDocumentationView.as_view(), name="generate-docs"),
    path("docs/<int:pk>/", DocumentationDetailView.as_view(), name="docs-detail"),
]