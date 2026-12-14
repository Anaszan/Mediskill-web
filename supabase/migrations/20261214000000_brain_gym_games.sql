-- The static brain-gym games (public/brain-gym) now play inside /app/games and save scores, so each needs a games row.
-- tidy_room already exists from the seed catalog.
insert into public.games (code, name, skill, min_age) values
  ('spot_difference', 'Spot the Difference', 'EF', 5),
  ('emotion_reader', 'Emotion Reader', 'EQ', 5),
  ('rule_switch', 'Rule Switch', 'EF', 5),
  ('n_back', 'n-back', 'EF', 5),
  ('tidy_room', 'Tidy Room', 'EF', 5),
  ('focus_fish', 'Focus Fish', 'EF', 5),
  ('code_robot', 'Code a Robot', 'Creative', 5)
on conflict (code) do nothing;
