"""DRF serializers for the docs_engine app."""
from __future__ import annotations

from rest_framework import serializers

from .models import Documentation, Project


class GenerateRequestSerializer(serializers.Serializer):
    """Validates the payload for ``POST /api/v1/generate/``.

    Fields:
        repo_url: URL of the repository to document.
        model_name: OpenRouter model identifier (optional; falls back to default).
    """

    repo_url = serializers.URLField(
        max_length=500,
        help_text="Full URL of the repository to document.",
    )
    model_name = serializers.CharField(
        max_length=120,
        default="openai/gpt-4o-mini",
        required=False,
        help_text="OpenRouter model identifier (e.g. 'openai/gpt-4o-mini').",
    )


class DocumentationSerializer(serializers.ModelSerializer):
    """Read serializer for a ``Documentation`` record.

    Used by ``GET /api/v1/docs/<id>/`` for frontend polling.
    """

    project_name = serializers.CharField(source="project.name", read_only=True)
    repo_url = serializers.URLField(source="project.repo_url", read_only=True)

    class Meta:
        model = Documentation
        fields = [
            "id",
            "project_name",
            "repo_url",
            "status",
            "model_used",
            "markdown_content",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields