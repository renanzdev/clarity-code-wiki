"""API views for the docs_engine app.

Endpoints
---------
POST /api/v1/generate/
    Accepts a ``repo_url`` (and optional ``model_name``), creates a
    Documentation job and enqueues a Celery task. Returns 202 Accepted.

GET /api/v1/docs/<id>/
    Returns the current status and content of a Documentation record.
    Intended for frontend polling until ``status == "COMPLETED"``.
"""
from __future__ import annotations

import logging

from rest_framework import status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Documentation, Project
from .serializers import DocumentationSerializer, GenerateRequestSerializer
from .tasks import process_repository_docs

logger = logging.getLogger(__name__)


class GenerateDocumentationView(APIView):
    """``POST /api/v1/generate/``

    Creates a Project (or reuses an existing one by URL) and a Documentation
    record, then dispatches the Celery task asynchronously.

    Request body (JSON):
        repo_url  (str, required): Repository URL.
        model_name (str, optional): OpenRouter model. Default: openai/gpt-4o-mini.

    Returns:
        202 Accepted — ``{ "doc_id": <int>, "status": "PENDING" }``
        400 Bad Request — validation errors.
    """

    def post(self, request: Request) -> Response:
        """Handle POST — validate payload, create records, enqueue task."""
        serializer = GenerateRequestSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        repo_url: str = serializer.validated_data["repo_url"]
        model_name: str = serializer.validated_data["model_name"]

        # Derive a project name from the URL (last path segment)
        project_name: str = repo_url.rstrip("/").split("/")[-1] or repo_url

        # Reuse or create the Project
        project, _ = Project.objects.get_or_create(
            repo_url=repo_url,
            defaults={"name": project_name},
        )

        # Always create a fresh Documentation record per request
        doc = Documentation.objects.create(
            project=project,
            model_used=model_name,
            status=Documentation.Status.PENDING,
        )

        # Dispatch Celery task (non-blocking)
        process_repository_docs.delay(doc.pk, repo_url)

        logger.info(
            "Documentation job enqueued — doc_id=%s project=%s model=%s",
            doc.pk,
            project_name,
            model_name,
        )

        return Response(
            {"doc_id": doc.pk, "status": doc.status},
            status=status.HTTP_202_ACCEPTED,
        )


class DocumentationDetailView(APIView):
    """``GET /api/v1/docs/<id>/``

    Returns full details of a Documentation record including processing
    status and the generated Markdown content (once available).

    Path params:
        id (int): Primary key of the Documentation record.

    Returns:
        200 OK — serialised Documentation object.
        404 Not Found — if no record with the given PK exists.
    """

    def get(self, request: Request, pk: int) -> Response:
        """Handle GET — fetch and serialise the Documentation record."""
        try:
            doc = Documentation.objects.select_related("project").get(pk=pk)
        except Documentation.DoesNotExist:
            return Response(
                {"detail": "Documentation not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(DocumentationSerializer(doc).data, status=status.HTTP_200_OK)