"""Celery application for the Clarity API.

This module is imported by ``clarity_api/__init__.py`` so that Celery
is initialised as soon as Django starts, enabling ``@shared_task`` decorators
to work across all installed apps.
"""
from __future__ import annotations

import os

from celery import Celery

# Point Celery at our Django settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "clarity_api.settings")

app = Celery("clarity_api")

# Read all CELERY_* settings from Django settings.py
app.config_from_object("django.conf:settings", namespace="CELERY")

# Auto-discover tasks in every installed app's tasks.py
app.autodiscover_tasks()


@app.task(bind=True, ignore_result=True)
def debug_task(self) -> None:  # type: ignore[override]
    """Utility task that prints its own request info — useful for smoke tests."""
    print(f"Request: {self.request!r}")