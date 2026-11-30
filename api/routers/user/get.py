from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from api.database.models.user import User
from api.database.schema.general import ErrorDetailResponse
from api.database.schema.user import UserResponse
from api.database.session import get_database_session

router = APIRouter()

GET_ALL_USERS_ENDPOINT_CONFIG = {
    'response_model': list[UserResponse],
    'status_code': 200,
    'summary': 'Get all users',
    'responses': {
        200: {
            'model': list[UserResponse],
            'description': 'List of all users. Empty if none exist.',
        },
    },
}

@router.get('/get/all', **GET_ALL_USERS_ENDPOINT_CONFIG)
def get_all_users(
    database_session: Session = Depends(get_database_session),
) -> list[User]:
    """Retrieve all registered user accounts."""
    return database_session.query(User).all()

GET_USER_BY_ID_ENDPOINT_CONFIG = {
    'response_model': UserResponse,
    'status_code': 200,
    'summary': 'Get a user by ID',
    'responses': {
        200: {
            'model': UserResponse,
            'description': 'The requested user.',
        },
        404: {
            'model': ErrorDetailResponse,
            'description': 'User not found.',
        },
    },
}

@router.get('/get/{user_id}', **GET_USER_BY_ID_ENDPOINT_CONFIG)
def get_user_by_id(
    user_id: UUID,
    database_session: Session = Depends(get_database_session),
) -> User:
    """Retrieve a single user account by its UUID."""
    matching_user = (
        database_session.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not matching_user:
        raise HTTPException(status_code=404, detail='User not found')

    return matching_user
