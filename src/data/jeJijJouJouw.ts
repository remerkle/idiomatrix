import type { JeJijExercise, JeJijRole } from '../types';

// Dutch's 2nd-person singular ("you"/"your") has a stressed and an unstressed form:
//   je   — the unstressed default for subject, object AND possessive ("Heb je honger?",
//          "Ik zie je morgen", "Is dit je tas?"). Used whenever nothing is emphasized.
//   jij  — stressed SUBJECT: contrast or emphasis ("Niet Piet, maar jij hebt het gedaan").
//   jou  — stressed OBJECT (also after a preposition when contrasted): "Ik bedoel jou".
//   jouw — stressed POSSESSIVE: "Dat is niet mijn jas, het is jouw jas".
// "je" can never carry stress, so a contrast/emphasis cue in the sentence forces the long
// form; without one, "je" is the natural choice. Every stressed sentence therefore has an
// explicit contrast clause ("niet X, maar ___") so the answer is determinable from the
// Dutch alone.
export const JE_JIJ_RULES: { word: 'je' | 'jij' | 'jou' | 'jouw'; rule: string; detail: string; example: string; translation: string }[] = [
  {
    word: 'je',
    rule: 'Unstressed — you / your (any role)',
    detail: 'The default when nothing is emphasized: works as subject, object and possessive.',
    example: 'Heb je honger? Ik zie je morgen. Is dit je tas?',
    translation: 'Are you hungry? I see you tomorrow. Is this your bag?',
  },
  {
    word: 'jij',
    rule: 'Stressed subject',
    detail: 'The subject "you" when contrasted or emphasized (often "niet X, maar ...").',
    example: 'Niet Piet, maar jij hebt het gedaan.',
    translation: 'Not Piet, but you did it.',
  },
  {
    word: 'jou',
    rule: 'Stressed object',
    detail: 'The object "you" when contrasted or emphasized, including after a preposition.',
    example: 'Ik bedoel niet hem, ik bedoel jou.',
    translation: "I don't mean him, I mean you.",
  },
  {
    word: 'jouw',
    rule: 'Stressed possessive',
    detail: 'The possessive "your" when contrasted or emphasized.',
    example: 'Dat is niet mijn jas, het is jouw jas.',
    translation: "That's not my coat, it's your coat.",
  },
];

type Entry = { sentence: string; correct: 'je' | 'jij' | 'jou' | 'jouw'; translation: string; role: JeJijRole; explanation: string };

const E: Record<JeJijRole, string> = {
  'unstressed-subject': 'Nothing is contrasted, so the unstressed "je" is the natural subject form (jij would sound pointed).',
  'unstressed-object': 'Nothing is contrasted, so the unstressed "je" is the natural object form (jou would sound pointed).',
  'unstressed-possessive': 'Nothing is contrasted, so the unstressed "je" is the natural possessive (jouw would sound pointed).',
  'stressed-subject': 'Subject form + contrast: "je" can\'t be stressed, so Dutch uses "jij" (not "jou", which is the object form).',
  'stressed-object': 'Object form + contrast: "je" can\'t be stressed, so Dutch uses "jou" (not "jij", which is only for the subject).',
  'stressed-possessive': 'Possessive + contrast: "je" can\'t be stressed, so Dutch uses "jouw".',
};

function je(role: JeJijRole, sentence: string, translation: string): Entry {
  return { sentence, correct: 'je', translation, role, explanation: E[role] };
}
function jij(sentence: string, translation: string): Entry {
  return { sentence, correct: 'jij', translation, role: 'stressed-subject', explanation: E['stressed-subject'] };
}
function jou(sentence: string, translation: string): Entry {
  return { sentence, correct: 'jou', translation, role: 'stressed-object', explanation: E['stressed-object'] };
}
function jouw(sentence: string, translation: string): Entry {
  return { sentence, correct: 'jouw', translation, role: 'stressed-possessive', explanation: E['stressed-possessive'] };
}

const ENTRIES: Entry[] = [
  // je — unstressed, any role (20)
  je('unstressed-subject', 'Heb ___ al gegeten?', 'Have you eaten yet?'),
  je('unstressed-subject', 'Wat doe ___ morgen?', 'What are you doing tomorrow?'),
  je('unstressed-subject', 'Kun ___ me even helpen?', 'Can you help me for a moment?'),
  je('unstressed-subject', 'Waar woon ___ eigenlijk?', 'Where do you actually live?'),
  je('unstressed-subject', 'Als ___ moe bent, ga dan slapen.', "If you're tired, go to sleep."),
  je('unstressed-subject', 'Ik denk dat ___ gelijk hebt.', 'I think you are right.'),
  je('unstressed-subject', 'Wanneer kom ___ terug?', 'When are you coming back?'),
  je('unstressed-object', 'Ik zie ___ morgen op school.', 'I will see you at school tomorrow.'),
  je('unstressed-object', 'Mijn moeder belt ___ vanavond.', 'My mother is calling you tonight.'),
  je('unstressed-object', 'Ik help ___ graag met de verhuizing.', "I'm happy to help you with the move."),
  je('unstressed-object', 'Wij nodigen ___ uit voor het feest.', "We're inviting you to the party."),
  je('unstressed-object', 'Ik mis ___ echt.', 'I really miss you.'),
  je('unstressed-object', 'De leraar vraagt ___ iets.', 'The teacher is asking you something.'),
  je('unstressed-object', 'Ik stuur ___ morgen een mailtje.', "I'll send you a short email tomorrow."),
  je('unstressed-possessive', 'Is dit ___ tas?', 'Is this your bag?'),
  je('unstressed-possessive', 'Hoe heet ___ broer?', "What's your brother's name?"),
  je('unstressed-possessive', 'Waar is ___ fiets?', 'Where is your bike?'),
  je('unstressed-possessive', 'Vergeet ___ sleutels niet.', "Don't forget your keys."),
  je('unstressed-possessive', 'Hoe gaat het met ___ moeder?', 'How is your mother doing?'),
  je('unstressed-possessive', 'Ik vind ___ nieuwe huis mooi.', 'I like your new house.'),

  // jij — stressed subject (20)
  jij('Niet Piet, maar ___ hebt het raam kapotgemaakt.', 'Not Piet, but you broke the window.'),
  jij('Ik kan er niet bij zijn, maar ___ kunt wel komen.', "I can't be there, but you can come."),
  jij('Hij heeft geen tijd, maar ___ hebt wel tijd.', "He has no time, but you do have time."),
  jij('Zij gaat naar Spanje, en ___ gaat naar Italië.', "She's going to Spain, and you are going to Italy."),
  jij('Ik ben de oudste en ___ bent de jongste.', "I'm the oldest and you are the youngest."),
  jij('Mijn broer weet het niet, maar ___ weet het wel.', "My brother doesn't know, but you do."),
  jij('Wie heeft de taart gebakken? ___ hebt hem gebakken!', 'Who baked the cake? You baked it!'),
  jij('Ik moet werken, maar ___ mag naar huis.', 'I have to work, but you may go home.'),
  jij('Mijn zus kookt vandaag, en morgen kook ___.', "My sister is cooking today, and tomorrow you cook."),
  jij('Niet ik, maar ___ moet de afwas doen.', 'Not me, but you have to do the dishes.'),
  jij('Hij heeft het gezegd, maar ___ hebt het gedaan.', 'He said it, but you did it.'),
  jij('Zij is verlegen, maar ___ bent erg open.', "She is shy, but you are very open."),
  jij('Zij zijn rivalen, maar ___ en ik zijn vrienden.', "They're rivals, but you and I are friends."),
  jij('Ik heb er geen zin in. Maar wat wil ___ zelf?', "I don't feel like it. But what do you want yourself?"),
  jij('Mijn vader houdt van voetbal, maar ___ houdt van tennis.', 'My father likes football, but you like tennis.'),
  jij('Hij is te laat, maar ___ bent er op tijd.', 'He is late, but you are on time.'),
  jij('De anderen zijn weggegaan, maar ___ bent gebleven.', 'The others left, but you stayed.'),
  jij('Als niemand het weet, dan weet ___ het toch zeker?', "If nobody knows, then surely you know?"),
  jij('Ik ben moe, maar ___ ziet er fit uit.', "I'm tired, but you look fit."),
  jij('Zij twijfelt nog, maar ___ weet precies wat je wilt.', 'She is still unsure, but you know exactly what you want.'),

  // jou — stressed object, incl. after a preposition (20)
  jou('Ik bedoel niet hem, ik bedoel ___.', "I don't mean him, I mean you."),
  jou('Ik zie hem niet, maar ik zie ___ wel.', "I don't see him, but I do see you."),
  jou('Zij belt mij niet, maar ___ belt ze elke dag.', "She doesn't call me, but she calls you every day."),
  jou('Niet Piet, maar ___ heb ik uitgenodigd.', "Not Piet, but you I invited."),
  jou('Ik wacht niet op hem, maar op ___.', "I'm not waiting for him, but for you."),
  jou('Hij heeft het niet voor mij gedaan, maar voor ___.', "He didn't do it for me, but for you."),
  jou('Iedereen vroeg naar mijn zus, maar niemand vroeg naar ___.', 'Everyone asked about my sister, but nobody asked about you.'),
  jou('Ik geef het cadeau niet aan hem, maar aan ___.', "I'm not giving the present to him, but to you."),
  jou('Zij kiest niet voor mij, maar voor ___.', "She doesn't choose me, she chooses you."),
  jou('Ik bel niet mijn broer, maar ___.', "I'm not calling my brother, I'm calling you."),
  jou('Mijn complimenten gaan niet naar haar, maar naar ___.', "My compliments don't go to her, but to you."),
  jou('Ik zoek niet hem, ik zoek ___.', "I'm not looking for him, I'm looking for you."),
  jou('Zij heeft mij gisteren geholpen, en vandaag help ik ___.', 'She helped me yesterday, and today I help you.'),
  jou('Ik ga niet met haar mee, maar met ___.', "I'm not going along with her, but with you."),
  jou('Dit pakket is niet voor Sara, het is voor ___.', "This package isn't for Sara, it's for you."),
  jou('Ik denk niet aan hem, ik denk aan ___.', "I'm not thinking of him, I'm thinking of you."),
  jou('Zij lacht niet om mij, ze lacht om ___.', "She's not laughing at me, she's laughing at you."),
  jou('Ik ben niet boos op haar, ik ben boos op ___.', "I'm not angry with her, I'm angry with you."),
  jou('Ik heb het niet aan Tom gevraagd, ik heb het aan ___ gevraagd.', "I didn't ask Tom, I asked you."),
  jou('Het ging niet over hen, het ging over ___.', "It wasn't about them, it was about you."),

  // jouw — stressed possessive (20)
  jouw('Dit is niet mijn jas, het is ___ jas.', "This isn't my coat, it's your coat."),
  jouw('Ik ken zijn broer niet, maar ik ken ___ broer wel.', "I don't know his brother, but I do know your brother."),
  jouw('Mijn fiets is nieuw, maar ___ fiets is oud.', 'My bike is new, but your bike is old.'),
  jouw('Niet haar plan, maar ___ plan wordt uitgevoerd.', "Not her plan, but your plan will be carried out."),
  jouw('Ik heb mijn huiswerk gemaakt, maar ___ huiswerk ligt nog thuis.', "I did my homework, but your homework is still at home."),
  jouw('Dat is niet zijn schuld, het is ___ schuld.', "That's not his fault, it's your fault."),
  jouw('Mijn auto staat voor de deur, ___ auto staat in de garage.', 'My car is in front of the door, your car is in the garage.'),
  jouw('Ik hou van mijn huis, maar ik hou ook van ___ huis.', 'I love my house, but I also love your house.'),
  jouw('Hun mening interesseert me niet, maar ___ mening wel.', "Their opinion doesn't interest me, but your opinion does."),
  jouw('Ik betaal niet voor haar kaartje, ik betaal voor ___ kaartje.', "I'm not paying for her ticket, I'm paying for your ticket."),
  jouw('Mijn ouders komen niet, maar ___ ouders komen wel.', "My parents aren't coming, but your parents are."),
  jouw('Dit zijn niet mijn sleutels, het zijn ___ sleutels.', "These aren't my keys, they're your keys."),
  jouw('Hij gebruikt niet mijn telefoon, maar ___ telefoon.', "He isn't using my phone, but your phone."),
  jouw('Ik wil niet haar advies, ik wil ___ advies.', "I don't want her advice, I want your advice."),
  jouw('Mijn verjaardag is in mei, ___ verjaardag is in juni.', 'My birthday is in May, your birthday is in June.'),
  jouw('Zijn idee was goed, maar ___ idee was beter.', 'His idea was good, but your idea was better.'),
  jouw('Dat is niet mijn probleem, dat is ___ probleem.', "That's not my problem, that's your problem."),
  jouw('Mijn kamer is groot, maar ___ kamer is groter.', 'My room is big, but your room is bigger.'),
  jouw('Wij gebruiken niet haar laptop, maar ___ laptop.', "We're not using her laptop, but your laptop."),
  jouw('Zijn hond blaft, ___ hond slaapt.', "His dog is barking, your dog is sleeping."),
];

// Sentence-specific analysis, index-aligned with ENTRIES (20 je, 20 jij, 20 jou, 20 jouw).
// Shown before the generic role rule so a wrong answer says WHY: who the subject is, what
// the blank is attached to, and what it is contrasted with.
const WHY: string[] = [
  // je
  'The blank is the subject of "heb" (who has eaten?).',
  'The blank is the subject of "doe" (who is doing something?).',
  'The blank is the subject of "kun" (who can help?).',
  'The blank is the subject of "woon" (who lives?).',
  'The blank is the subject of "bent" (who is tired?).',
  'The blank is the subject of "hebt" (who is right?).',
  'The blank is the subject of "kom" (who is coming back?).',
  'The subject is "ik", so the blank is who gets seen.',
  'The subject is "mijn moeder", so the blank is who gets called.',
  'The subject is "ik", so the blank is who gets helped.',
  'The subject is "wij", so the blank is who gets invited.',
  'The subject is "ik", so the blank is who is missed.',
  'The subject is "de leraar", so the blank is who is asked.',
  'The subject is "ik", so the blank is who receives the email.',
  'The blank shows who owns the bag (possessive before "tas").',
  'The blank shows whose brother it is (possessive before "broer").',
  'The blank shows whose bike it is (possessive before "fiets").',
  'The blank shows whose keys they are (possessive before "sleutels").',
  'The blank shows whose mother it is (possessive before "moeder").',
  'The blank shows whose house it is (possessive before "huis").',
  // jij
  'The blank is the subject of "hebt ... kapotgemaakt", contrasted with Piet.',
  'The blank is the subject of "kunt", contrasted with "ik".',
  'The blank is the subject of "hebt", contrasted with "hij".',
  'The blank is the subject of "gaat", contrasted with "zij".',
  'The blank is the subject of "bent", contrasted with "ik".',
  'The blank is the subject of "weet", contrasted with "mijn broer".',
  'The blank is the subject of "hebt ... gebakken", the emphasized answer to "Who?".',
  'The blank is the subject of "mag", contrasted with "ik".',
  'The blank is the subject of "kook" (verb comes first after "morgen"), contrasted with "mijn zus".',
  'The blank is the subject of "moet", contrasted with "ik".',
  'The blank is the subject of "hebt ... gedaan", contrasted with "hij".',
  'The blank is the subject of "bent", contrasted with "zij".',
  'The blank is the subject of "zijn" (together with "ik"), contrasted with "zij".',
  'The blank is the subject of "wil", contrasted with "ik" and reinforced by "zelf".',
  'The blank is the subject of "houdt", contrasted with "mijn vader".',
  'The blank is the subject of "bent", contrasted with "hij".',
  'The blank is the subject of "bent gebleven", contrasted with "de anderen".',
  'The blank is the subject of "weet", contrasted with "niemand".',
  'The blank is the subject of "ziet", contrasted with "ik".',
  'The blank is the subject of "weet", contrasted with "zij".',
  // jou
  'The subject is "ik", so the blank is who is meant; contrasted with "hem".',
  'The subject is "ik", so the blank is who gets seen; contrasted with "hem".',
  'The subject is "ze", so the blank (moved to the front) is who gets called; contrasted with "mij".',
  'The subject is "ik", so the blank (moved to the front) is who was invited; contrasted with Piet.',
  'The blank follows the preposition "op", contrasted with "hem".',
  'The blank follows the preposition "voor", contrasted with "mij".',
  'The blank follows the preposition "naar", contrasted with "mijn zus".',
  'The blank follows the preposition "aan", contrasted with "hem".',
  'The blank follows the preposition "voor", contrasted with "mij".',
  'The subject is "ik", so the blank is who gets called; contrasted with "mijn broer".',
  'The blank follows the preposition "naar", contrasted with "haar".',
  'The subject is "ik", so the blank is who is looked for; contrasted with "hem".',
  'The subject is "ik", so the blank is who gets helped; contrasted with "mij".',
  'The blank follows the preposition "met", contrasted with "haar".',
  'The blank follows the preposition "voor", contrasted with Sara.',
  'The blank follows the preposition "aan", contrasted with "hem".',
  'The blank follows the preposition "om", contrasted with "mij".',
  'The blank follows the preposition "op", contrasted with "haar".',
  'The blank follows the preposition "aan", contrasted with Tom.',
  'The blank follows the preposition "over", contrasted with "hen".',
  // jouw
  'The blank is a possessive before "jas", contrasted with "mijn".',
  'The blank is a possessive before "broer", contrasted with "zijn".',
  'The blank is a possessive before "fiets", contrasted with "mijn".',
  'The blank is a possessive before "plan", contrasted with "haar".',
  'The blank is a possessive before "huiswerk", contrasted with "mijn".',
  'The blank is a possessive before "schuld", contrasted with "zijn".',
  'The blank is a possessive before "auto", contrasted with "mijn".',
  'The blank is a possessive before "huis", contrasted with "mijn".',
  'The blank is a possessive before "mening", contrasted with "hun".',
  'The blank is a possessive before "kaartje", contrasted with "haar".',
  'The blank is a possessive before "ouders", contrasted with "mijn".',
  'The blank is a possessive before "sleutels", contrasted with "mijn".',
  'The blank is a possessive before "telefoon", contrasted with "mijn".',
  'The blank is a possessive before "advies", contrasted with "haar".',
  'The blank is a possessive before "verjaardag", contrasted with "mijn".',
  'The blank is a possessive before "idee", contrasted with "zijn".',
  'The blank is a possessive before "probleem", contrasted with "mijn".',
  'The blank is a possessive before "kamer", contrasted with "mijn".',
  'The blank is a possessive before "laptop", contrasted with "haar".',
  'The blank is a possessive before "hond", contrasted with "zijn".',
];

export const JE_JIJ_EXERCISES: JeJijExercise[] = ENTRIES.map((entry, i) => ({
  id: `jj-${i + 1}`,
  ...entry,
  explanation: `${WHY[i]} ${entry.explanation}`,
}));
