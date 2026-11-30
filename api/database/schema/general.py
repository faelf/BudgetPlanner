from pydantic import BaseModel


class DescriptionResponse(BaseModel):
    description: str


class ErrorDetailResponse(BaseModel):
    detail: str
