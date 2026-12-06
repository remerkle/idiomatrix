import type { HemHenHunExercise, HemHenHunRole } from '../types';

// Dutch's classic three-way object-pronoun split — a notoriously tricky point even for
// native speakers, not just learners:
//   hem — singular (he/him), any grammatical role (direct object, indirect object, or
//         after a preposition). There's no singular hen/hun split to worry about.
//   hen — plural, when it's a DIRECT object, or whenever it follows ANY preposition
//         (aan, voor, met, op, ...) — including when that preposition marks what would
//         otherwise be an indirect object ("Ik geef het cadeau aan hen").
//   hun — plural, ONLY for an indirect object with NO preposition ("Ik geef hun het
//         cadeau"). This is the one exception; everywhere else plural is "hen".
// A verb's own separable prefix (e.g. "aanbieden" -> "biedt ... aan") is not a
// preposition governing the pronoun, so it doesn't trigger "hen" — several entries
// below exist specifically to test that trap.
export const HEM_HEN_HUN_RULES: { word: 'hem' | 'hen' | 'hun'; rule: string; detail: string; example: string; translation: string }[] = [
  {
    word: 'hem',
    rule: 'Singular — "him"',
    detail: 'One person, in any role: direct object, indirect object, or after a preposition. No split to worry about.',
    example: 'Ik geef hem het boek. Ik geef het boek aan hem.',
    translation: 'I give him the book. I give the book to him.',
  },
  {
    word: 'hen',
    rule: 'Plural — direct object, or after ANY preposition',
    detail: 'Use "hen" whenever it\'s a direct object, or whenever a preposition (aan, voor, met, op, ...) comes before it — even for an indirect object marked that way.',
    example: 'Ik zie hen. Ik geef het boek aan hen.',
    translation: 'I see them. I give the book to them.',
  },
  {
    word: 'hun',
    rule: 'Plural — indirect object, with NO preposition',
    detail: 'The one case for "hun": an indirect object with nothing (no "aan", "voor", ...) in front of it.',
    example: 'Ik geef hun het boek.',
    translation: 'I give them the book.',
  },
];

type Entry = { sentence: string; correct: 'hem' | 'hen' | 'hun'; translation: string; role: HemHenHunRole; explanation: string };

const SINGULAR_EXPLANATION = "Singular — refers to one person (he/him), so it's always \"hem\", regardless of its role in the sentence.";
const PLURAL_DIRECT_EXPLANATION = 'Plural, direct object — not an indirect object, so it\'s "hen", not "hun".';
const PLURAL_PREP_EXPLANATION = 'Plural, after a preposition — any preposition forces "hen", never "hun", even for what would otherwise be an indirect object.';
const PLURAL_INDIRECT_EXPLANATION = 'Plural, indirect object with NO preposition — this is the one case where Dutch uses "hun" instead of "hen".';
const PLURAL_INDIRECT_SEPARABLE_EXPLANATION = 'Plural, indirect object — the "aan" here belongs to the verb itself (a separable prefix), not a preposition governing the pronoun, so it\'s still "hun".';

// Every sentence is prefixed with a short context clause establishing whether the
// referent is one person or several — the pronoun blank itself never carries enough
// information to disambiguate singular vs. plural ("Ze heeft ___ uitgenodigd." is
// genuinely ambiguous on its own), so without this lead-in the exercise would be
// unsolvable until after answering, when the translation gives it away. The lead-in's
// subject + verb number is the actual clue; its content is otherwise just plausible
// context, not a word-for-word match of the pronoun's antecedent.
const ENTRIES: Entry[] = [
  // hem — singular, any role (15)
  { sentence: 'Pieter werkt in de stad. Ik zie ___ elke dag op het station.', correct: 'hem', translation: 'Pieter works in the city. I see him at the station every day.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn broer wordt morgen jarig. Ik geef ___ een cadeau voor zijn verjaardag.', correct: 'hem', translation: "My brother's birthday is tomorrow. I'm giving him a present for his birthday.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Vandaag is Toms verjaardag. Ik geef het cadeau aan ___.', correct: 'hem', translation: "Today is Tom's birthday. I'm giving the present to him.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze opa is vorig jaar overleden. Wij denken vaak aan ___.', correct: 'hem', translation: 'Our grandpa passed away last year. We often think of him.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Haar vriend woont in Spanje. Zij heeft ___ gisteren gebeld.', correct: 'hem', translation: 'Her boyfriend lives in Spain. She called him yesterday.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Dit is mijn advocaat. Ik vertrouw ___ volledig.', correct: 'hem', translation: 'This is my lawyer. I trust him completely.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn buurman had autopech. Mijn vader heeft ___ geholpen met de auto.', correct: 'hem', translation: 'My neighbor had car trouble. My father helped him with the car.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Dit is onze nieuwe klant. Ik stuur ___ morgen een e-mail.', correct: 'hem', translation: "This is our new client. I'll send him an email tomorrow.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Daan snapt de les niet. De leraar legt het ___ nog een keer uit.', correct: 'hem', translation: "Daan doesn't understand the lesson. The teacher explains it to him again.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn vriend komt zo aan. Ik wacht op ___ bij de ingang.', correct: 'hem', translation: "My friend is arriving soon. I'm waiting for him at the entrance.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze manager wist van de fout. We hebben het probleem met ___ besproken.', correct: 'hem', translation: 'Our manager knew about the mistake. We discussed the problem with him.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Haar collega is net verhuisd. Ze heeft ___ uitgenodigd voor het feest.', correct: 'hem', translation: 'Her colleague just moved. She invited him to the party.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn broertje brak mijn telefoon. Ik ben boos op ___.', correct: 'hem', translation: "My little brother broke my phone. I'm angry with him.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Lucas is op zoek naar informatie. Kun je ___ dit boek geven?', correct: 'hem', translation: 'Lucas is looking for information. Can you give him this book?', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn vader wordt zestig. Ik heb het cadeau voor ___ gekocht.', correct: 'hem', translation: 'My father is turning sixty. I bought the present for him.', role: 'singular', explanation: SINGULAR_EXPLANATION },

  // hen — plural, direct object or after any preposition (15)
  { sentence: 'Mijn collega\'s wonen vlakbij. Ik zie ___ elke dag op het station.', correct: 'hen', translation: 'My colleagues live nearby. I see them at the station every day.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Onze grootouders zijn overleden. Wij denken vaak aan ___.', correct: 'hen', translation: 'Our grandparents passed away. We often think of them.', role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'Haar vriendinnen wonen in Spanje. Zij heeft ___ gisteren gebeld.', correct: 'hen', translation: 'Her friends live in Spain. She called them yesterday.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Dit zijn mijn advocaten. Ik vertrouw ___ volledig.', correct: 'hen', translation: 'These are my lawyers. I trust them completely.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn vrienden komen zo aan. Ik wacht op ___ bij de ingang.', correct: 'hen', translation: "My friends are arriving soon. I'm waiting for them at the entrance.", role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'Onze managers wisten van de fout. We hebben het probleem met ___ besproken.', correct: 'hen', translation: 'Our managers knew about the mistake. We discussed the problem with them.', role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'Haar collega\'s zijn net verhuisd. Ze heeft ___ uitgenodigd voor het feest.', correct: 'hen', translation: 'Her colleagues just moved. She invited them to the party.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn buren maken elke nacht lawaai. Ik ben boos op ___.', correct: 'hen', translation: "My neighbors are noisy every night. I'm angry with them.", role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'Vandaag is hun trouwdag. Ik geef het cadeau aan ___.', correct: 'hen', translation: "Today is their wedding anniversary. I'm giving the present to them.", role: 'plural-prep', explanation: 'Plural, indirect object — but marked by the preposition "aan", so it\'s "hen", not "hun". Compare: "Ik geef hun het cadeau" (no preposition) uses "hun".' },
  { sentence: 'Onze buren hadden autopech. Mijn vader heeft ___ geholpen met de auto.', correct: 'hen', translation: 'Our neighbors had car trouble. My father helped them with the car.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn ouders worden dit jaar dertig jaar getrouwd. Ik heb het cadeau voor ___ gekocht.', correct: 'hen', translation: 'My parents are celebrating thirty years of marriage this year. I bought the present for them.', role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'Twee buurtbewoners zagen het ongeluk. De politie heeft ___ gisteren ondervraagd.', correct: 'hen', translation: 'Two residents saw the accident. The police questioned them yesterday.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Onze katten zijn ontsnapt. Wij zoeken ___ al de hele dag.', correct: 'hen', translation: "Our cats have escaped. We've been looking for them all day.", role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Haar kinderen zijn benieuwd naar de vakantie. Zij laat de foto\'s aan ___ zien.', correct: 'hen', translation: 'Her children are curious about the vacation. She shows the photos to them.', role: 'plural-prep', explanation: 'Plural, indirect object — but marked by the preposition "aan", so it\'s "hen", not "hun".' },
  { sentence: 'De nieuwe studenten kennen de geschiedenis niet. Wij vertellen het verhaal aan ___.', correct: 'hen', translation: "The new students don't know the history. We tell the story to them.", role: 'plural-prep', explanation: 'Plural, indirect object — but marked by the preposition "aan", so it\'s "hen", not "hun".' },

  // hun — plural, indirect object, no preposition (15)
  { sentence: 'Mijn neefjes houden van lezen. Ik geef ___ het boek.', correct: 'hun', translation: 'My little nephews love reading. I give them the book.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Onze nieuwe klanten wachten op een reactie. Ik stuur ___ morgen een e-mail.', correct: 'hun', translation: "Our new clients are waiting for a reply. I'll send them an email tomorrow.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Twee leerlingen snappen de som niet. De leraar legt ___ het antwoord uit.', correct: 'hun', translation: "Two students don't understand the problem. The teacher explains the answer to them.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn collega\'s zoeken informatie over het project. Kun je ___ dit boek geven?', correct: 'hun', translation: 'My colleagues are looking for information about the project. Can you give them this book?', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Onze buren weten nog niets van de verhuizing. Wij vertellen ___ het hele verhaal.', correct: 'hun', translation: "Our neighbors don't know anything about the move yet. We tell them the whole story.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn ouders waren teleurgesteld in mijn cijfers. Ik beloof ___ een beter resultaat.', correct: 'hun', translation: 'My parents were disappointed in my grades. I promise them a better result.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De nieuwe medewerkers kennen het beleid nog niet. Ze laat ___ de nieuwe regels zien.', correct: 'hun', translation: "The new employees don't know the policy yet. She shows them the new rules.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn vrienden beginnen morgen aan hun examens. Ik wens ___ veel succes.', correct: 'hun', translation: 'My friends start their exams tomorrow. I wish them good luck.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De toeristen zijn de weg kwijt. De gids wijst ___ de weg.', correct: 'hun', translation: 'The tourists are lost. The guide shows them the way.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Twee medewerkers dreigden te vertrekken. Hij biedt ___ een nieuwe baan aan.', correct: 'hun', translation: 'Two employees were threatening to leave. He offers them a new job.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_SEPARABLE_EXPLANATION },
  { sentence: 'Mijn buren zoeken een fiets voor hun zoon. Ik verkoop ___ mijn oude fiets.', correct: 'hun', translation: "My neighbors are looking for a bike for their son. I'm selling them my old bike.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Haar vriendinnen zijn hun paraplu vergeten. Zij leent ___ haar paraplu.', correct: 'hun', translation: 'Her friends forgot their umbrella. She lends them her umbrella.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De ondernemers willen een nieuwe winkel openen. De bank schenkt ___ een lening.', correct: 'hun', translation: 'The entrepreneurs want to open a new shop. The bank grants them a loan.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De nieuwe huurders staan voor de deur. Ik overhandig ___ de sleutels.', correct: 'hun', translation: 'The new tenants are at the door. I hand them the keys.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Onze buren zijn net verhuisd. We bieden ___ onze hulp aan.', correct: 'hun', translation: 'Our neighbors just moved. We offer them our help.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_SEPARABLE_EXPLANATION },

  // Second batch (55 more, for 100 total). Several reuse the same verb/lead-in across
  // hem/hen so the singular-vs-plural contrast is as direct as the hen-vs-hun one.
  // hem — singular, any role (19)
  { sentence: 'Mijn oom woont in Canada. Ik schrijf ___ elke maand een brief.', correct: 'hem', translation: 'My uncle lives in Canada. I write him a letter every month.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze trainer heeft het team naar de finale geleid. We bedanken ___ voor zijn inzet.', correct: 'hem', translation: 'Our coach led the team to the final. We thank him for his effort.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn klasgenoot zat naast me op de basisschool. Ik herken ___ meteen op de foto.', correct: 'hem', translation: 'My classmate sat next to me in elementary school. I recognize him immediately in the photo.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn beste vriend verhuisde naar Australië. Ik mis ___ heel erg.', correct: 'hem', translation: 'My best friend moved to Australia. I miss him a lot.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'De nieuwe directeur begint volgende week. Ik ontmoet ___ morgen voor het eerst.', correct: 'hem', translation: 'The new director starts next week. I meet him for the first time tomorrow.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn broer twijfelt over zijn beslissing. Ik steun ___ volledig.', correct: 'hem', translation: 'My brother is doubting his decision. I support him completely.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze buurman repareerde ons hek gratis. We hebben ___ een fles wijn gegeven.', correct: 'hem', translation: 'Our neighbor fixed our fence for free. We gave him a bottle of wine.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn collega begrijpt de nieuwe software niet. Ik leg het ___ rustig uit.', correct: 'hem', translation: "My colleague doesn't understand the new software. I calmly explain it to him.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze zoon is al een uur weg. We zoeken ___ al een uur.', correct: 'hem', translation: "Our son has been gone for an hour. We've been looking for him for an hour.", role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze hond was weggelopen. We hebben ___ eindelijk gevonden.', correct: 'hem', translation: 'Our dog had run off. We finally found him.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn vader werkt veel te hard. Ik maak me zorgen om ___.', correct: 'hem', translation: 'My father works far too hard. I worry about him.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'De verdachte ontkende alles. De advocaat verdedigt ___ in de rechtbank.', correct: 'hem', translation: 'The suspect denied everything. The lawyer defends him in court.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn neefje werd gepest op school. Niemand mag ___ negeren.', correct: 'hem', translation: 'My little nephew was bullied at school. Nobody is allowed to ignore him.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze zanger kreeg een staande ovatie. Het publiek prijst ___ uitbundig.', correct: 'hem', translation: 'Our singer got a standing ovation. The audience praises him enthusiastically.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn zoon fietst altijd te hard. Ik waarschuw ___ steeds weer.', correct: 'hem', translation: 'My son always cycles too fast. I keep warning him again and again.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Onze stagiair heeft het goed gedaan. We moedigen ___ aan om door te gaan.', correct: 'hem', translation: 'Our intern did well. We encourage him to continue.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn leerling maakte een rekenfout. Ik corrigeer ___ vriendelijk.', correct: 'hem', translation: 'My student made a calculation mistake. I correct him kindly.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn klant klaagde over de levering. Ik bel ___ persoonlijk op.', correct: 'hem', translation: 'My client complained about the delivery. I call him personally.', role: 'singular', explanation: SINGULAR_EXPLANATION },
  { sentence: 'Mijn grootvader vertelt graag verhalen. Ik bezoek ___ elk weekend.', correct: 'hem', translation: 'My grandfather loves telling stories. I visit him every weekend.', role: 'singular', explanation: SINGULAR_EXPLANATION },

  // hen — plural, direct object or after any preposition (18)
  { sentence: 'Mijn ooms wonen in Canada. Ik schrijf elke maand een brief aan ___.', correct: 'hen', translation: 'My uncles live in Canada. I write a letter to them every month.', role: 'plural-prep', explanation: 'Plural, indirect object — but marked by the preposition "aan", so it\'s "hen", not "hun".' },
  { sentence: 'Onze trainers hebben het team naar de finale geleid. We bedanken ___ voor hun inzet.', correct: 'hen', translation: 'Our coaches led the team to the final. We thank them for their effort.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn klasgenoten zaten naast me op de basisschool. Ik herken ___ meteen op de foto.', correct: 'hen', translation: 'My classmates sat next to me in elementary school. I recognize them immediately in the photo.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn beste vrienden verhuisden naar Australië. Ik mis ___ heel erg.', correct: 'hen', translation: 'My best friends moved to Australia. I miss them a lot.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'De nieuwe directeuren beginnen volgende week. Ik ontmoet ___ morgen voor het eerst.', correct: 'hen', translation: 'The new directors start next week. I meet them for the first time tomorrow.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn broers twijfelen over hun beslissing. Ik steun ___ volledig.', correct: 'hen', translation: 'My brothers are doubting their decision. I support them completely.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn collega\'s begrijpen de nieuwe software niet. Ik leg het uit aan ___.', correct: 'hen', translation: "My colleagues don't understand the new software. I explain it to them.", role: 'plural-prep', explanation: 'Plural, indirect object — but marked by the preposition "aan", so it\'s "hen", not "hun".' },
  { sentence: 'Onze dochters zijn al een uur weg. We zoeken ___ al een uur.', correct: 'hen', translation: "Our daughters have been gone for an hour. We've been looking for them for an hour.", role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn ouders werken veel te hard. Ik maak me zorgen om ___.', correct: 'hen', translation: 'My parents work far too hard. I worry about them.', role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'De verdachten ontkenden alles. De advocaat verdedigt ___ in de rechtbank.', correct: 'hen', translation: 'The suspects denied everything. The lawyer defends them in court.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn neefjes werden gepest op school. Niemand mag ___ negeren.', correct: 'hen', translation: 'My little nephews were bullied at school. Nobody is allowed to ignore them.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Onze zangers kregen een staande ovatie. Het publiek prijst ___ uitbundig.', correct: 'hen', translation: 'Our singers got a standing ovation. The audience praises them enthusiastically.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn zonen fietsen altijd te hard. Ik waarschuw ___ steeds weer.', correct: 'hen', translation: 'My sons always cycle too fast. I keep warning them again and again.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn leerlingen maakten een rekenfout. Ik corrigeer ___ vriendelijk.', correct: 'hen', translation: 'My students made a calculation mistake. I correct them kindly.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn klanten klaagden over de levering. Ik bel ___ persoonlijk op.', correct: 'hen', translation: 'My clients complained about the delivery. I call them personally.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Mijn grootouders vertellen graag verhalen. Ik bezoek ___ elk weekend.', correct: 'hen', translation: 'My grandparents love telling stories. I visit them every weekend.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },
  { sentence: 'Twee getuigen zagen de inbraak. De rechercheur heeft een afspraak met ___ gemaakt.', correct: 'hen', translation: 'Two witnesses saw the break-in. The detective made an appointment with them.', role: 'plural-prep', explanation: PLURAL_PREP_EXPLANATION },
  { sentence: 'De gasten kwamen net aan. Ik heet ___ van harte welkom.', correct: 'hen', translation: 'The guests just arrived. I warmly welcome them.', role: 'plural-direct', explanation: PLURAL_DIRECT_EXPLANATION },

  // hun — plural, indirect object, no preposition (18)
  { sentence: 'Mijn ooms wonen in Canada. Ik schrijf ___ elke maand een brief.', correct: 'hun', translation: 'My uncles live in Canada. I write them a letter every month.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn collega\'s begrijpen de nieuwe software niet. Ik leg het ___ rustig uit.', correct: 'hun', translation: "My colleagues don't understand the new software. I calmly explain it to them.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Onze nieuwe buren kennen de buurt nog niet. Ik wijs ___ de weg naar de supermarkt.', correct: 'hun', translation: "Our new neighbors don't know the area yet. I show them the way to the supermarket.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn studenten hebben hard gewerkt voor het examen. Ik geef ___ een compliment.', correct: 'hun', translation: 'My students worked hard for the exam. I give them a compliment.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De nieuwe medewerkers hebben nog geen laptop. IT levert ___ morgen een laptop.', correct: 'hun', translation: "The new employees don't have a laptop yet. IT delivers them a laptop tomorrow.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn kinderen vroegen om een verhaaltje. Ik vertel ___ een verhaaltje voor het slapengaan.', correct: 'hun', translation: 'My children asked for a story. I tell them a story before bed.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De spelers speelden een geweldige wedstrijd. De coach geeft ___ een compliment.', correct: 'hun', translation: 'The players played a great match. The coach gives them a compliment.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn nichtjes zijn dol op poppen. Ik koop ___ een nieuwe pop.', correct: 'hun', translation: 'My nieces love dolls. I buy them a new doll.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De gasten hebben nog geen drankje. De ober brengt ___ zo de menukaart.', correct: 'hun', translation: "The guests don't have a drink yet. The waiter brings them the menu shortly.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn ouders vroegen naar mijn plannen. Ik leg ___ alles uit.', correct: 'hun', translation: 'My parents asked about my plans. I explain everything to them.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De sollicitanten wachten al een week op nieuws. We sturen ___ morgen een reactie.', correct: 'hun', translation: 'The applicants have been waiting a week for news. We send them a reply tomorrow.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn teamgenoten misten de laatste training. Ik geef ___ een samenvatting.', correct: 'hun', translation: 'My teammates missed the last training. I give them a summary.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De klanten hebben een klacht ingediend. Wij bieden ___ een korting aan.', correct: 'hun', translation: 'The customers filed a complaint. We offer them a discount.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_SEPARABLE_EXPLANATION },
  { sentence: 'Mijn buren hebben een nieuwe hond. Ik geef ___ wat tips over opvoeding.', correct: 'hun', translation: 'My neighbors have a new dog. I give them some training tips.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De gasten vroegen naar het wifiwachtwoord. Ik geef ___ meteen het wachtwoord.', correct: 'hun', translation: 'The guests asked about the wifi password. I give them the password right away.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'Mijn vrienden zijn net verloofd. Ik stuur ___ een felicitatiekaart.', correct: 'hun', translation: 'My friends just got engaged. I send them a congratulations card.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De inwoners klagen over de geluidsoverlast. De gemeente belooft ___ een oplossing.', correct: 'hun', translation: 'The residents complain about the noise. The municipality promises them a solution.', role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
  { sentence: 'De nieuwe vrijwilligers kennen de regels nog niet. Ik leg ___ de procedure uit.', correct: 'hun', translation: "The new volunteers don't know the rules yet. I explain the procedure to them.", role: 'plural-indirect-no-prep', explanation: PLURAL_INDIRECT_EXPLANATION },
];

export const HEM_HEN_HUN_EXERCISES: HemHenHunExercise[] = ENTRIES.map((entry, i) => ({
  id: `hhh-${i + 1}`,
  ...entry,
}));
