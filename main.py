from fastapi import FastAPI

from api.database.session import Base, engine
from api.routers.auth import OPENAPI_TAG as AUTH_OPENAPI_TAG
from api.routers.auth import router as auth_router
from api.routers.user import OPENAPI_TAG as USER_OPENAPI_TAG
from api.routers.user import router as user_router

Base.metadata.create_all(bind=engine)

OPENAPI_TAGS = [
    {
        'name': USER_OPENAPI_TAG,
        'description': (
            'Operations related to user data, including creating, retrieving, updating, and deleting users.'
        ),
    },
    {
        'name': AUTH_OPENAPI_TAG,
        'description': (
            'Operations related to authentication, including login, logout, sessions, and the current authenticated user.'
        ),
    },
]

app = FastAPI(
    title='Budget Planner',
    description='REST API services for the Budget Planner application.',
    version='1.0.0',
    docs_url='/docs',
    redoc_url='/redoc',
    openapi_tags=OPENAPI_TAGS,
)

app.include_router(user_router)
app.include_router(auth_router)
