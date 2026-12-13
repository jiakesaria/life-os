CREATE TABLE `planners` (
  `owner` text PRIMARY KEY NOT NULL,
  `revision` integer NOT NULL,
  `payload` text NOT NULL,
  `updated_at` integer NOT NULL
);
