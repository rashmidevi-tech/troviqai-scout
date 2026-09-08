from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator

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


@app.post("/api/company/summary", response_model=CompanySummaryResponse)
def get_company_summary(request: CompanySummaryRequest):
    return CompanySummaryResponse(
        company=request.company,
        status="not_implemented",
        message="Company summary generation will be implemented in a future step.",
    )