import os

from firecrawl import Firecrawl


class FirecrawlServiceError(Exception):
    """Raised when Firecrawl cannot successfully crawl the requested company."""


def _is_url(value: str) -> bool:
    value = value.strip()
    if value.startswith("http://") or value.startswith("https://"):
        return True
    # crude check for a bare domain like "microsoft.com" (no spaces, has a dot)
    return "." in value and " " not in value


def _get_client() -> Firecrawl:
    api_key = os.getenv("FIRECRAWL_API_KEY")
    if not api_key:
        raise FirecrawlServiceError("Firecrawl API key is not configured on the server.")
    return Firecrawl(api_key=api_key)


def crawl_company(company: str) -> str:
    """
    Given a company name or URL, use Firecrawl to fetch website content
    in Markdown format, suitable for later LLM processing.
    Raises FirecrawlServiceError on any failure.
    """
    target = company.strip()
    firecrawl = _get_client()

    try:
        if _is_url(target):
            url = target if target.startswith("http") else f"https://{target}"
            result = firecrawl.scrape(url, formats=["markdown"])
            markdown = getattr(result, "markdown", None)
        else:
            search_results = firecrawl.search(
                target,
                limit=1,
                scrape_options={"formats": ["markdown"]},
            )
            web_results = getattr(search_results, "web", None) or []
            if not web_results:
                raise FirecrawlServiceError(
                    "Firecrawl could not find a website for this company."
                )
            markdown = getattr(web_results[0], "markdown", None)
    except FirecrawlServiceError:
        raise
    except Exception as exc:
        raise FirecrawlServiceError(
            "Firecrawl was unable to crawl the target. Please try again."
        ) from exc

    if not markdown:
        raise FirecrawlServiceError("Firecrawl did not return any content for this company.")

    return markdown