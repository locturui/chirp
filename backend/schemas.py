from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class TweetBase(BaseModel):
    content: str


class TweetCreate(TweetBase):
    pass


class TweetResponse(TweetBase):
    id: int
    user_id: int
    username: str
    created_at: datetime

    class Config:
        from_attributes = True


class UserBase(BaseModel):
    username: str
    email: str


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: Optional[int] = None
