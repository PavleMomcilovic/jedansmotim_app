import "dotenv/config";
import bcrypt from "bcrypt";
import {db} from "./index";
import {korisnici, timovi, kvizovi, runde, ucesca, rezultati} from "./schema";

const hash = await bcrypt.hash("1233", 10);

const id = (n: number) =>
  `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

await db.transaction(async (tx) => {
  await tx.insert(korisnici).values([
    { id: id(1), ime: "Admin", email: "admin@kviz.rs", lozinkaHash: hash, uloga: "ADMIN" },
    { id: id(2), ime: "Organizator", email: "organizator@kviz.rs", lozinkaHash: hash, uloga: "ORGANIZATOR" },
    { id: id(3), ime: "Nikola Tesla", email: "tesla@gmail.com", lozinkaHash: hash },
    { id: id(4), ime: "Petar Petrović", email: "petrovic@gmail.com", lozinkaHash: hash },
  ]).onConflictDoNothing();

  await tx.insert(timovi).values([
    { id: id(10), naziv: "Izijevi agenti", kapitenId: id(3) },
    { id: id(11), naziv: "4 Pio Hrvoca", kapitenId: id(4) },
  ]).onConflictDoNothing();

  await tx.insert(kvizovi).values([
    {
      id: id(20), naziv: "MCU KVIZ", datum: new Date("2026-11-20T19:00:00"),
      lokacija: "Beograd", humanitarnaSvrha: "Pomoć za dečiji dom", status: "ZAVRSEN",
    },
    {
      id: id(21), naziv: "Novogodišnji kviz", datum: new Date("2027-01-14T19:00:00"),
      lokacija: "Beograd", status: "PRIJAVE_OTVORENE",
    },
  ]).onConflictDoNothing();

  await tx.insert(runde).values([
  { id: id(30), kvizId: id(20), redniBroj: 1, naziv: "Opšte znanje", tip: "STANDARDNA",
    opis: "Pitanja iz različitih oblasti, bez ograničenja u vremenu.", maxBodova: "20" },
  { id: id(31), kvizId: id(20), redniBroj: 2, naziv: "Blic", tip: "BLIC",
    opis: "Brza pitanja, odgovor se daje u roku od nekoliko sekundi.", maxBodova: "10" },
  { id: id(32), kvizId: id(20), redniBroj: 3, naziv: "Sve ili ništa", tip: "STANDARDNA",
    opis: "Ekipa osvaja poene samo ako tačno odgovori na sva pitanja runde.", maxBodova: "15" },
]).onConflictDoNothing();

  await tx.insert(ucesca).values([
    { id: id(40), kvizId: id(20), timId: id(10), prijavioId: id(3), brojClanova: 4, kontaktTelefon: "0601234567", saglasnostFoto: true, status: "POTVRDJENA" },
    { id: id(41), kvizId: id(20), timId: id(11), prijavioId: id(4), brojClanova: 3, kontaktTelefon: "0647654321", status: "POTVRDJENA" },
  ]).onConflictDoNothing();

  await tx.insert(rezultati).values([
    { id: id(50), ucesceId: id(40), rundaId: id(30), bodovi: "17.5" },
    { id: id(51), ucesceId: id(40), rundaId: id(31), bodovi: "8" },
    { id: id(52), ucesceId: id(40), rundaId: id(32), bodovi: "15" },
    { id: id(53), ucesceId: id(41), rundaId: id(30), bodovi: "16" },
    { id: id(54), ucesceId: id(41), rundaId: id(31), bodovi: "9.5" },
    { id: id(55), ucesceId: id(41), rundaId: id(32), bodovi: "0" },
  ]).onConflictDoNothing();
});

process.exit(0);