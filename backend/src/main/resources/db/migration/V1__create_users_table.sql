CREATE TABLE users(
    id BIGSERIAL PRIMARY KEY,
    email  VARCHAR(255) NOT NUL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT now(),
);
