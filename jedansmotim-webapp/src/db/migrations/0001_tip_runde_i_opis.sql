CREATE TYPE "public"."tip_runde" AS ENUM('BLIC', 'STANDARDNA');--> statement-breakpoint
ALTER TABLE "runde" DROP COLUMN "tip";--> statement-breakpoint
ALTER TABLE "runde" ADD COLUMN "tip" "tip_runde" DEFAULT 'STANDARDNA' NOT NULL;--> statement-breakpoint
ALTER TABLE "runde" ADD COLUMN "opis" text;