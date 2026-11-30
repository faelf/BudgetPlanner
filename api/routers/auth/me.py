from fastapi import APIRouter, Depends

from api.core.dependencies import get_current_user
from api.database.models.user import User
from api.database.schema.general import ErrorDetailResponse
from api.database.schema.user import UserResponse

router = APIRouter()

CURRENT_USER_ENDPOINT_CONFIG = {
    'response_model': UserResponse,
    'status_code': 200,
    'summary': 'Get the current user',
    'responses': {
        200: {
            'model': UserResponse,
            'description': 'The currently authenticated user.',
        },
        401: {
            'model': ErrorDetailResponse,
            'description': 'Authentication is required.',
        },
    },
}


@router.get('/me', **CURRENT_USER_ENDPOINT_CONFIG)
def get_authenticated_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Return the profile of the currently authenticated user."""
    return current_user
