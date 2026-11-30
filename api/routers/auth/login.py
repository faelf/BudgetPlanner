from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from api.core.config import SESSION_COOKIE_NAME, SESSION_DURATION_DAYS, settings
from api.core.security import verify_password
from api.database.models.session import UserSession
from api.database.models.user import User
from api.database.schema.general import ErrorDetailResponse
from api.database.schema.user import UserLoginRequest, UserResponse
from api.database.session import get_database_session

router = APIRouter()

LOGIN_ENDPOINT_CONFIG = {
    'response_model': UserResponse,
    'status_code': 200,
    'summary': 'Log in a user',
    'responses': {
        200: {
            'model': UserResponse,
            'description': 'User authenticated successfully and a new session was created.',
        },
        401: {
            'model': ErrorDetailResponse,
            'description': 'Invalid username or password.',
        },
    },
}


@router.post('/login', **LOGIN_ENDPOINT_CONFIG)
def login_user(
    credentials: UserLoginRequest,
    response: Response,
    database_session: Session = Depends(get_database_session),
) -> User:
    """Authenticate a user by username and password, create a session, and set the session cookie."""
    matching_user = (
        database_session.query(User)
        .filter(User.username == credentials.username)
        .first()
    )

    if not matching_user:
        raise HTTPException(status_code=401, detail='Invalid username or password')

    is_password_valid = verify_password(
        credentials.password,
        matching_user.password_hash,
    )

    if not is_password_valid:
        raise HTTPException(status_code=401, detail='Invalid username or password')

    session_expires_at = datetime.now(timezone.utc) + timedelta(days=SESSION_DURATION_DAYS)
    new_session = UserSession(
        user_id=matching_user.id,
        expires_at=session_expires_at,
    )

    database_session.add(new_session)
    database_session.commit()
    database_session.refresh(new_session)

    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=str(new_session.id),
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite='lax',
    )

    return matching_user
