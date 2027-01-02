DROP TABLE IF EXISTS Doodleboard;
CREATE TABLE Doodleboard (
    id INTEGER PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    image_data BLOB NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    accepted_at TIMESTAMP
);