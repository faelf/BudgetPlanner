from fastapi import APIRouter, Depends

from api.core.dependencies import get_current_session
from api.database.models.session import UserSession
from api.database.schema.general import ErrorDetailResponse
from api.database.schema.user import SessionInfoResponse

router = APIRouter()

CURRENT_SESSION_ENDPOINT_CONFIG = {
    'response_model': SessionInfoResponse,
    'status_code': 200,
    'summary': 'Get the current session',
    'responses': {
        200: {
            'model': SessionInfoResponse,
            'description': 'Current session information.',
        },
        401: {
            'model': ErrorDetailResponse,
            'description': 'Authentication is required.',
        },
    },
}


@router.get('/session', **CURRENT_SESSION_ENDPOINT_CONFIG)
def get_current_session_info(
    active_session: UserSession = Depends(get_current_session),
) -> SessionInfoResponse:
    """Return metadata for the currently authenticated session."""
    return SessionInfoResponse(
        session_id=active_session.id,
        user_id=active_session.user_id,
        expires_at=active_session.expires_at,
    )
