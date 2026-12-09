USE football_stats;
INSERT INTO player_stats (match_id, player_id, minutes_played, goals, assists, yellow_cards, red_cards) VALUES
-- Jogos Primeira Liga (match_id 1 a 6)
(1, 1, 90, 0, 0, 0, 0),   -- Diogo Costa (Porto) no Porto vs Benfica
(1, 2, 85, 1, 0, 1, 0),   -- Di María (Benfica) no Porto vs Benfica
(2, 3, 90, 2, 1, 0, 0),   -- Gyökeres (Sporting) no Sporting vs Braga
(2, 4, 90, 1, 0, 0, 0),   -- Ricardo Horta (Braga) no Sporting vs Braga
(3, 5, 90, 1, 0, 1, 0),   -- Tiago Silva (Vitória SC)
(3, 6, 88, 0, 0, 1, 0),   -- Seba Pérez (Boavista)
(4, 2, 90, 1, 1, 0, 0),   -- Di María (Benfica) no Benfica vs Sporting
(4, 3, 90, 2, 0, 1, 0),   -- Gyökeres (Sporting) no Benfica vs Sporting
(5, 4, 90, 1, 0, 0, 0),   -- Ricardo Horta (Braga)
(5, 1, 90, 0, 0, 0, 0),   -- Diogo Costa (Porto)
(6, 7, 90, 1, 1, 0, 0),   -- Gustavo Sá (Famalicão)
(6, 8, 90, 1, 0, 0, 0),   -- Félix Correia (Gil Vicente)

-- Jogos Premier League (match_id 7 a 12)
(7, 19, 90, 1, 1, 0, 0),  -- Bukayo Saka (Arsenal) no Arsenal vs Man City
(7, 31, 90, 2, 0, 0, 0),  -- Erling Haaland (Man City) no Arsenal vs Man City
(8, 30, 90, 2, 1, 0, 0),  -- Mo Salah (Liverpool) no Liverpool vs Man Utd
(8, 32, 90, 0, 0, 1, 0),  -- Bruno Fernandes (Man Utd) no Liverpool vs Man Utd
(9, 24, 90, 1, 1, 0, 0),  -- Cole Palmer (Chelsea)
(9, 36, 90, 1, 0, 0, 0),  -- Son (Tottenham)
(10, 20, 82, 1, 0, 0, 0), -- Ollie Watkins (Aston Villa)
(10, 33, 90, 1, 0, 1, 0), -- Alexander Isak (Newcastle)
(11, 31, 90, 1, 0, 0, 0), -- Erling Haaland (Man City)
(11, 30, 90, 1, 1, 0, 0), -- Mo Salah (Liverpool)
(12, 32, 90, 1, 0, 1, 0), -- Bruno Fernandes (Man Utd)
(12, 19, 87, 1, 2, 0, 0), -- Bukayo Saka (Arsenal)

-- Jogos Ligue 1 & Bundesliga (match_id 13 a 24)
(13, 39, 90, 2, 1, 0, 0), -- Dembélé (PSG)
(13, 40, 90, 1, 0, 1, 0), -- Greenwood (Marseille)
(14, 41, 86, 1, 1, 0, 0), -- Golovin (Monaco)
(14, 43, 90, 2, 0, 0, 0), -- Lacazette (Lyon)
(19, 57, 90, 2, 1, 0, 0), -- Harry Kane (Bayern)
(19, 58, 90, 1, 1, 0, 0), -- Julian Brandt (Dortmund)
(20, 59, 90, 1, 1, 0, 0), -- Florian Wirtz (Leverkusen)
(20, 60, 88, 1, 0, 1, 0), -- Xavi Simons (RB Leipzig)

-- Jogos La Liga (match_id 25 a 30)
(25, 75, 90, 2, 0, 1, 0), -- Vini Jr (Real Madrid) no El Clásico
(25, 76, 90, 1, 2, 0, 0), -- Lamine Yamal (Barcelona) no El Clásico
(26, 77, 90, 1, 0, 0, 0), -- Griezmann (Atlético Madrid)
(28, 76, 90, 1, 1, 0, 0); -- Lamine Yamal (Barcelona)