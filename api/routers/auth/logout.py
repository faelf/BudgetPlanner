from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from api.core.config import SESSION_COOKIE_NAME
from api.core.dependencies import get_current_session
from api.database.models.session import UserSession
from api.database.schema.general import DescriptionResponse, ErrorDetailResponse
from api.database.session import get_database_session

router = APIRouter()

LOGOUT_ENDPOINT_CONFIG = {
    'response_model': DescriptionResponse,
    'status_code': 200,
    'summary': 'Log out the current user',
    'responses': {
        200: {
            'model': DescriptionResponse,
            'description': 'Session ended successfully.',
        },
        401: {
            'model': ErrorDetailResponse,
            'description': 'Authentication is required.',
        },
    },
}


@router.post('/logout', **LOGOUT_ENDPOINT_CONFIG)
def logout_user(
    response: Response,
    active_session: UserSession = Depends(get_current_session),
    database_session: Session = Depends(get_database_session),
) -> DescriptionResponse:
    """Revoke the current user session in the database and clear the session cookie."""
    database_session.delete(active_session)
    database_session.commit()
    response.delete_cookie(key=SESSION_COOKIE_NAME)

    return DescriptionResponse(description='Logged out successfully')
