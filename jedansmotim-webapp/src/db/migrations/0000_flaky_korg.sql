CREATE TYPE "public"."status_kviza" AS ENUM('PLANIRAN', 'PRIJAVE_OTVORENE', 'U_TOKU', 'ZAVRSEN');--> statement-breakpoint
CREATE TYPE "public"."status_prijave" AS ENUM('NA_CEKANJU', 'POTVRDJENA', 'OTKAZANA');--> statement-breakpoint
CREATE TYPE "public"."uloga" AS ENUM('ADMIN', 'ORGANIZATOR', 'UCESNIK');--> statement-breakpoint
CREATE TABLE "korisnici" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ime" varchar(100) NOT NULL,
	"email" varchar(255) NOT NULL,
	"lozinka_hash" varchar(255) NOT NULL,
	"uloga" "uloga" DEFAULT 'UCESNIK' NOT NULL,
	"napravljeno_u" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "korisnici_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "kvizovi" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"naziv" varchar(150) NOT NULL,
	"datum" timestamp NOT NULL,
	"lokacija" varchar(200) NOT NULL,
	"opis" text,
	"humanitarna_svrha" text,
	"status" "status_kviza" DEFAULT 'PLANIRAN' NOT NULL,
	"max_clanova" integer DEFAULT 6 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rezultati" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ucesce_id" uuid NOT NULL,
	"runda_id" uuid NOT NULL,
	"bodovi" numeric(6, 1) NOT NULL,
	CONSTRAINT "rezultati_ucesce_id_runda_id_unique" UNIQUE("ucesce_id","runda_id")
);
--> statement-breakpoint
CREATE TABLE "runde" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"kviz_id" uuid NOT NULL,
	"redni_broj" integer NOT NULL,
	"naziv" varchar(100) NOT NULL,
	"tip" varchar(50),
	"max_bodova" numeric(6, 1) NOT NULL,
	CONSTRAINT "runde_kviz_id_redni_broj_unique" UNIQUE("kviz_id","redni_broj")
);
--> statement-breakpoint
CREATE TABLE "timovi" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"naziv" varchar(100) NOT NULL,
	"kapiten_id" uuid NOT NULL,
	CONSTRAINT "timovi_naziv_unique" UNIQUE("naziv")
);
--> statement-breakpoint
CREATE TABLE "ucesca" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"kviz_id" uuid NOT NULL,
	"tim_id" uuid NOT NULL,
	"prijavio_id" uuid NOT NULL,
	"broj_clanova" integer NOT NULL,
	"kontakt_telefon" varchar(30) NOT NULL,
	"saglasnost_foto" boolean DEFAULT false NOT NULL,
	"status" "status_prijave" DEFAULT 'NA_CEKANJU' NOT NULL,
	"napravljeno_u" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ucesca_kviz_id_tim_id_unique" UNIQUE("kviz_id","tim_id")
);
--> statement-breakpoint
ALTER TABLE "rezultati" ADD CONSTRAINT "rezultati_ucesce_id_ucesca_id_fk" FOREIGN KEY ("ucesce_id") REFERENCES "public"."ucesca"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rezultati" ADD CONSTRAINT "rezultati_runda_id_runde_id_fk" FOREIGN KEY ("runda_id") REFERENCES "public"."runde"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "runde" ADD CONSTRAINT "runde_kviz_id_kvizovi_id_fk" FOREIGN KEY ("kviz_id") REFERENCES "public"."kvizovi"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "timovi" ADD CONSTRAINT "timovi_kapiten_id_korisnici_id_fk" FOREIGN KEY ("kapiten_id") REFERENCES "public"."korisnici"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ucesca" ADD CONSTRAINT "ucesca_kviz_id_kvizovi_id_fk" FOREIGN KEY ("kviz_id") REFERENCES "public"."kvizovi"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ucesca" ADD CONSTRAINT "ucesca_tim_id_timovi_id_fk" FOREIGN KEY ("tim_id") REFERENCES "public"."timovi"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ucesca" ADD CONSTRAINT "ucesca_prijavio_id_korisnici_id_fk" FOREIGN KEY ("prijavio_id") REFERENCES "public"."korisnici"("id") ON DELETE no action ON UPDATE no action;