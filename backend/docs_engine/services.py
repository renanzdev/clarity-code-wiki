"""AI generation service for Clarity.

Wraps the OpenRouter API using the official ``openai`` Python package with a
custom ``base_url``. All API calls are synchronous (called from Celery workers,
not from the Django request/response cycle).
"""
from __future__ import annotations

import logging
from typing import Final

from django.conf import settings
from openai import OpenAI

logger = logging.getLogger(__name__)

# ─── System prompt ────────────────────────────────────────────────────────────
_SYSTEM_PROMPT: Final[str] = """
You are a Senior Software Architect and Technical Writer.
Your task is to analyse the source code provided by the user and produce
**professional, exhaustive Markdown documentation** suitable for a developer wiki.

Rules you MUST follow:
1. Structure the output with clear Markdown headings (##, ###).
2. Begin with a "## Overview" section summarising the module's purpose.
3. Document every public class, function, and constant with:
   - A description of its responsibility.
   - Its parameters/arguments (name, type, purpose).
   - Its return value and type.
   - Any notable side-effects or exceptions raised.
4. Include a "## Architecture Notes" section describing design patterns,
   data flow, and dependencies if they are evident in the code.
5. Include a "## Usage Example" section with at least one realistic code snippet
   in a fenced code block.
6. Write in clear, professional British English.
7. Do NOT include opinions or subjective quality assessments.
8. Output ONLY the Markdown — no preamble, no "Here is your documentation:".
""".strip()


def _build_client() -> OpenAI:
    """Instantiate an OpenAI-compatible client pointed at OpenRouter.

    Returns:
        A configured ``openai.OpenAI`` client instance.

    Raises:
        RuntimeError: If ``OPENROUTER_API_KEY`` is not set.
    """
    api_key: str = settings.OPENROUTER_API_KEY
    if not api_key:
        raise RuntimeError(
            "OPENROUTER_API_KEY is not set. "
            "Add it to your .env file or environment variables."
        )
    return OpenAI(
        api_key=api_key,
        base_url=settings.OPENROUTER_BASE_URL,
    )


def generate_markdown_from_code(code_string: str, model_name: str) -> str:
    """Send source code to the LLM and return generated Markdown documentation.

    Args:
        code_string: Raw source code (any language) to be documented.
        model_name: OpenRouter model identifier, e.g. ``"openai/gpt-4o-mini"``.

    Returns:
        A Markdown string containing the generated documentation.

    Raises:
        RuntimeError: If the API key is missing.
        openai.OpenAIError: On API communication failures (propagated to caller).
    """
    client = _build_client()

    logger.info("Calling OpenRouter model=%s for documentation generation.", model_name)

    response = client.chat.completions.create(
        model=model_name,
        messages=[
            {"role": "system", "content": _SYSTEM_PROMPT},
            {
                "role": "user",
                "content": (
                    "Please document the following source code:\n\n"
                    f"```\n{code_string}\n```"
                ),
            },
        ],
        temperature=0.2,
        max_tokens=4096,
    )

    content: str = response.choices[0].message.content or ""
    logger.info("OpenRouter response received (%d chars).", len(content))
    return content