from fastapi import APIRouter

from .create import router as create_user_router
from .delete import router as delete_user_router
from .get import router as get_user_router
from .update import router as update_user_router

OPENAPI_TAG = 'User'

router = APIRouter(prefix='/api/user', tags=[OPENAPI_TAG])

router.include_router(create_user_router)
router.include_router(get_user_router)
router.include_router(delete_user_router)
router.include_router(update_user_router)
