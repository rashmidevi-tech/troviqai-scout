from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator

from services.firecrawl_service import FirecrawlServiceError, crawl_company
from services.llm_service import LLMServiceError, generate_company_summary

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


class CompanySummaryRequest(BaseModel):
    company: str

    @field_validator("company")
    @classmethod
    def company_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("company must not be empty or whitespace-only")
        return value


class CompanySummaryResponse(BaseModel):
    company: str
    status: str
    message: str
    crawled_content: str
    summary: str


@app.post("/api/company/summary", response_model=CompanySummaryResponse)
def get_company_summary(request: CompanySummaryRequest):
    try:
        content = crawl_company(request.company)
    except FirecrawlServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    try:
        summary = generate_company_summary(request.company, content)
    except LLMServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    preview = content[:2000]

    return CompanySummaryResponse(
        company=request.company,
        status="summarized",
        message="Company summary generated successfully.",
        crawled_content=preview,
        summary=summary,
    )