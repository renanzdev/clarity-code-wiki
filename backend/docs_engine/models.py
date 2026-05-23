"""Data models for the documentation engine.

``Project``      → represents a source-code repository to be documented.
``Documentation`` → one generated wiki document tied to a Project.
"""
from __future__ import annotations

from django.db import models


class Project(models.Model):
    """A source-code repository registered in Clarity.

    Attributes:
        name: Human-readable label for the project.
        repo_url: Full URL of the repository (e.g. GitHub, GitLab).
        created_at: Timestamp of first registration.
    """

    name = models.CharField(max_length=255, verbose_name="Name")
    repo_url = models.URLField(max_length=500, verbose_name="Repository URL")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created at")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Project"
        verbose_name_plural = "Projects"

    def __str__(self) -> str:
        return f"{self.name} ({self.repo_url})"


class Documentation(models.Model):
    """Auto-generated Markdown wiki for a Project.

    Attributes:
        project: The parent Project this document belongs to.
        status: Processing lifecycle — PENDING → PROCESSING → COMPLETED | FAILED.
        markdown_content: The final Markdown output produced by the LLM.
        model_used: OpenRouter model identifier used to generate this document.
        created_at: When the generation job was enqueued.
        updated_at: Last time the record was modified (auto-updated).
    """

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        PROCESSING = "PROCESSING", "Processing"
        COMPLETED = "COMPLETED", "Completed"
        FAILED = "FAILED", "Failed"

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="documentations",
        verbose_name="Project",
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Status",
    )
    markdown_content = models.TextField(default="", blank=True, verbose_name="Markdown content")
    model_used = models.CharField(
        max_length=120,
        default="openai/gpt-4o-mini",
        verbose_name="Model used",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created at")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Updated at")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Documentation"
        verbose_name_plural = "Documentations"

    def __str__(self) -> str:
        return f"Documentation #{self.pk} — {self.project.name} [{self.status}]"