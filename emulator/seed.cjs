// Fyller de lokala Firebase-emulatorerna med påhittad data.
// Körs i emulatorcontainern: npm run emulators:seed
// Rör aldrig produktion: skriptet vägrar köra utan emulatoradresser och demo-projekt.
const path = require('node:path')
const zlib = require('node:zlib')
const crypto = require('node:crypto')

const PROJECT_ID = 'demo-june5th'
const BUCKET = 'demo-june5th.appspot.com'
const PASSWORD = 'test1234'
// Värden som webbläsaren når Storage-emulatorn på (bild-URL:erna sparas i Firestore).
const PUBLIC_STORAGE_HOST = process.env.SEED_PUBLIC_STORAGE_HOST || 'localhost:9199'

process.env.FIRESTORE_EMULATOR_HOST ||= '127.0.0.1:8080'
process.env.FIREBASE_AUTH_EMULATOR_HOST ||= '127.0.0.1:9099'
process.env.FIREBASE_STORAGE_EMULATOR_HOST ||= '127.0.0.1:9199'
process.env.GCLOUD_PROJECT ||= PROJECT_ID
if (!PROJECT_ID.startsWith('demo-') || process.env.GCLOUD_PROJECT !== PROJECT_ID) {
  throw new Error('Seed får bara köras mot demo-projektet i emulatorerna.')
}

// firebase-admin finns redan installerat för funktionerna.
const fromFunctions = name => require(require.resolve(name, { paths: [path.join(__dirname, '../functions')] }))
const { initializeApp } = fromFunctions('firebase-admin/app')
const { getAuth } = fromFunctions('firebase-admin/auth')
const { getFirestore, Timestamp } = fromFunctions('firebase-admin/firestore')
const { getStorage } = fromFunctions('firebase-admin/storage')

initializeApp({ projectId: PROJECT_ID, storageBucket: BUCKET })
const auth = getAuth()
const db = getFirestore()
const bucket = getStorage().bucket(BUCKET)

// Samma data vid varje körning.
let seed = 20270605
function random() {
  seed = (seed + 0x6D2B79F5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const pick = list => list[Math.floor(random() * list.length)]
const chance = p => random() < p

const FIRST_NAMES = [
  'Anna', 'Erik', 'Maria', 'Lars', 'Karin', 'Johan', 'Sara', 'Anders', 'Emma', 'Per', 'Elin', 'Mikael',
  'Linnea', 'Oskar', 'Ida', 'Fredrik', 'Maja', 'Henrik', 'Ebba', 'Gustav', 'Klara', 'Viktor', 'Agnes',
  'Axel', 'Wilma', 'Nils', 'Saga', 'Olof', 'Astrid', 'Hugo', 'Frida', 'Emil', 'Tove', 'Jonas', 'Alva',
  'Måns', 'Stina', 'Björn', 'Signe', 'Åke', 'Märta', 'Göran', 'Lovisa', 'Pontus', 'Hedda', 'Sixten',
]
const LAST_NAMES = [
  'Andersson', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson', 'Larsson', 'Olsson', 'Persson', 'Svensson',
  'Gustafsson', 'Pettersson', 'Jonsson', 'Lindberg', 'Lindqvist', 'Bergström', 'Holm', 'Sandberg',
  'Ekström', 'Forsberg', 'Sjöberg', 'Wallin', 'Engström', 'Åberg', 'Nyström', 'Lund', 'Hedlund', 'Öberg',
]
const DIETARY = ['', '', '', '', '', 'Vegetarisk', 'Glutenfri', 'Laktosfri', 'Vegan', 'Nötallergi',
  'Pescetarian', 'Vegetarisk, laktosfri', 'Skaldjursallergi']
const SONGS = [
  ['Dancing Queen', 'ABBA'], ['Unwritten', 'Natasha Bedingfield'], ['September', 'Earth, Wind & Fire'],
  ['Mr. Brightside', 'The Killers'], ['Dansa i neon', 'Lena Philipsson'], ['Dancing On My Own', 'Robyn'],
  ['Valerie', 'Amy Winehouse'], ['Shut Up and Dance', 'Walk the Moon'], ['Det är vi ändå', 'Lars Winnerbäck'],
  ['I Wanna Dance with Somebody', 'Whitney Houston'], ['Uptown Funk', 'Mark Ronson ft. Bruno Mars'],
  ['Kom igen Lena!', 'Håkan Hellström'], ['Don\'t Stop Me Now', 'Queen'], ['Euphoria', 'Loreen'],
  ['Mamma Mia', 'ABBA'], ['Can\'t Stop the Feeling!', 'Justin Timberlake'], ['Levitating', 'Dua Lipa'],
  ['Sommaren är kort', 'Tomas Ledin'], ['Hey Ya!', 'OutKast'], ['Toxic', 'Britney Spears'],
  ['Sweet Caroline', 'Neil Diamond'], ['Ett sista glas', 'Kent'], ['Rolling in the Deep', 'Adele'],
  ['Heroes', 'Måns Zelmerlöw'], ['Wake Me Up', 'Avicii'], ['Shake It Off', 'Taylor Swift'],
  ['Kärlek är ett brev skickat tusen gånger', 'Tomas Andersson Wij'], ['Africa', 'Toto'],
  ['Crazy in Love', 'Beyoncé'], ['Hooked on a Feeling', 'Blue Swede'], ['Ain\'t No Mountain High Enough', 'Marvin Gaye & Tammi Terrell'],
  ['Flowers', 'Miley Cyrus'], ['Tusen bitar', 'Björn Afzelius'], ['Take On Me', 'a-ha'],
  ['Juice', 'Lizzo'], ['Vem tar hand om dig', 'Ted Gärdestad'], ['Lovefool', 'The Cardigans'],
  ['Kids', 'MGMT'], ['Higher Love', 'Kygo & Whitney Houston'], ['Somebody to Love', 'Queen'],
]
const MESSAGES = ['', '', '', 'Den här måste ni spela!', 'Till brudparet ❤️', 'Dansgolvet kommer att koka',
  'Minns ni sommaren 2019?', 'Allsång!', 'Bästa låten någonsin']

const fullName = () => `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`
const emailFor = (name, i) => `${name.toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z]+/g, '.')}.${i}@example.com`
// Tidpunkter utspridda mellan 1 oktober och 12 december 2026.
const START = Date.parse('2026-10-01T08:00:00+02:00')
const END = Date.parse('2026-12-12T20:00:00+01:00')
const randomTime = () => new Date(START + random() * (END - START))

// Enkel PNG utan beroenden: diagonal färgövergång med en mjuk sol.
// sun: solens läge och storlek i andelar av bilden, så att miniatyr och stor bild blir lika.
function makePng(width, height, from, to, sun) {
  const rowLength = width * 3 + 1
  const raw = Buffer.alloc(rowLength * height)
  const sunX = width * sun.x
  const sunY = height * sun.y
  const sunR = Math.min(width, height) * sun.r
  for (let y = 0; y < height; y++) {
    raw[y * rowLength] = 0
    for (let x = 0; x < width; x++) {
      const t = (x / width + y / height) / 2
      const glow = Math.max(0, 1 - Math.hypot(x - sunX, y - sunY) / sunR)
      for (let c = 0; c < 3; c++) {
        const base = from[c] + (to[c] - from[c]) * t
        raw[y * rowLength + 1 + x * 3 + c] = Math.round(base + (255 - base) * glow * 0.85)
      }
    }
  }
  const chunk = (type, data) => {
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(zlib.crc32(body))
    return Buffer.concat([length, body, crc])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8 // bitdjup
  header[9] = 2 // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
const PALETTES = [
  [[139, 168, 136], [241, 232, 218]], [[214, 168, 160], [250, 247, 242]], [[90, 120, 150], [230, 200, 160]],
  [[54, 90, 64], [200, 220, 180]], [[240, 180, 120], [120, 80, 120]], [[170, 200, 220], [250, 240, 220]],
]

async function clearEmulators() {
  const firestoreUrl = `http://${process.env.FIRESTORE_EMULATOR_HOST}/emulator/v1/projects/${PROJECT_ID}/databases/(default)/documents`
  const authUrl = `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/emulator/v1/projects/${PROJECT_ID}/accounts`
  for (const url of [firestoreUrl, authUrl]) {
    const response = await fetch(url, { method: 'DELETE' })
    if (!response.ok) throw new Error(`Kunde inte tömma ${url}: ${response.status}`)
  }
  const [files] = await bucket.getFiles({ prefix: 'photos/' })
  await Promise.all(files.map(file => file.delete()))
}

async function createAccount({ email, displayName, role, createdAt }) {
  const user = await auth.createUser({ email, password: PASSWORD, displayName })
  await db.collection('users').doc(user.uid).set({
    displayName, email, role, createdAt: Timestamp.fromDate(createdAt),
  })
  return { uid: user.uid, displayName, email }
}

async function main() {
  console.log('Tömmer emulatorerna…')
  await clearEmulators()

  console.log('Skapar konton…')
  const admin = await createAccount({
    email: 'admin@example.com', displayName: 'Brudparet (admin)', role: 'admin', createdAt: new Date(START),
  })
  // Testgästen har inget OSA-svar, så att hela OSA-flödet går att prova.
  const testGuest = await createAccount({
    email: 'gast@example.com', displayName: 'Testgäst', role: 'guest', createdAt: new Date(START + 1000),
  })
  const guests = []
  for (let i = 1; i <= 100; i++) {
    const displayName = fullName()
    guests.push(await createAccount({
      email: emailFor(displayName, i), displayName, role: 'guest', createdAt: randomTime(),
    }))
  }

  console.log('Skapar OSA-svar…')
  const batch = db.batch()
  let answered = 0
  for (const guest of guests) {
    const roll = random()
    if (roll > 0.77) continue // ungefär var fjärde har inte svarat
    answered++
    const attending = roll < 0.65
    const count = attending ? pick([1, 2, 2, 2, 3, 4]) : pick([1, 1, 2])
    // Några svar är från före frågan om uppvärmningen och saknar därför svar på den.
    const legacy = attending && chance(0.15)
    const people = Array.from({ length: count }, (_, idx) => {
      const person = { name: idx === 0 ? guest.displayName : fullName(), dietary: attending ? pick(DIETARY) : '' }
      if (!legacy) person.preParty = attending ? chance(0.6) : null
      return person
    })
    const submittedAt = Timestamp.fromDate(randomTime())
    batch.set(db.collection('rsvps').doc(guest.uid), {
      userId: guest.uid, displayName: guest.displayName, attending, guests: people,
      submittedAt, updatedAt: submittedAt,
    })
  }

  console.log('Skapar musikönskningar…')
  const voters = [testGuest, ...guests]
  for (const [song, artist] of SONGS) {
    const owner = pick(guests)
    const votes = voters.filter(voter => voter.uid !== owner.uid && chance(random() * 0.25)).map(voter => voter.uid)
    batch.set(db.collection('wishes').doc(), {
      song, artist, message: pick(MESSAGES), userId: owner.uid, displayName: owner.displayName,
      createdAt: Timestamp.fromDate(randomTime()), votes, voteCount: votes.length,
    })
  }

  console.log('Skapar notishistorik…')
  for (const [title, body, sentAt] of [
    ['Välkommen!', 'Nu är appen öppen. Glöm inte att svara på O.S.A.', '2026-10-05T18:00:00+02:00'],
    ['Påminnelse', 'Har du önskat en låt än? Dansgolvet väntar!', '2026-11-20T12:00:00+01:00'],
    ['God jul!', 'Ett halvår kvar – vi längtar efter att fira med er.', '2026-12-12T09:00:00+01:00'],
  ]) {
    batch.set(db.collection('notifications').doc(), {
      title, body, sentBy: admin.displayName, sentAt: Timestamp.fromDate(new Date(sentAt)),
      successCount: 0, failureCount: 0,
    })
  }
  await batch.commit()

  console.log('Laddar upp bilder…')
  const uploaders = [testGuest, testGuest, testGuest, ...guests.slice(0, 20)]
  for (let i = 0; i < 40; i++) {
    const owner = i < 3 ? testGuest : pick(uploaders)
    const [from, to] = pick(PALETTES)
    const portrait = chance(0.35)
    const sun = { x: 0.25 + random() * 0.5, y: 0.2 + random() * 0.4, r: 0.12 + random() * 0.1 }
    // Stor bild som i appen (längsta sida ner mot 2560 px) och miniatyr på 640 px, som vid riktig uppladdning.
    const [w, h] = portrait ? [1440, 1920] : [1920, 1440]
    const full = makePng(w, h, from, to, sun)
    const thumb = makePng(Math.round(w / 3), Math.round(h / 3), from, to, sun)
    const createdAt = randomTime()
    const storagePath = `photos/${owner.uid}_${createdAt.getTime() + i}.png`
    const thumbPath = `photos/thumbs/${owner.uid}_${createdAt.getTime() + i}.jpg`
    const save = async (path, data) => {
      const token = crypto.randomUUID()
      await bucket.file(path).save(data, {
        contentType: 'image/png',
        metadata: { metadata: { firebaseStorageDownloadTokens: token } },
      })
      return `http://${PUBLIC_STORAGE_HOST}/v0/b/${BUCKET}/o/${encodeURIComponent(path)}?alt=media&token=${token}`
    }
    const url = await save(storagePath, full)
    // De tre första bilderna saknar miniatyr, som bilder uppladdade före ändringen.
    const thumbUrl = i < 3 ? null : await save(thumbPath, thumb)
    await db.collection('photos').add({
      url, ...(thumbUrl ? { thumbUrl } : {}), storagePath, userId: owner.uid, displayName: owner.displayName,
      createdAt: Timestamp.fromDate(createdAt),
    })
  }

  console.log(`Klart: ${guests.length + 2} konton, ${answered} OSA-svar, ${SONGS.length} låtar, 40 bilder.`)
  console.log(`Logga in som admin@example.com eller gast@example.com, lösenord ${PASSWORD}. Inbjudningskod: testkod.`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
