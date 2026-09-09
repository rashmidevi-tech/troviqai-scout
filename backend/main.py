import re

from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator

from services.firecrawl_service import FirecrawlServiceError, crawl_company
from services.llm_service import LLMServiceError, generate_company_summary
from services.sendgrid_service import SendGridServiceError, send_invitation_email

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

class InviteRequest(BaseModel):
    name: str
    email: str

    @field_validator("name")
    @classmethod
    def name_must_be_valid(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("name must not be empty")
        if value != value.strip():
            raise ValueError("name must not start or end with whitespace")
        if not re.match(r"^[A-Za-z\s]+$", value):
            raise ValueError("name must contain letters and spaces only")
        return value

    @field_validator("email")
    @classmethod
    def email_must_be_valid(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("email must not be empty")
        if value != value.strip():
            raise ValueError("email must not start or end with whitespace")
        if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", value):
            raise ValueError("email must be a valid email address")
        return value

class InviteResponse(BaseModel):
    name: str
    email: str
    status: str
    message: str

class CompanySummaryResponse(BaseModel):
    company: str
    status: str
    message: str
    crawled_content: str
    summary: str
    service_count: int
    buyer_icp_count: int


@app.post("/api/company/summary", response_model=CompanySummaryResponse)
def get_company_summary(request: CompanySummaryRequest):
    try:
        content = crawl_company(request.company)
    except FirecrawlServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    try:
        result = generate_company_summary(request.company, content)
    except LLMServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    preview = content[:2000]

    return CompanySummaryResponse(
        company=request.company,
        status="summarized",
        message="Company summary generated successfully.",
        crawled_content=preview,
        summary=result.summary,
        service_count=result.service_count,
        buyer_icp_count=result.buyer_icp_count,
    )

@app.post("/api/admin/invite", response_model=InviteResponse)
def invite_user(request: InviteRequest):
    try:
        send_invitation_email(request.name, request.email)
    except SendGridServiceError as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    return InviteResponse(
        name=request.name,
        email=request.email,
        status="sent",
        message="Invitation email sent successfully.",
    )