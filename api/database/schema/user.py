from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    username: str
    email: str


class UserCreateRequest(BaseModel):
    username: str
    email: str
    password: str


class UserUpdateRequest(BaseModel):
    username: str | None = None
    email: str | None = None


class UserConflictDetail(BaseModel):
    field: str
    message: str


class UserLoginRequest(BaseModel):
    username: str
    password: str


class SessionInfoResponse(BaseModel):
    session_id: UUID
    user_id: UUID
    expires_at: datetime
