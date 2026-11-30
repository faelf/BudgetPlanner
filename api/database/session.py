from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from api.core.config import settings


class Base(DeclarativeBase):
    """Shared base class for all SQLAlchemy ORM models."""

    pass


engine_connect_args: dict[str, bool] = {}

if settings.DATABASE_URL.startswith('sqlite'):
    engine_connect_args = {
        # Allow SQLite connections to be shared across request threads.
        'check_same_thread': False,
    }

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=engine_connect_args,
)

SessionFactory = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def get_database_session() -> Generator[Session, None, None]:
    """Provide a scoped SQLAlchemy session per FastAPI request."""
    database_session = SessionFactory()
    try:
        yield database_session
    finally:
        database_session.close()
