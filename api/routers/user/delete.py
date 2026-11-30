from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from api.database.models.user import User
from api.database.schema.general import ErrorDetailResponse
from api.database.session import get_database_session

router = APIRouter()

DELETE_USER_ENDPOINT_CONFIG = {
    'status_code': 204,
    'summary': 'Delete an existing user',
    'responses': {
        204: {
            'description': 'User successfully deleted.',
        },
        404: {
            'model': ErrorDetailResponse,
            'description': 'User not found.',
        },
    },
}


@router.delete('/delete/{user_id}', **DELETE_USER_ENDPOINT_CONFIG)
def delete_user(
    user_id: UUID,
    database_session: Session = Depends(get_database_session),
) -> None:
    """Permanently delete a user account by its UUID."""
    existing_user = (
        database_session.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not existing_user:
        raise HTTPException(status_code=404, detail='User not found')

    database_session.delete(existing_user)
    database_session.commit()

    return None
