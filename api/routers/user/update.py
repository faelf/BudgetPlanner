from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from api.database.models.user import User
from api.database.schema.general import ErrorDetailResponse
from api.database.schema.user import (
    UserConflictDetail,
    UserResponse,
    UserUpdateRequest,
)
from api.database.session import get_database_session

router = APIRouter()

UPDATE_USER_ENDPOINT_CONFIG = {
    'response_model': UserResponse,
    'status_code': 200,
    'summary': 'Update an existing user',
    'responses': {
        200: {
            'model': UserResponse,
            'description': 'User updated successfully.',
        },
        400: {
            'model': UserConflictDetail,
            'description': 'Invalid username or email value.',
        },
        404: {
            'model': ErrorDetailResponse,
            'description': 'User not found.',
        },
        409: {
            'model': UserConflictDetail,
            'description': 'Username or email already exists.',
        },
    },
}


@router.patch('/update/{user_id}', **UPDATE_USER_ENDPOINT_CONFIG)
def update_user(
    user_id: UUID,
    user_data: UserUpdateRequest,
    database_session: Session = Depends(get_database_session),
) -> User:
    """Update a user's username and/or email address after checking uniqueness."""
    existing_user = (
        database_session.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not existing_user:
        raise HTTPException(status_code=404, detail='User not found')

    if user_data.username is not None:
        cleaned_username = user_data.username.strip()

        if not cleaned_username:
            raise HTTPException(
                status_code=400,
                detail={
                    'field': 'username',
                    'message': 'Username cannot be empty',
                },
            )

        if cleaned_username != existing_user.username:
            conflicting_user = (
                database_session.query(User)
                .filter(User.username == cleaned_username, User.id != user_id)
                .first()
            )
            if conflicting_user:
                raise HTTPException(
                    status_code=409,
                    detail={
                        'field': 'username',
                        'message': 'Username already exists',
                    },
                )
            existing_user.username = cleaned_username

    if user_data.email is not None:
        cleaned_email = user_data.email.strip()

        if not cleaned_email:
            raise HTTPException(
                status_code=400,
                detail={
                    'field': 'email',
                    'message': 'Email cannot be empty',
                },
            )

        if cleaned_email != existing_user.email:
            conflicting_user = (
                database_session.query(User)
                .filter(User.email == cleaned_email, User.id != user_id)
                .first()
            )
            if conflicting_user:
                raise HTTPException(
                    status_code=409,
                    detail={
                        'field': 'email',
                        'message': 'Email already exists',
                    },
                )
            existing_user.email = cleaned_email

    database_session.commit()
    database_session.refresh(existing_user)

    return existing_user
