USE football_stats;

INSERT INTO matches (home_club_id, away_club_id, match_date, stadium, round, home_goals, away_goals) VALUES
-- Primeira Liga (Portugal)
(1, 2, '2026-08-16 20:30:00', 'Estádio do Dragão', 1, 2, 1),
(3, 4, '2026-08-17 20:30:00', 'Estádio José Alvalade', 1, 3, 1),
(5, 6, '2026-08-23 18:00:00', 'Estádio D. Afonso Henriques', 2, 1, 0),
(2, 3, '2026-08-24 20:30:00', 'Estádio da Luz', 2, 2, 2),
(4, 1, '2026-08-30 20:30:00', 'Estádio Municipal de Braga', 3, 1, 2),
(7, 8, '2026-08-31 15:30:00', 'Estádio Municipal 22 de Junho', 3, 2, 1),

-- Premier League (Inglaterra)
(19, 31, '2026-09-12 17:30:00', 'Emirates Stadium', 4, 2, 2),
(30, 32, '2026-09-13 16:30:00', 'Anfield', 4, 3, 0),
(24, 36, '2026-09-19 15:00:00', 'Stamford Bridge', 5, 2, 1),
(20, 33, '2026-09-20 14:00:00', 'Villa Park', 5, 1, 1),
(31, 30, '2026-09-26 12:30:00', 'Etihad Stadium', 6, 1, 2),
(32, 19, '2026-09-27 16:30:00', 'Old Trafford', 6, 1, 3),

-- Ligue 1 (França)
(39, 40, '2026-10-03 20:00:00', 'Parc des Princes', 7, 3, 1),
(41, 43, '2026-10-04 19:45:00', 'Stade Louis II', 7, 2, 2),
(42, 44, '2026-10-17 18:00:00', 'Stade Pierre-Mauroy', 8, 1, 0),
(40, 41, '2026-10-18 20:00:00', 'Stade Vélodrome', 8, 2, 1),
(43, 39, '2026-10-24 20:00:00', 'Groupama Stadium', 9, 1, 4),
(45, 46, '2026-10-25 16:00:00', 'Stade Bollaert-Delelis', 9, 2, 0),

-- Bundesliga (Alemanha)
(57, 58, '2026-11-01 17:30:00', 'Allianz Arena', 10, 3, 2),
(59, 60, '2026-11-02 14:30:00', 'BayArena', 10, 2, 1),
(61, 62, '2026-11-07 14:30:00', 'Red Bull Arena', 11, 2, 2),
(58, 59, '2026-11-08 17:30:00', 'Signal Iduna Park', 11, 1, 1),
(62, 57, '2026-11-21 17:30:00', 'Deutsche Bank Park', 12, 1, 3),
(61, 63, '2026-11-22 14:30:00', 'MHPArena', 12, 3, 1),

-- La Liga (Espanha)
(75, 76, '2026-11-28 20:00:00', 'Estádio Santiago Bernabéu', 13, 2, 3),
(77, 78, '2026-11-29 18:30:00', 'Estádio Cívitas Metropolitano', 13, 1, 0),
(79, 80, '2026-12-05 17:30:00', 'Reale Arena', 14, 2, 2),
(76, 77, '2026-12-06 20:00:00', 'Spotify Camp Nou', 14, 2, 1),
(81, 82, '2026-12-12 15:15:00', 'Estádio de la Cerámica', 15, 3, 0),
(83, 75, '2026-12-13 20:00:00', 'Estádio Ramón Sánchez-Pizjuán', 15, 1, 2);