import {
  pgTable, pgEnum, uuid, varchar, text, integer,
  boolean, timestamp, numeric, unique,
} from "drizzle-orm/pg-core";

export const ulogaEnum = pgEnum("uloga", ["ADMIN", "ORGANIZATOR", "UCESNIK"]);

export const statusKvizaEnum = pgEnum("status_kviza", [
  "PLANIRAN", "PRIJAVE_OTVORENE", "U_TOKU", "ZAVRSEN",
]);

export const statusPrijaveEnum = pgEnum("status_prijave", [
  "NA_CEKANJU", "POTVRDJENA", "OTKAZANA",
]);

export const tipRundeEnum = pgEnum("tip_runde", ["BLIC", "STANDARDNA"]);

export const korisnici = pgTable("korisnici", {
  id: uuid("id").primaryKey().defaultRandom(),
  ime: varchar("ime", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  lozinkaHash: varchar("lozinka_hash", { length: 255 }).notNull(),
  uloga: ulogaEnum("uloga").notNull().default("UCESNIK"),
  napravljenoU: timestamp("napravljeno_u").notNull().defaultNow(),
});

export const timovi = pgTable("timovi", {
  id: uuid("id").primaryKey().defaultRandom(),
  naziv: varchar("naziv", { length: 100 }).notNull().unique(),
  kapitenId: uuid("kapiten_id").notNull().references(() => korisnici.id),
});

export const kvizovi = pgTable("kvizovi", {
  id: uuid("id").primaryKey().defaultRandom(),
  naziv: varchar("naziv", { length: 150 }).notNull(),
  datum: timestamp("datum").notNull(),
  lokacija: varchar("lokacija", { length: 200 }).notNull(),
  opis: text("opis"),
  humanitarnaSvrha: text("humanitarna_svrha"),
  status: statusKvizaEnum("status").notNull().default("PLANIRAN"),
  maxClanova: integer("max_clanova").notNull().default(6),
});

export const ucesca = pgTable("ucesca", {
  id: uuid("id").primaryKey().defaultRandom(),
  kvizId: uuid("kviz_id").notNull().references(() => kvizovi.id, { onDelete: "cascade" }),
  timId: uuid("tim_id").notNull().references(() => timovi.id),
  prijavioId: uuid("prijavio_id").notNull().references(() => korisnici.id),
  brojClanova: integer("broj_clanova").notNull(),
  kontaktTelefon: varchar("kontakt_telefon", { length: 30 }).notNull(),
  saglasnostFoto: boolean("saglasnost_foto").notNull().default(false),
  status: statusPrijaveEnum("status").notNull().default("NA_CEKANJU"),
  napravljenoU: timestamp("napravljeno_u").notNull().defaultNow(),
}, (t) => [unique().on(t.kvizId, t.timId)]);

export const runde = pgTable("runde", {
  id: uuid("id").primaryKey().defaultRandom(),
  kvizId: uuid("kviz_id").notNull().references(() => kvizovi.id, { onDelete: "cascade" }),
  redniBroj: integer("redni_broj").notNull(),
  naziv: varchar("naziv", { length: 100 }).notNull(),
  opis: text("opis"),
  tip: tipRundeEnum("tip").notNull().default("STANDARDNA"),
  maxBodova: numeric("max_bodova", { precision: 6, scale: 1 }).notNull(),
}, (t) => [unique().on(t.kvizId, t.redniBroj)]);

export const rezultati = pgTable("rezultati", {
  id: uuid("id").primaryKey().defaultRandom(),
  ucesceId: uuid("ucesce_id").notNull().references(() => ucesca.id, { onDelete: "cascade" }),
  rundaId: uuid("runda_id").notNull().references(() => runde.id, { onDelete: "cascade" }),
  bodovi: numeric("bodovi", { precision: 6, scale: 1 }).notNull(),
}, (t) => [unique().on(t.ucesceId, t.rundaId)]);