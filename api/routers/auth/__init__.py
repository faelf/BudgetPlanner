from fastapi import APIRouter

from .login import router as login_router
from .logout import router as logout_router
from .me import router as current_user_router
from .session import router as current_session_router

OPENAPI_TAG = 'Authentication'

router = APIRouter(prefix='/api/auth', tags=[OPENAPI_TAG])

router.include_router(login_router)
router.include_router(logout_router)
router.include_router(current_session_router)
router.include_router(current_user_router)
