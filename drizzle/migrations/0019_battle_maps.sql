CREATE TABLE IF NOT EXISTS `battle_maps` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`state` text NOT NULL,
	`version` integer DEFAULT 1 NOT NULL,
	`channel_id` text,
	`message_id` text,
	`published_version` integer
);
