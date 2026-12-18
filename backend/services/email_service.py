
import os
import smtplib
from email.message import EmailMessage


class EmailServiceError(Exception):
    """Raised when an invitation email cannot be sent."""


def send_invitation_email(name: str, email: str) -> None:
    smtp_email = os.getenv("SMTP_EMAIL")
    smtp_password = os.getenv("SMTP_APP_PASSWORD")

    if not smtp_email or not smtp_password:
        raise EmailServiceError(
            "Gmail SMTP credentials are not configured on the server."
        )

    message = EmailMessage()
    message["Subject"] = "You've been invited to TroviqAI Scout"
    message["From"] = smtp_email
    message["To"] = email

    message.set_content(
        f"Hi {name},\n\n"
        "You have been invited to join the TroviqAI Scout workspace. "
        "You can access the workspace using the link your admin has shared with you.\n\n"
        "Welcome aboard!\n"
        "The TroviqAI Scout Team"
    )

    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=20) as server:
            server.starttls()
            server.login(smtp_email, smtp_password)
            server.send_message(message)

    except Exception as exc:
        print(f"Gmail SMTP error: {type(exc).__name__}: {exc}")
        raise EmailServiceError(
            "Unable to send the invitation email at this time. Please try again."
        ) from exc
