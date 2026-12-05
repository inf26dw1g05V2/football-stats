CREATE DATABASE football_stats;
CREATE TABLE clubs(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    acronym CHAR(3) NOT NULL CHECK (CHAR_LENGTH(acronym) = 3 AND BINARY acronym = UPPER(acronym)),
    city VARCHAR(100) NOT NULL,
    stadium VARCHAR(100) NOT NULL UNIQUE,
    founded_date DATE Not NULL
);
CREATE TABLE players(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    nick_name VARCHAR(100) NOT NULL,
    heigth_cm INT NOT NULL DEFAULT 180 CHECK(heigth_cm BETWEEN 147 AND 230),
    weight_kg DECIMAL (5,2) NOT NULL DEFAULT 75.00 CHECK(weight_kg BETWEEN 40.00 AND 130.00),
    position ENUM('GK','CB','SW','RB','LB','RWB','LWB','CDM','CM','CAM','RM','LM','RW','LW','CF','ST') NOT NULL,
    shirt_number INT NOT NULL CHECK(shirt_number BETWEEN 1 AND 99),
    nacionality CHAR(3) NOT NULL CHECK (CHAR_LENGTH(nacionality) = 3 AND BINARY nacionality = UPPER(nacionality)),
    club_id INT NOT NULL REFERENCES clubs(id) ON DELETE CASCADE
);
CREATE TABLE matches(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    home_club_id INT NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    away_club_id INT NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
    match_date DATETIME NOT NULL,
    stadium VARCHAR(100) NOT NULL REFERENCES clubs(stadium) ON DELETE CASCADE,
    round INT NOT NULL CHECK(round >= 1),
    home_goals INT NOT NULL DEFAULT 0 CHECK (home_goals >= 0),
    away_goals INT NOT NULL DEFAULT 0 CHECK (away_goals >= 0)
);
CREATE TABLE player_stats(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    player_id INT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    minutes_played INT NOT NULL DEFAULT 0 CHECK(minutes_played BETWEEN 0 AND 130),
    goals INT NOT NULL DEFAULT 0 CHECK(goals >= 0),
    assists INT NOT NULL DEFAULT 0 CHECK(assists >= 0),
    yellow_cards INT NOT NULL DEFAULT 0 CHECK(yellow_cards BETWEEN 0 AND 2),
    red_cards INT NOT NULL DEFAULT 0 CHECK(red_cards BETWEEN 0 AND 1)
);