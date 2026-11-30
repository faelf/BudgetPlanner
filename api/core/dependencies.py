from datetime import datetime, timezone
from uuid import UUID

from fastapi import Cookie, Depends, HTTPException
from sqlalchemy.orm import Session

from api.core.config import SESSION_COOKIE_NAME
from api.database.models.session import UserSession
from api.database.models.user import User
from api.database.session import get_database_session


def is_session_expired(expires_at: datetime) -> bool:
    """
    Return True if the session expiry timestamp is in the past (UTC).
    """
    utc_expires_at = (
        expires_at.replace(tzinfo=timezone.utc)
        if expires_at.tzinfo is None
        else expires_at.astimezone(timezone.utc)
    )
    return utc_expires_at <= datetime.now(timezone.utc)


def get_current_session(
    session_id: str | None = Cookie(default=None, alias=SESSION_COOKIE_NAME),
    database_session: Session = Depends(get_database_session),
) -> UserSession:
    """Validate the session cookie and return the active UserSession."""
    if not session_id:
        raise HTTPException(status_code=401, detail='Not authenticated')

    try:
        parsed_session_id = UUID(session_id)
    except ValueError:
        raise HTTPException(status_code=401, detail='Invalid session')

    active_session = (
        database_session.query(UserSession)
        .filter(UserSession.id == parsed_session_id)
        .first()
    )

    if not active_session:
        raise HTTPException(status_code=401, detail='Invalid session')

    if is_session_expired(active_session.expires_at):
        raise HTTPException(status_code=401, detail='Session expired')

    return active_session


def get_current_user(
    active_session: UserSession = Depends(get_current_session),
    database_session: Session = Depends(get_database_session),
) -> User:
    """Return the User associated with the current authenticated session."""
    authenticated_user = (
        database_session.query(User)
        .filter(User.id == active_session.user_id)
        .first()
    )

    if not authenticated_user:
        raise HTTPException(status_code=401, detail='User not found')

    return authenticated_user
