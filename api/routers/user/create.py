from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from api.core.security import hash_password
from api.database.models.user import User
from api.database.schema.user import UserConflictDetail, UserCreateRequest, UserResponse
from api.database.session import get_database_session

router = APIRouter()

CREATE_USER_ENDPOINT_CONFIG = {
    'response_model': UserResponse,
    'status_code': 201,
    'summary': 'Create a new user',
    'responses': {
        201: {
            'model': UserResponse,
            'description': 'User is added to the database.',
        },
        409: {
            'model': UserConflictDetail,
            'description': 'Username or email already exists.',
        },
    },
}


@router.post('/create', **CREATE_USER_ENDPOINT_CONFIG)
def create_user(
    user_data: UserCreateRequest,
    database_session: Session = Depends(get_database_session),
) -> User:
    """Register a new user after ensuring both username and email are unique."""
    existing_user_by_username = (
        database_session.query(User)
        .filter(User.username == user_data.username)
        .first()
    )

    if existing_user_by_username:
        raise HTTPException(
            status_code=409,
            detail={
                'field': 'username',
                'message': 'User already exists',
            },
        )

    existing_user_by_email = (
        database_session.query(User)
        .filter(User.email == user_data.email)
        .first()
    )

    if existing_user_by_email:
        raise HTTPException(
            status_code=409,
            detail={
                'field': 'email',
                'message': 'Email already exists',
            },
        )

    new_user = User(
        username=user_data.username,
        email=user_data.email,
        password_hash=hash_password(user_data.password),
    )

    database_session.add(new_user)
    database_session.commit()
    database_session.refresh(new_user)

    return new_user
