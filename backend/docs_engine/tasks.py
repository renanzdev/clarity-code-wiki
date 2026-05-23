"""Celery tasks for the documentation engine.

Tasks run asynchronously in the ``celery`` worker container and update the
``Documentation`` model as they progress through their lifecycle.
"""
from __future__ import annotations

import logging

from celery import shared_task

logger = logging.getLogger(__name__)

# ─── Mock source code used until real repo-cloning is implemented ─────────────
_MOCK_CODE: str = """
# payment_service.py
\"\"\"Stripe payment processing service.\"\"\"
from __future__ import annotations

import stripe
from django.conf import settings

stripe.api_key = settings.STRIPE_SECRET_KEY


class PaymentService:
    \"\"\"Handles payment intent creation and webhook processing.\"\"\"

    @staticmethod
    def create_payment_intent(amount_cents: int, currency: str = "brl") -> dict:
        \"\"\"Create a Stripe PaymentIntent.

        Args:
            amount_cents: Amount in the smallest currency unit (e.g. centavos).
            currency: ISO 4217 currency code. Defaults to BRL.

        Returns:
            A dict containing ``client_secret`` and ``payment_intent_id``.

        Raises:
            stripe.error.StripeError: On Stripe API failure.
        \"\"\"
        intent = stripe.PaymentIntent.create(
            amount=amount_cents,
            currency=currency,
            automatic_payment_methods={"enabled": True},
        )
        return {
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id,
        }

    @staticmethod
    def confirm_webhook(payload: bytes, sig_header: str) -> stripe.Event:
        \"\"\"Validate and parse an incoming Stripe webhook.

        Args:
            payload: Raw request body bytes.
            sig_header: Value of the ``Stripe-Signature`` HTTP header.

        Returns:
            A verified ``stripe.Event`` object.

        Raises:
            stripe.error.SignatureVerificationError: If the signature is invalid.
        \"\"\"
        return stripe.Webhook.construct_event(
            payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
        )
""".strip()


@shared_task(bind=True, max_retries=3, default_retry_delay=10)
def process_repository_docs(self, doc_id: int, repo_url: str) -> None:  # type: ignore[override]
    """Fetch/mock repository code and generate Markdown documentation via LLM.

    This task:
    1. Updates the ``Documentation`` status to ``PROCESSING``.
    2. Reads source code (mocked in this version — real git-clone planned).
    3. Calls the OpenRouter service to generate Markdown.
    4. Persists the result and sets status to ``COMPLETED``.
    5. On any unhandled exception, sets status to ``FAILED`` and re-raises.

    Args:
        doc_id: Primary key of the ``Documentation`` record to update.
        repo_url: URL of the repository (used in logging; real fetching TBD).
    """
    # Import inside task to avoid circular imports at module load time
    from docs_engine.models import Documentation
    from docs_engine.services import generate_markdown_from_code

    logger.info("Task started — doc_id=%s repo_url=%s", doc_id, repo_url)

    try:
        doc = Documentation.objects.get(pk=doc_id)
    except Documentation.DoesNotExist:
        logger.error("Documentation pk=%s not found — aborting task.", doc_id)
        return

    # ── 1. Mark as processing ────────────────────────────────────────────────
    doc.status = Documentation.Status.PROCESSING
    doc.save(update_fields=["status", "updated_at"])

    try:
        # ── 2. Obtain source code ────────────────────────────────────────────
        # TODO: Replace with real repository cloning / GitHub API fetch.
        logger.info(
            "Using mock source code for repo=%s (real cloning not yet implemented).",
            repo_url,
        )
        code_to_document: str = _MOCK_CODE

        # ── 3. Call LLM ──────────────────────────────────────────────────────
        markdown: str = generate_markdown_from_code(
            code_string=code_to_document,
            model_name=doc.model_used,
        )

        # ── 4. Persist result ────────────────────────────────────────────────
        doc.markdown_content = markdown
        doc.status = Documentation.Status.COMPLETED
        doc.save(update_fields=["markdown_content", "status", "updated_at"])

        logger.info("Documentation pk=%s completed successfully.", doc_id)

    except Exception as exc:
        logger.exception(
            "Documentation pk=%s failed: %s — retrying if attempts remain.",
            doc_id,
            exc,
        )
        doc.status = Documentation.Status.FAILED
        doc.save(update_fields=["status", "updated_at"])

        # Retry with exponential back-off unless retries are exhausted
        raise self.retry(exc=exc) from exc