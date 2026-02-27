CREATE TABLE `earlyAccessSignups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`status` enum('pending','confirmed','unsubscribed') NOT NULL DEFAULT 'pending',
	`referralCode` varchar(64),
	`referralCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`confirmedAt` timestamp,
	CONSTRAINT `earlyAccessSignups_id` PRIMARY KEY(`id`),
	CONSTRAINT `earlyAccessSignups_email_unique` UNIQUE(`email`),
	CONSTRAINT `earlyAccessSignups_referralCode_unique` UNIQUE(`referralCode`)
);
