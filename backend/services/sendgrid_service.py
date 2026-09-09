import os

from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail


class SendGridServiceError(Exception):
    """Raised when an invitation email cannot be sent."""


def _get_client() -> SendGridAPIClient:
    api_key = os.getenv("SENDGRID_API_KEY")
    if not api_key:
        raise SendGridServiceError("SendGrid API key is not configured on the server.")
    return SendGridAPIClient(api_key)


def _get_from_email() -> str:
    from_email = os.getenv("SENDGRID_FROM_EMAIL")
    if not from_email:
        raise SendGridServiceError("SendGrid sender email is not configured on the server.")
    return from_email


def send_invitation_email(name: str, email: str) -> None:
    """
    Send a simple invitation email to the given user via SendGrid.
    Raises SendGridServiceError on any failure.
    """
    client = _get_client()
    from_email = _get_from_email()

    subject = "You've been invited to TroviqAI Scout"
    body = (
        f"Hi {name},\n\n"
        "You have been invited to join the TroviqAI Scout workspace. "
        "You can access the workspace using the link your admin has shared with you.\n\n"
        "Welcome aboard!\n"
        "The TroviqAI Scout Team"
    )

    message = Mail(
        from_email=from_email,
        to_emails=email,
        subject=subject,
        plain_text_content=body,
    )

    try:
        response = client.send(message)
    except Exception as exc:
        raise SendGridServiceError(
            "Unable to send the invitation email at this time. Please try again."
        ) from exc

    if response.status_code >= 300:
        raise SendGridServiceError(
            "The email provider rejected the invitation email. Please try again."
        )