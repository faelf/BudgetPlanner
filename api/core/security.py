import bcrypt


def hash_password(plain_password: str) -> str:
    """Hash a plaintext password using bcrypt for safe database storage."""
    plain_password_bytes = plain_password.encode('utf-8')
    hashed_password_bytes = bcrypt.hashpw(plain_password_bytes, bcrypt.gensalt())
    return hashed_password_bytes.decode('utf-8')


def verify_password(plain_password: str, stored_password_hash: str) -> bool:
    """Verify a plaintext password against a stored bcrypt password hash."""
    plain_password_bytes = plain_password.encode('utf-8')
    stored_hash_bytes = stored_password_hash.encode('utf-8')
    return bcrypt.checkpw(plain_password_bytes, stored_hash_bytes)
