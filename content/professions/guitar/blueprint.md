# Guitar: blueprint

How this profession’s curriculum was built: the plan for each tier, coverage tables against the syllabi it follows, and the sources checked. Written by research agents in December 2026 and merged into `curriculum.json`.

The goal is **Pro**: what a working professional guitarist knows. The owner asked for the focus to be on the strings (the instrument, its strings, tunings, the fretboard and setup), music theory and technique; styles, reading, ear training, gear, recording and the working side are built around them. Cards teach and keep the knowledge; each module page lists hands-on practice projects for the physical skills.

Sources: graded exam syllabi (RSL Rockschool, Trinity Rock & Pop, ABRSM Classical Guitar and theory, RGT@LCM), music-college programs (Berklee guitar and core music, Musicians Institute), free courses (JustinGuitar, Open Music Theory, musictheory.net) and the standard method books, plus manufacturer data for strings and setup. Practice links were opened one by one; some sites (JustinGuitar, Fender, musictheory.net) block automated fetching and were checked in a browser.

## Structure

| Tier | Name | Milestone | Cards | Units | Modules |
|---|---|---|---|---|---|
| 0 | First steps |  | 200 | 34 | Meet the guitar (30), Strings and tuning (35), Chord boxes and TAB (30), First open chords (40), Beat, tempo and strumming (35), How to practice (30) |
| 1 | Open chords and rhythm | First songs | 300 | 49 | Notes and the major scale (50), Notes on the fretboard (40), Reading rhythm (45), Power chords and palm muting (35), Barre chords (45), Seventh chords, progressions and song forms (45), Picking and fingerpicking basics (40) |
| 2 | Fretboard, scales and keys |  | 400 | 63 | Intervals (50), Keys and the circle of fifths (45), Triads and chord construction (55), Diatonic harmony (55), Pentatonic and blues scales (50), The major scale across the neck (45), Lead technique: bends, slides, legato and vibrato (55), Fingerstyle basics (45) |
| 3 | Intermediate player | Band-ready | 450 | 68 | Seventh chords and voicings (55), Modes of the major scale (50), Arpeggios (40), Rhythm guitar styles (55), Blues guitar (50), Ear training for guitarists (40), Reading standard notation (50), Amps, pickups and effects (50), Strings, setup and maintenance (60) |
| 4 | Advanced technique and harmony |  | 450 | 71 | Advanced picking (50), Legato, tapping, harmonics and the whammy bar (40), Melodic minor, harmonic minor and symmetric scales (50), Extended and altered chords (50), Jazz harmony and substitutions (55), Improvising over changes (55), Rock and metal guitar (35), Country, bluegrass and folk (35), Tunings, temperament and string physics (45), Classical guitar technique (35) |
| 5 | Advanced player | Advanced | 400 | 64 | Jazz guitar: comping, chord-melody and repertoire (50), Funk, soul, R&B and gospel (40), Latin, flamenco and world styles (40), Reharmonization and arranging (50), Odd meters, polyrhythm and time feel (40), Pro rigs and signal chains (40), Recording guitar (50), Advanced ear training, transcription and style analysis (40), Sight-reading and charts (50) |
| 6 | Professional | Pro | 300 | 50 | Session and studio work (56), Live performance and touring (45), The music business (45), Teaching guitar (30), Health and a long career (30), Composition, songwriting and advanced harmony (50), History and landmark recordings (44) |
| | **Total** | | **2500** | **399** | |

Key terms appear only in the unit where a learner first meets them (the merge dropped repeats), so writers never define a term twice. The research notes for each tier follow, as their researchers wrote them.

## Tier 0 (First steps): research notes

Tier 0 takes an adult from never having held a guitar to roughly the end of JustinGuitar's Beginner Grade 1. It also covers the instrument-knowledge, chord and pulse parts of RSL Rockschool Debut and Grade 1, Trinity Rock & Pop Initial and the first half of the Hal Leonard Guitar Method Book 1. It has 6 modules, 34 units and 200 cards, and `node check-tier.mjs tier-0.json` prints `OK: tier 0, 6 modules, 34 units, 200 cards`.

### Coverage table

| Syllabus or method, level | Topic expected | Unit(s) |
|---|---|---|
| RSL Debut, General Musicianship Questions (GMQ) | Parts: neck, body, tuning pegs, bridge | `guitar-anatomy/parts-of-the-guitar` |
| RSL Grade 1–3 GMQ | Fretboard, nut, pickups, scratch plate, jack socket, volume and tone controls, amp volume and gain | `parts-of-the-guitar`, `guitar-types` (pickguard), `electric-guitar-and-amp` |
| RSL Grade 1–2 GMQ | Names of the open strings | `strings-and-tuning/string-names-and-numbers` |
| LCM Step–Grade 2 spoken tests | Machine heads, bridge, saddle, nut; what gain does; tone controls; meaning of "action"; avoiding fret buzz | `parts-of-the-guitar`, `guitar-types`, `electric-guitar-and-amp`, `guitar-care`, `first-chords/fretting-basics` |
| RSL Debut GMQ | The stave and the TAB, the treble clef | `charts-and-tab/reading-tab` |
| RSL Debut technical work | Open chords A, D, C, G, Am, Em | `first-chords` units |
| RSL Grade 1 technical work | Open chords A, D, E, C, G, Am, Dm, Em | `first-chords` units, `eight-essential-chords` |
| RSL Grade 1 GMQ | Difference between a major and a minor chord | `e-minor-and-e-major`, `eight-essential-chords` |
| RSL Debut sight reading and ear tests | Steady pulse, 4/4, rhythm on one string; higher or lower | `first-rhythm/beat-and-tempo`, `bars-and-counting`, `downstrums-on-the-beat`; `pitch-and-tuning-basics`, `relative-tuning-by-ear` (formal note values are in tier 1 `reading-rhythm`) |
| Trinity Initial songs | 4/4 and 3/4; simple chords; mp, mf and f dynamics; basic hand positions | `bars-and-counting`, `strumming-patterns`, `first-chords` |
| ABRSM Grades 1–3, aural test A | Clap the pulse; say whether it is in two, three or four time | `bars-and-counting` |
| ABRSM Grades 1–2, aural test D | Dynamics (loud or quiet) | `strumming-patterns` |
| ABRSM (classical) | Classical sitting position | `holding-the-guitar` (rest and free strokes are in tier 2 `fingerstyle` and tier 4 `classical-guitar`) |
| JustinGuitar Grade 1, Module 0 | Tuning, holding the guitar, finger placement, chord boxes, holding a pick, strumming without a pick | `electronic-tuners`, `holding-the-guitar`, `fretting-basics`, `reading-chord-diagrams`, `strumming-mechanics` |
| JustinGuitar Grade 1, Module 1 | A and D chords, anchor fingers, One Minute Changes, strumming on 1, strumming the right strings, finger pain, practice routine | `a-major-and-a-minor`, `d-major-and-d-minor`, `changing-chords`, `downstrums-on-the-beat`, `fretting-basics`, `playing-without-strain`, `practice-sessions` |
| JustinGuitar Grade 1, Module 2 | E chord, tapping your foot, strumming mechanics, the Peter Gunn riff from TAB | `e-minor-and-e-major`, `beat-and-tempo`, `strumming-mechanics`, `reading-tab` |
| JustinGuitar Grade 1, Module 3 | Em and Am, counting "ands", upstrums, capo | `e-minor-and-e-major`, `a-major-and-a-minor`, `eighth-note-strumming` (the capo is tier 1 `song-forms/using-a-capo`) |
| JustinGuitar Grade 1, Module 4 | Finger stretches, Dm, the metronome, "Old Faithful", reading TAB | `playing-without-strain`, `d-major-and-d-minor`, `beat-and-tempo`, `strumming-patterns`, `reading-tab` |
| JustinGuitar Grade 1, Modules 5–7 | C and G chords, songbook, time signatures, air changes, open strings between changes, dynamics, memorizing songs, consolidation | `c-and-g`, `chord-charts`, `bars-and-counting`, `changing-chords`, `strumming-patterns`, `memory-and-consolidation` (alternate picking and 6/8 moved to tier 1) |
| JustinGuitar tuning and maintenance lessons | Reference pitches, 5th-fret tuning, strings, changing acoustic and electric strings | `relative-tuning-by-ear`, `string-types`, `changing-strings` |
| Hal Leonard Book 1 | Tuning, playing position, chords C, G, Em, rhythms through eighth notes, strumming | `strings-and-tuning`, `holding-the-guitar`, `first-chords`, `first-rhythm` (G7 and D7 are in tier 1 `song-forms/open-dominant-seventh-chords`) |

### Gaps filled

1. **Electric guitar controls and the amp** (new unit `electric-guitar-and-amp`, 5 cards). The skeleton had no place for pickups, the pickup selector, tone and volume controls, or gain versus master volume. RSL Grades 1–3 and LCM Grades 1–3 ask about them, and an adult starting on an electric needs them on day one. Tier 3 `gear-and-tone` builds on this.
2. **Classical posture and left-handedness** in `holding-the-guitar`, so a classical-track learner is not left out.
3. **Action and truss rod** as named terms in `guitar-care` (LCM Grade 1 asks what action means), with humidity numbers from Taylor and D'Addario.
4. **Chord shorthand** (x32010) is taught explicitly (`chord-shape-shorthand`), because every later tier's objectives use it.
5. **String types and gauges** (`string-types`), so that changing strings and choosing a set make sense before tier 3 `setup-and-strings`.
6. **Playing without strain and hearing safety** (`playing-without-strain`): pain warning signs and the NIOSH 85 dBA limit, as a first step toward tier 6 `health-longevity`.
7. **How memory works** (`memory-and-consolidation`): the spacing effect, consolidation during sleep, retrieval and plateaus. This also explains to learners why a spaced-repetition app helps.

### Budget changes

| Module | Skeleton | Now | Reason |
|---|---|---|---|
| `guitar-anatomy` | 25 | 30 (+5) | Room for the electric-guitar-and-amp unit (gap 1). |
| `practice-habits` | 35 | 30 (−5) | Progress tracking folded into `practice-sessions` (practice log) and `focused-practice` (recording yourself); 30 cards still cover planning, strain, slow practice, deliberate practice and memory. |

All other modules keep their skeleton budgets. The tier total stays at 200.

### Coordination with tier 2 (from the coordinator's note)

- Tier 0 only introduces the TAB symbols h, p, /, \, b, r, ~, PM, x and <12> (`tab-symbols`), as the skeleton asks. The techniques themselves are left to tier 2 `lead-technique` and tier 4.
- I avoided terms that tier 2 introduces: "unison" (the tuning unit says "matching pitch"), "reference pitch" (it says "reference note"), and "chord quality" (`eight-essential-chords` says "major/minor pair").
- One overlap remains. Tier 0 `strumming-patterns` introduces "accent", which tier 2 `lead-technique/combining-articulations` also lists. The tier 2 owner could treat it as known.

### Proposals (not applied)

1. **Standard notation comes late.** ABRSM Grade 1 and Hal Leonard Book 1 teach first-position reading on the staff from the start. This path, like RSL, Trinity and JustinGuitar, leads with TAB and defers staff reading to tier 3 `reading-notation`. Tier 1 now teaches the note names in open position, so tier 3 can start there. If the owner wants classical-track parity earlier, about 8 cards of first-position staff reading could move into tier 1 `reading-rhythm`.
2. **Ear skills.** RSL Debut–Grade 3 ear tests (melodic and rhythmic recall) and ABRSM aural tests start at Grade 1. Tiers 0–1 touch ear skills only inside other units: higher or lower, beats, major versus minor, counting time. Tier 3 `ear-training` should begin with recall tests at this level, or a 5-card "listening basics" unit could be added here later.
3. **Singing while playing** (JustinGuitar Grade 3) is not in the skeleton. It matters for working players who sing backing vocals. Proposal: a short unit in tier 3 `rhythm-styles` or tier 6 `live-performance`.

### Method notes

- JustinGuitar returns HTTP 403 to automated fetchers. Its course map and every JustinGuitar practice URL were checked in the browser pane: HTTP 200, the lesson title, and the page's own `"paidContent":false` flag. Paid lessons from the Practical Music Theory course (`mt-` lessons) were excluded.
- musictheory.net renders its lessons with JavaScript, so those pages were also checked in the browser. All other URLs were opened with WebFetch.
- The web-search allowance shared by all agents ran out late in the research. Remaining checks used direct page fetches of known URLs.
- RSL's exact Debut–Grade 3 lists come from the RSL Guitar Syllabus Guide 2012–2018 PDF, which RSL still hosts. The current (2024) RSL book pages list the same skills.

### Sources

- RSL Rockschool, Guitar Syllabus Guide 2012–2018 (Debut–Grade 3 technical work, sight reading, ear tests, General Musicianship Questions): https://cloud.rslawards.com/file/download/rockschoolguitar2012syllabusnew.pdf
- RSL, Electric Guitar Debut (2024): https://www.rslawards.com/products/electric-guitar-debut-2024/ ; Grade 1: https://www.rslawards.com/products/electric-guitar-grade-1/
- Trinity College London, Rock & Pop Guitar syllabus (from 2018; song parameters, playback and improvising tables): https://trinitycollege.com/resource?id=7899
- ABRSM, Guitar syllabus from 2019 (hosted copy; Grades 1–3 requirements, sight-reading parameters, aural tests): https://www.newschool.ie/wp-content/uploads/2019/09/complete_guitar_syllabus.pdf
- LCM (University of West London), Electric Guitar technical requirements and spoken test questions: https://lcme.uwl.ac.uk/media/bcledr1w/technical-requirements-and-spoken-test-questions-electric-guitar.pdf
- JustinGuitar, Beginner Guitar Course Grade 1 (Modules 0–7): https://www.justinguitar.com/classes/beginner-guitar-course-grade-one
- JustinGuitar lessons used: Guitar Anatomy https://www.justinguitar.com/guitar-lessons/guitar-anatomy-b0-010 ; How To Hold Your Guitar https://www.justinguitar.com/guitar-lessons/how-to-hold-your-guitar-b1-102 ; Holding the Guitar https://www.justinguitar.com/guitar-lessons/holding-the-guitar-b1-304 ; Stand Up https://www.justinguitar.com/guitar-lessons/stand-up-bg-1407 ; Learn Your Guitar Amp & Settings https://www.justinguitar.com/guitar-lessons/learn-your-guitar-amp-settings-bg-1607 ; What's the best guitar for beginners? https://www.justinguitar.com/guitar-lessons/what-s-the-best-guitar-for-beginners-b0-020 ; How To Tune A Guitar For Beginners https://www.justinguitar.com/guitar-lessons/how-to-tune-a-guitar-for-beginners-b1-101 ; Tune Up With Reference Pitches https://www.justinguitar.com/guitar-lessons/tune-up-with-reference-pitches-tu-002 ; "5th Fret" Tuning Technique https://www.justinguitar.com/guitar-lessons/5th-fret-tuning-technique-tu-003 ; Open String Note Names https://www.justinguitar.com/guitar-lessons/open-string-note-names-b1-605 ; All About Guitar Strings https://www.justinguitar.com/guitar-lessons/all-about-guitar-strings-gm-102 ; How To Change Strings On An Acoustic Guitar https://www.justinguitar.com/guitar-lessons/how-to-change-strings-on-an-acoustic-guitar-gm-105 ; How To Read Guitar Chord Boxes https://www.justinguitar.com/guitar-lessons/how-to-read-guitar-chord-boxes-b1-104 ; How To Read Guitar TAB https://www.justinguitar.com/guitar-lessons/how-to-read-guitar-tab-b1-405 ; Peter Gunn Theme https://www.justinguitar.com/guitar-lessons/peter-gunn-theme-b1-207 ; Seven Nation Army https://www.justinguitar.com/guitar-lessons/seven-nation-army-b1-309 ; Your Own Songbook https://www.justinguitar.com/guitar-lessons/your-own-songbook-b1-505 ; Positive Finger Placement https://www.justinguitar.com/guitar-lessons/positive-finger-placement-b1-103 ; One Minute Changes https://www.justinguitar.com/guitar-lessons/one-minute-changes-exercise-b1-110 ; How To Use Anchor Fingers https://www.justinguitar.com/guitar-lessons/how-to-use-anchor-fingers-b1-109 ; Air Changes https://www.justinguitar.com/guitar-lessons/air-changes-aspire-to-this-b1-703 ; The 8 Essential Beginner Chord Grips https://www.justinguitar.com/guitar-lessons/the-8-essential-beginner-chord-grips-b1-701 ; The G Chord... hacked! https://www.justinguitar.com/guitar-lessons/the-g-chord-hacked-b1-602 ; Tapping Your Foot https://www.justinguitar.com/guitar-lessons/tapping-your-foot-b1-203 ; Strumming On The Beat https://www.justinguitar.com/guitar-lessons/strumming-on-the-beat-b1-205 ; Counting Ands https://www.justinguitar.com/guitar-lessons/counting-ands-b1-305 ; THE Strumming Pattern https://www.justinguitar.com/guitar-lessons/the-strumming-pattern-b1-404 ; Meet The Metronome https://www.justinguitar.com/guitar-lessons/meet-the-metronome-b1-403 ; Dynamic Improvements https://www.justinguitar.com/guitar-lessons/dynamic-improvements-b1-706 ; Supercharge Your Guitar Practice with Timeboxing https://www.justinguitar.com/guitar-lessons/supercharge-your-guitar-practice-with-timeboxing-bg-001 ; Module 1 Practice Routine https://www.justinguitar.com/guitar-lessons/module-1-practice-routine-b1-116 ; Perfectly Starts Slowly https://www.justinguitar.com/guitar-lessons/perfectly-starts-slowly-bg-1801 ; Beginner Finger Stretches https://www.justinguitar.com/guitar-lessons/beginner-finger-stretches-b1-401 ; The Spacing Effect https://www.justinguitar.com/guitar-lessons/the-spacing-effect-bg-2001 ; Mindful Listening https://www.justinguitar.com/guitar-lessons/mindful-listening-for-guitar-players-bg-1506
- Hal Leonard Guitar Method Book 1, 2nd ed. (Schmid & Koch), publisher's topic list: https://www.halleonard.com/product/699027/hal-leonard-guitar-method-book-1
- D'Addario: tuning guide https://www.daddario.com/blogs/guitar/how-to-tune-a-guitar ; guitar string notes https://www.daddario.com/blogs/guitar/guitar-string-notes ; restringing an acoustic https://www.daddario.com/the-lesson-room/guitar/acoustic-guitar/care/how-to-string-an-acoustic-guitar/ ; restringing an electric https://www.daddario.com/blogs/guitar/how-to-restring-an-electric-guitar ; when to change strings https://www.daddario.com/the-lesson-room/guitar/acoustic-guitar/care/when-to-change-your-strings/ ; choosing a pick https://www.daddario.com/blogs/guitar/how-to-choose-a-guitar-pick ; humidity guide https://www.daddario.com/blogs/guitar/guitar-humidity-and-humidifiers-a-complete-owners-guide
- Taylor Guitars, Spot & Fix a Dry Guitar: https://www.taylorguitars.com/support/spot-fix-dry-guitar
- Fender, How to Tune Your Guitar by Ear (ear-training drill while tuning): https://www.fender.com/articles/setup/how-to-tune-your-guitar-by-ear
- musictheory.net: The Staff, Clefs, and Ledger Lines https://www.musictheory.net/lessons/10 ; Chord Ear Training https://www.musictheory.net/exercises/ear-chord
- CDC/NIOSH, Noise and Hearing Loss (85 dBA over 8 hours): https://www.cdc.gov/niosh/noise/about/index.html
- Ericsson, Krampe & Tesch-Römer (1993), "The Role of Deliberate Practice in the Acquisition of Expert Performance", Psychological Review 100(3) (cited as a pointer; not fetched)
- Walker et al. (2002), "Practice with Sleep Makes Perfect: Sleep-Dependent Motor Skill Learning", Neuron 35(1) (cited as a pointer; not fetched)

## Tier 1 (Open chords and rhythm): research notes

Tier 1 runs from the end of JustinGuitar Grade 1 to roughly RSL Rockschool Grade 3 and Trinity Rock & Pop Grade 3. It covers JustinGuitar Beginner Grades 2–3 plus the barre-chord modules of Intermediate Grades 4–5, and Hal Leonard Books 2–3 for chords, rhythm and drop D. It has 7 modules, 49 units and 300 cards, and `node check-tier.mjs tier-1.json` prints `OK: tier 1, 7 modules, 49 units, 300 cards`.

### Coverage table

| Syllabus or method, level | Topic expected | Unit(s) |
|---|---|---|
| RSL Debut book | String crossing, rests, power chords, riff | `picking-basics/string-crossing`, `reading-rhythm/rests`, `power-chords` units, `power-chords/rock-riffs` |
| RSL Debut–Grade 1 technical work | C major scale (with A natural minor and pentatonics) | C major in open position: `fretboard-notes/open-position-notes`, `string-crossing`; the scale theory is in `music-fundamentals`; pentatonics and minor scales are in tier 2 |
| RSL Debut–Grade 3 technical work, Group C | A riff played from new root notes | `power-chords/rock-riffs` |
| RSL Grade 1 | Two-note power chords; staccato and accents; time signature; whole to eighth notes | `two-note-power-chords`, `syncopation-accents-and-stops`, `time-signatures`, `note-values` (slides and double stops are in tier 2) |
| RSL Grade 2 | Three-note power chords; C, F and G chords; Amaj7, Cmaj7, Dmaj7; Am7, Dm7, Em7; palm muting; alternate picking; arpeggiated chords; shuffle feel; sixteenth notes and rests | `three-note-power-chords`, `barre-chords/the-f-chord`, `song-forms/open-maj7-and-m7-chords`, `palm-muting`, `alternate-picking-on-one-string`, `picking-chord-notes`, `triplets-and-swing`, `counting-eighths-and-sixteenths`, `rests` (pull-offs are in tier 2) |
| RSL Grade 3 | Major and minor barre chords; dominant 7ths A7, C7, D7, E7; open-string pedal tones; cross picking | `barre-chords` units, `open-dominant-seventh-chords`, `barre-seventh-shapes`, `cross-picking-and-pedal-tones` (bends, two-octave scales and arpeggios are in tier 2) |
| RSL Grade 2–3 GMQ | Pitch names of notes | `music-fundamentals/sharps-and-flats`, `fretboard-notes` units |
| Trinity Grades 1–3 songs | Staccato and accents; right-hand damping; palm mute; 2/4, 6/8 and 12/8; semiquavers; three-note power chords; half or partial barre chords; occasional full barres; fingerstyle | `syncopation-accents-and-stops`, `palm-muting`, `time-signatures`, `counting-eighths-and-sixteenths`, `three-note-power-chords`, `barre-technique`, `first-fingerpicking` (slides, hammer-ons, pull-offs, bends and vibrato are in tier 2) |
| Trinity Initial–Grade 3 playback | Dotted rhythms, rests, swung quavers, first and second position | `reading-rhythm` units, `open-position-notes` |
| Trinity Initial–Grade 3 improvising | I, IV and V chords; 3/4, swing and 6/8 grooves; rock, pop ballad, country and blues styles | `common-progressions`, `twelve-bar-blues`, `time-signatures`, `triplets-and-swing` (diatonic chords on every degree are in tier 2 `diatonic-harmony`) |
| ABRSM Grades 1–3 | Chromatic scale (Grade 2); fingers-only and thumb-only scales; dotted rhythms; 2/4, 3/4 and 3/8; staccato | `chromatic-scale`, `first-fingerpicking`, `dots-and-ties`, `time-signatures`, `syncopation-accents-and-stops` (rest and free strokes are in tier 2 and tier 4; staff reading is in tier 3) |
| LCM Step–Grade 3 | B7, D7, G7; Amaj7, Cmaj7, Dmaj7, Fmaj7, Gmaj7; Dm7; F; barre chords in two positions; naming the note at any string and fret | `open-dominant-seventh-chords`, `open-maj7-and-m7-chords`, `the-f-chord`, `naming-barre-chords`, `fretboard-notes` units |
| JustinGuitar Grade 2, Modules 8–10 | Notes in open position, 8th-note and 16th-note strumming, pick manipulation, F chord, all-stop mute, C major scale, pinky workout, alternate picking in C major, the rhythm push | `open-position-notes`, `counting-eighths-and-sixteenths`, `pick-grip-and-angle`, `the-f-chord`, `syncopation-accents-and-stops`, `major-scale-formula`, `finger-independence`, `string-crossing` |
| JustinGuitar Grade 2, Modules 11–14 | Introduction to fingerstyle, power chords, palm muting, distortion, riffs, open 7th chords, shuffle, 12-bar blues, the backbeat hit | `first-fingerpicking`, `power-chords` units, `open-dominant-seventh-chords`, `triplets-and-swing`, `twelve-bar-blues`, `syncopation-accents-and-stops` (sus and slash chords, chords in keys, pentatonics and hammer-ons are in tier 2) |
| JustinGuitar Grade 3, Modules 15–22 | Finger gym, capo use, picking individual strings, the E and A shapes, easy barre chords | `finger-independence`, `using-a-capo`, `picking-chord-notes`, `barre-chords` units (triads, CAGED, legato, vibrato and fingerstyle patterns are in tier 2; open tunings are in tier 4) |
| JustinGuitar Intermediate Grades 4–5 | E-shape barre chords (major, minor, 7); A-shape barre chords (major, minor, 7, m7); rests and ties | `e-shape-major-and-minor`, `a-shape-major-and-minor`, `barre-seventh-shapes`, `rests`, `dots-and-ties` |
| Hal Leonard Book 2 | Am, Dm, A, E, F and B7 chords; power chords; syncopation, dotted rhythms and triplets; fingerstyle | `the-f-chord`, `open-dominant-seventh-chords` (B7), `power-chords`, `reading-rhythm` units, `first-fingerpicking` |
| Hal Leonard Book 3 | Barre chords (E-type and A-type), drop D, sixteenth notes, chromatic scale | `barre-chords` units, `drop-d-tuning`, `counting-eighths-and-sixteenths`, `chromatic-scale` |

### Gaps filled

1. **Seventh chords early** (coordinator item 1, and RSL Grades 2–3, LCM Grades 1–2, Hal Leonard Books 1–2). New units: `song-forms/open-dominant-seventh-chords` (E7, A7, D7, B7, G7, C7), `song-forms/open-maj7-and-m7-chords`, and `barre-chords/barre-seventh-shapes` (E-shape and A-shape 7 and m7).
2. **Natural harmonics** (coordinator item 2): `fretboard-notes/natural-harmonics` (4 cards) covers the 12th, 7th and 5th frets, how to sound them, why they work at those points, and tuning with harmonics. Tier 4 builds artificial, pinch and tap harmonics on this.
3. **Cross picking and open-string pedal tones** (coordinator item 3, RSL Grade 3): `picking-basics/cross-picking-and-pedal-tones`.
4. **Riffs moved to new roots**, the riff exercise in every RSL grade: `power-chords/rock-riffs`.
5. **Syncopation, accents and stops** (RSL Grade 1 staccato and accents, Trinity Grade 1, JustinGuitar's push, all-stop mute and backbeat lessons): `reading-rhythm/syncopation-accents-and-stops`.
6. **Song maps** (D.C., D.S., Coda, Fine) next to song sections, so learners can follow real charts: `song-forms/song-sections-and-maps`.
7. **Open-position note names and the C major scale there** (RSL Debut–Grade 1, Hal Leonard first position): `fretboard-notes/open-position-notes`.

### Budget changes

| Module | Skeleton | Now | Reason |
|---|---|---|---|
| `music-fundamentals` | 55 | 50 (−5) | Key-signature patterns (the order of sharps and flats, one more sharp per key) are left to tier 2 `keys-circle-of-fifths`; 50 cards cover the alphabet, steps, accidentals, the chromatic scale and spelling all 15 major scales. |
| `song-forms` | 40 | 45 (+5) | Room for the open dominant 7th and maj7/m7 units (coordinator item 1) next to progressions, capo, transposing and the 12-bar blues. Retitled "Seventh chords, progressions and song forms". |

Inside their budgets, I also restructured three modules:

- **`fretboard-notes` (40):** gains the 4-card harmonics unit. A separate "unisons" unit was dropped, because tier 0 tuning and tier 2 `intervals/fretboard-interval-shapes` cover unisons.
- **`power-chords` (35):** the standalone muting unit was dropped, because tier 2 `lead-technique/muting-for-lead` owns muting. Basic muting stays inside the power-chord objectives, and `rock-riffs` takes its cards.
- **`picking-basics` (40):** fingerpicking is cut to a 5-card p-i-m-a introduction, leaving setup, patterns and pinches to tier 2 `fingerstyle`. Cross picking and pedal tones take 7 cards.

The tier total stays at 300.

### Coordination with tier 2

Tier 2 (`tier-2.json`) teaches these topics in depth, so tier 1 does not:

- intervals, unisons as intervals, and the B-string offset (tier 1 describes the extra fret in octave shapes without naming it);
- key signatures, the order of sharps, the circle of fifths, scale-degree names (tier 1 says "degree 1", not "tonic") and minor scales;
- triad qualities, "chord quality", sus and add9 chords, inversions and slash chords (no G/B or D/F♯ grips in tier 1);
- chords in a key, Roman numerals, transposing by numerals and chord functions;
- pentatonic and blues scales;
- hammer-ons, pull-offs, slides, bends, vibrato and muting terms (`slur` was also left to tier 2);
- fingerstyle setup, free stroke, arpeggio patterns, pinches, alternating bass and Travis picking.

Tier 1 now introduces five terms that tier 2 also lists as new. The tier 2 owner could mark them as review:

| Term | Introduced in tier 1 | Also listed in tier 2 |
|---|---|---|
| key | `music-fundamentals/major-scale-formula` (needed for capo and transposing) | `keys-circle-of-fifths/sharp-key-signatures` |
| scale degree | `music-fundamentals/major-scale-formula` | `intervals/interval-qualities` |
| dominant 7th chord | `song-forms/open-dominant-seventh-chords` (coordinator item 1) | `diatonic-harmony/chord-functions` |
| p i m a | `picking-basics/first-fingerpicking` (allowed by the coordinator) | `fingerstyle/fingerstyle-hand-setup` |
| arpeggiated chord | `picking-basics/picking-chord-notes` (RSL Grade 2) | `triads/triads-in-rhythm-parts` |

Tier 1 presents progressions (I–IV–V–I, I–V–vi–IV and so on) and the 12-bar blues by chord names, in the keys of G, C, A and E. The only theory it adds is that the blues uses the chords on the 1st, 4th and 5th notes of the scale. Tier 2 `diatonic-harmony/progressions-and-root-motion` then labels them with numerals and functions.

### Proposals (not applied)

1. **Tier 3 `seventh-chords`** should treat the open 7, maj7 and m7 grips and the E-shape and A-shape 7 and m7 barres as known, and focus on construction, other voicings and ii–V–I.
2. **Tier 3 `reading-notation`** can start from the open-position note names taught here (see tier 0 notes, proposal 1).
3. **A source error to avoid.** D'Addario's drop D guide says to match the 6th string's 7th-fret harmonic with the 5th string's 5th-fret harmonic. Those notes are A3 and A4, an octave apart. A same-pitch check is the 6th string's 7th-fret harmonic against the 5th string's 12th-fret harmonic, or the 6th string's 12th-fret harmonic against the open 4th string. Tier 1's drop D objectives use fretted checks instead (the 7th fret against the open 5th string, and the open 6th an octave below the open 4th). The page is still linked as a practice resource for one-finger power chords.

### Method notes

These are the same as for tier 0. JustinGuitar and musictheory.net pages were checked in the browser pane (HTTP 200, title, and JustinGuitar's `"paidContent":false` flag); other pages were checked with WebFetch. Paid JustinGuitar music-theory lessons (`mt-`) were excluded. The shared web-search allowance ran out late in the research, so the last checks used direct page fetches.

### Sources

- RSL Rockschool, Guitar Syllabus Guide 2012–2018 (Debut–Grade 3 technical work tables, sight reading, ear tests, GMQ): https://cloud.rslawards.com/file/download/rockschoolguitar2012syllabusnew.pdf
- RSL Electric Guitar books (2024), "what you'll learn": Debut https://www.rslawards.com/products/electric-guitar-debut-2024/ ; Grade 1 https://www.rslawards.com/products/electric-guitar-grade-1/ ; Grade 2 https://www.rslawards.com/products/electric-guitar-grade-2-2024/ ; Grade 3 https://www.rslawards.com/products/electric-guitar-grade-3-2024/
- Trinity College London, Rock & Pop Guitar syllabus (from 2018): https://trinitycollege.com/resource?id=7899
- ABRSM, Guitar syllabus from 2019 (hosted copy): https://www.newschool.ie/wp-content/uploads/2019/09/complete_guitar_syllabus.pdf
- LCM, Electric Guitar technical requirements and spoken test questions: https://lcme.uwl.ac.uk/media/bcledr1w/technical-requirements-and-spoken-test-questions-electric-guitar.pdf
- JustinGuitar course maps: Grade 2 https://www.justinguitar.com/classes/beginner-guitar-course-grade-two ; Grade 3 https://www.justinguitar.com/classes/beginner-guitar-course-grade-three ; Intermediate Grade 4 https://www.justinguitar.com/classes/intermediate-guitar-course-grade-four ; Intermediate Grade 5 https://www.justinguitar.com/classes/intermediate-guitar-course-grade-five
- JustinGuitar lessons used: Understanding Music Notes https://www.justinguitar.com/guitar-lessons/understanding-music-notes-b1-504 ; C Major Scale https://www.justinguitar.com/guitar-lessons/c-major-scale-b2-905 ; Notes In Open Position https://www.justinguitar.com/guitar-lessons/notes-in-open-position-b2-809 ; Feeling The Frets https://www.justinguitar.com/guitar-lessons/feeling-the-frets-bg-1004 ; Tune Your Guitar Using Harmonics https://www.justinguitar.com/guitar-lessons/tune-your-guitar-using-harmonics-tu-004 ; Rhythm Essentials https://www.justinguitar.com/guitar-lessons/rhythm-essentials-rm-001 ; Understanding Rests https://www.justinguitar.com/guitar-lessons/understanding-rests-rm-003 ; Understanding Music Ties & Strumming Patterns https://www.justinguitar.com/guitar-lessons/understanding-music-ties-strumming-patterns-rm-002 ; Ups To The All Down (16ths) https://www.justinguitar.com/guitar-lessons/ups-to-the-all-down-16ths-b2-906 ; The Rhythm Push https://www.justinguitar.com/guitar-lessons/the-rhythm-push-bg-1007 ; All Stop Mute https://www.justinguitar.com/guitar-lessons/all-stop-mute-b2-903 ; The Backbeat Hit https://www.justinguitar.com/guitar-lessons/the-backbeat-hit-bg-1405 ; Shuffle Grooves & Strumming https://www.justinguitar.com/guitar-lessons/shuffle-grooves-strumming-bg-1302 ; A 6:8 Strumming Pattern https://www.justinguitar.com/guitar-lessons/a-6-8-strumming-pattern-b1-604 ; Power Chords https://www.justinguitar.com/guitar-lessons/power-chords-bg-1201 ; Muting Strings Deliberately https://www.justinguitar.com/guitar-lessons/muting-strings-deliberately-b2-804 ; Palm Muting https://www.justinguitar.com/guitar-lessons/palm-muting-bg-1203 ; Understanding Distortion https://www.justinguitar.com/guitar-lessons/understanding-distortion-bg-1204 ; Enter Sandman https://www.justinguitar.com/guitar-lessons/enter-sandman-bg-1205 ; Writing Riffs https://www.justinguitar.com/guitar-lessons/writing-riffs-bg-1206 ; The F Chord https://www.justinguitar.com/guitar-lessons/the-f-chord-b2-901 ; F Chord Cheats https://www.justinguitar.com/guitar-lessons/f-chord-cheats-b2-902 ; F Chord Changes https://www.justinguitar.com/guitar-lessons/f-chord-changes-bg-1003 ; Shifting The F https://www.justinguitar.com/guitar-lessons/shifting-the-f-bg-1103 ; Easy Barre Chords For Beginners https://www.justinguitar.com/guitar-lessons/easy-barre-chords-for-beginners-bg-2303 ; E Shape Barre Chords: Major https://www.justinguitar.com/guitar-lessons/e-shape-barre-chords-major-4b-001 ; E Shape Barre Chords: Minor https://www.justinguitar.com/guitar-lessons/e-shape-barre-chords-minor-4b-002 ; E Shape Chords: Dominant 7th https://www.justinguitar.com/guitar-lessons/e-shape-chords-dominant-7th-4b-003 ; A Shape Barre Chords: Major https://www.justinguitar.com/guitar-lessons/a-shape-barre-chords-major-ash-001 ; A Shape Barre Chords: Minor https://www.justinguitar.com/guitar-lessons/a-shape-barre-chords-minor-ash-002 ; Open 7th Chords https://www.justinguitar.com/guitar-lessons/open-7th-chords-bg-1301 ; 5 Common Chord Progressions https://www.justinguitar.com/guitar-lessons/5-common-chord-progressions-bg-1011 ; 12 Bar Blues Progressions https://www.justinguitar.com/guitar-lessons/12-bar-blues-progressions-bg-1303 ; 12 Bar Shuffle Riff https://www.justinguitar.com/guitar-lessons/12-bar-shuffle-riff-bg-1306 ; All About Capos https://www.justinguitar.com/guitar-lessons/all-about-capos-b1-308 ; Using a Capo https://www.justinguitar.com/guitar-lessons/using-a-capo-bc-163 ; Memorize Easy Songs https://www.justinguitar.com/guitar-lessons/memorize-easy-songs-b1-707 ; Beginner Alternate Picking https://www.justinguitar.com/guitar-lessons/beginner-alternate-picking-b1-601 ; Alternate Picking C Major https://www.justinguitar.com/guitar-lessons/alternate-picking-c-major-bg-1005 ; Pick Manipulation https://www.justinguitar.com/guitar-lessons/pick-manipulation-b2-806 ; Finger Gym https://www.justinguitar.com/guitar-lessons/play-better-guitar-the-finger-gym-exercise-bg-1503 ; Pinky Workout https://www.justinguitar.com/guitar-lessons/pinky-workout-b2-907 ; How to Pick Individual Strings While Strumming https://www.justinguitar.com/guitar-lessons/how-to-pick-individual-strings-while-strumming-bg-1703 ; Wish You Were Here Riff https://www.justinguitar.com/guitar-lessons/wish-you-were-here-riff-for-beginners-b2-808 ; Introduction to Fingerstyle Guitar https://www.justinguitar.com/guitar-lessons/introduction-to-fingerstyle-guitar-bg-1105 ; Happy Birthday Finger Style https://www.justinguitar.com/guitar-lessons/happy-birthday-finger-style-bg-1106
- Hal Leonard Guitar Method, publisher topic lists: Book 1 https://www.halleonard.com/product/699027/hal-leonard-guitar-method-book-1 ; Book 2 https://www.halleonard.com/product/699020/hal-leonard-guitar-method-book-2 ; Book 3 https://www.halleonard.com/product/699030/hal-leonard-guitar-method-book-3
- musictheory.net: Note Duration https://www.musictheory.net/lessons/11 ; Measures and Time Signature https://www.musictheory.net/lessons/12 ; Rest Duration https://www.musictheory.net/lessons/13 ; Dots and Ties https://www.musictheory.net/lessons/14 ; Simple and Compound Meter https://www.musictheory.net/lessons/15 ; Steps and Accidentals https://www.musictheory.net/lessons/20 ; The Major Scale https://www.musictheory.net/lessons/21 ; Common Chord Progressions https://www.musictheory.net/lessons/57 ; Fretboard Note Identification https://www.musictheory.net/exercises/fretboard ; Scale Construction https://www.musictheory.net/exercises/scale-construction
- Open Music Theory (v1): Pitches https://openmusictheory.github.io/pitches.html ; Rhythmic values https://openmusictheory.github.io/rhythmicValues.html ; Meter https://openmusictheory.github.io/meter.html ; Syncopation in pop/rock music https://openmusictheory.github.io/syncopation.html ; Form in pop/rock music https://openmusictheory.github.io/popRockForm.html ; The blues progression https://openmusictheory.github.io/popRockHarmony-blues.html
- D'Addario: tuning guide (harmonic tuning) https://www.daddario.com/blogs/guitar/how-to-tune-a-guitar ; choosing a pick https://www.daddario.com/blogs/guitar/how-to-choose-a-guitar-pick ; drop D guide (see the harmonic caveat above) https://www.daddario.com/blogs/guitar/drop-d-tuning-guide-for-guitar-setup-playing-and-techniques
- Goodrick, *The Advancing Guitarist* (single-string and fretboard approach; cited as the book alone)

## Tier 2 notes: Fretboard, scales and keys

`node check-tier.mjs tier-2.json` prints `OK: tier 2, 8 modules, 63 units, 400 cards`.

### Shape of the tier

| Module | Cards | Units |
|---|---|---|
| intervals | 50 | 8 |
| keys-circle-of-fifths | 45 | 8 |
| triads | 55 | 9 |
| diatonic-harmony | 55 | 9 |
| pentatonic-blues-scales | 50 | 7 |
| major-scale-caged | 45 | 7 |
| lead-technique | 55 | 8 |
| fingerstyle | 45 | 7 |
| **Total** | **400** | **63** |

**Teaching order.** Technique starts at unit 3, so the learner is never more than two theory units away from the guitar:

1. Interval units alternate with pentatonic position 1, hammer-ons, pull-offs, slides, muting and bending (units 1–17).
2. Key signatures and minor scales alternate with vibrato, pentatonic positions 2–5, connecting positions and major pentatonic (18–30).
3. Triads alternate with the first fingerstyle units and the CAGED chord shapes (31–45).
4. Diatonic harmony alternates with the CAGED and 3NPS scale patterns, pentatonic soloing over changes and Travis picking (46–63).

Intervals come before triads, triads before diatonic harmony, and bends and vibrato sit next to the pentatonic shapes that use them.

### Budget changes

None. Every module keeps its skeleton budget. Units run 4–10 cards, most of them 5–8.

### Coverage table

Grade numbers are the exam boards' own. Where a topic sits in another tier, the unit column says so.

#### RSL Rockschool Electric Guitar (2024 syllabus), Grades 3–5

| Topic expected | Unit(s) |
|---|---|
| G3–5 scales: major, natural minor, major and minor pentatonic, blues; two fingerings or positions (G4–5) | keys-circle-of-fifths/relative-minor-keys; major-scale-caged/major-scale-e-and-a-shapes, major-scale-c-g-d-shapes; pentatonic-blues-scales/pentatonic-position-1, pentatonic-positions-2-to-5, blues-scale, major-pentatonic-scale |
| G5 harmonic minor scale | keys-circle-of-fifths/harmonic-and-melodic-minor, minor-scales-on-the-fretboard |
| G5 chords: major and minor triads in three inversions on the top three strings, in C | triads/triads-on-strings-1-3 |
| G3 chords strummed once then arpeggiated; G3–5 major and minor arpeggios | triads/triads-in-rhythm-parts (one-octave arpeggios only); the full system is in tier 3 arpeggios (see proposals) |
| G3 dominant 7th chords; G4 maj7, m7 and dom7 chords and arpeggios | V7 spelling and function only: diatonic-harmony/chord-functions. Voicings are in tier 3 seventh-chords (see proposals) |
| G3 bends and pre-bends; G4 string bends | lead-technique/string-bending-basics, bend-types-and-intonation |
| G4 double-stop fills | intervals/thirds-and-sixths-double-stops |
| G4 wide stretches | major-scale-caged/three-notes-per-string |
| G5 playing over changes; improvisation and interpretation test | pentatonic-blues-scales/soloing-and-phrasing |
| G3–5 general musicianship: chord construction, key signatures, a scale for the solo section | triads/triad-qualities, spelling-triads; keys module; soloing-and-phrasing |
| G4–5 harmonic recall (I, IV, V, vi) | diatonic-harmony/chord-functions (hearing function), progressions-and-root-motion |
| G3 open-string pedal tones and cross picking | Not in tier 2 (see proposals) |
| G5 natural harmonics | Tier 4 legato-tapping-harmonics (see proposals) |

#### Trinity Rock & Pop Guitar (syllabus from 2018, online edition April 2026), Grades 3–5

| Topic expected | Unit(s) |
|---|---|
| G3 quarter-tone, semitone and tone bends; vibrato | lead-technique/string-bending-basics, bend-types-and-intonation, vibrato |
| G3 hammer-ons and pull-offs; G2–4 slides | lead-technique/hammer-ons, pull-offs-and-trills, slides |
| G3 fingerstyle; 6/8 and 12/8 | fingerstyle module (arpeggio-patterns covers 3/4 and 6/8) |
| G3 positions moving up the neck; G4–5 faster and fast shifts | pentatonic-blues-scales/connecting-positions; major-scale-caged/sequences-and-position-shifts |
| G3 playback: blues scale, two-note chords, H-O and P-O | blues-scale; thirds-and-sixths-double-stops; hammer-ons |
| G4 playback: three-note chords, slides, palm muting, double-stopped melodic playing | triads string-set units; slides; muting-for-lead; thirds-and-sixths-double-stops |
| G3–5 improvising: blues (G3), four-bar solos (G4), eight-bar solos (G5); sus4 chords (G5) | soloing-and-phrasing; triads/sus-and-add9-chords |
| G5 "any key" | keys module and every movable-shape unit |
| G4 improvising over maj7 and m7 chords; reggae and R'n'B | Tier 3 seventh-chords and rhythm-styles |
| G5 mandolin-style picking | Tier 4 advanced-picking (tremolo) |

#### ABRSM Music Theory, Grades 3–5

Taken from mymusictheory.com's syllabus comparison, because abrsm.org returned 403 to my fetcher.

| Topic expected | Unit(s) |
|---|---|
| Keys up to 4, 5 and 6 sharps or flats, major and minor | keys-circle-of-fifths/sharp-key-signatures, flat-key-signatures, circle-of-fifths, relative-minor-keys, parallel-keys |
| G3 melodic minor (harmonic minor from earlier grades) | harmonic-and-melodic-minor |
| G3 intervals above the tonic; G4 above any note; G5 compound intervals | interval-qualities, building-intervals, inversion-and-compound-intervals |
| G4 double sharps and flats, enharmonic equivalents | building-intervals; tritone-and-enharmonic-intervals |
| G4 technical names of scale degrees | scale-degree-names |
| G3 tonic triads; G4 dominant and subdominant triads; G5 supertonic triads, inversions, cadences | harmonizing-the-major-scale; chord-functions; inversions-and-slash-chords; cadences |
| G5 identifying the key | finding-the-key |
| Chromatic scale (G4) | Assumed from tier 1 music-fundamentals |
| Alto and tenor clefs, ornaments, orchestral instruments, transposing instruments, irregular meters | Left out as not guitar-relevant at this tier (meters belong to tiers 1 and 5) |

#### Berklee core

PW-111 Music Application and Theory is now Berklee's first core harmony course, in the Harmony 1 slot ahead of HR-112 Harmony 2. ET-111 is Ear Training 1.

| Topic expected | Unit(s) |
|---|---|
| PW-111: major and natural minor scales in all keys | keys module; major-scale-caged |
| PW-111: diatonic triads, chord function, bass movement | harmonizing-the-major-scale, roman-numerals, chord-functions, progressions-and-root-motion, inversions-and-slash-chords |
| PW-111: writing in major and Aeolian | minor-key-harmony |
| PW-111: secondary dominants and modal interchange "in limited contexts" | borrowed-chords (modal interchange only). Secondary dominants are in tier 4 jazz-harmony |
| PW-111: diatonic seventh chords | Tier 3 seventh-chords |
| ET-111: intervals 2nds–7ths in major keys | hearing-intervals |
| ET-111: I, IV, V, V7 and tendency tones | chord-functions (hearing function, V7 tritone resolution); harmonic-and-melodic-minor (leading tone) |
| ET-111: solfège, sight-singing, dictation | Tier 3 ear-training |

#### JustinGuitar

| Topic expected | Unit(s) |
|---|---|
| PMT Module 3: major scale theory and key signatures | keys module |
| PMT 4.1: triad theory and practice | triads module |
| PMT 4.2: chords in keys and common progressions | diatonic-harmony module |
| PMT 4.3: cycle of 5ths | circle-of-fifths |
| PMT 5.1: diatonic and chromatic intervals | intervals module |
| PMT 5.3: pentatonics and minor scales | pentatonic module; keys minor units |
| PMT 5.4: harmonic analysis | chord-functions, finding-the-key (note-over-chord analysis is tier 4) |
| PMT 6.2 and 7.1: CAGED shapes | major-scale-caged |
| PMT 5.2 (four-note chords), 6.1 (extensions), 7.2 (modes) | Tiers 3 and 4 |
| Intermediate G4: Major Scale Maestro 1; Essential Blues Lead (patterns 1–2, bending, vibrato, curl, blues scale) | major-scale-caged; pentatonic module; lead-technique |
| Intermediate G5: Folk Fingerstyle (patterns, Travis, hammer-ons and flick-offs, chord melody) | fingerstyle module |
| Intermediate G5: bending and vibrato | lead-technique |
| Intermediate G6: Blues Solos All Over (patterns 3–5, unison bends, linking); Colouring the Blues | pentatonic-positions-2-to-5, connecting-positions, bend-types-and-intonation, blues-scale |
| Intermediate G6: funk and jazz modules | Tiers 3–5 |

#### Open Music Theory and LCM

| Topic expected | Unit(s) |
|---|---|
| OMT: intervals (generic, quality, compound, inversion, consonance) | intervals module |
| OMT: key signatures and circle of fifths | keys module |
| OMT: triads (qualities, lead-sheet symbols, Roman numerals) | triads; roman-numerals |
| OMT: harmonic functions; cadence types | chord-functions; cadences |
| LCM Electric G3–5: intervals above a note; four chords in the keys of A and D; A major pentatonic notes | building-intervals; harmonizing-the-major-scale; major-pentatonic-scale |
| LCM Electric G5: B♭ major in three positions; G harmonic minor; A minor pentatonic in 5ths; sus4 and 6 chords | major-scale-c-g-d-shapes; minor-scales-on-the-fretboard; sequences-and-position-shifts; sus-and-add9-chords. 6 chords are not placed anywhere (see proposals) |

### Gaps filled

These go beyond the skeleton's module summaries. All come from the syllabi above.

- **Double stops in 3rds and 6ths** (RSL G4, Trinity G4), as the guitar application of intervals and interval inversion.
- **Key-signature topics:**
  - scale-degree names;
  - the key-signature calculation method;
  - parallel keys;
  - harmonic and melodic minor, with a fingering unit (ABRSM G3–5, RSL G5, LCM G5).
- **Chord types and voicings:**
  - sus2, sus4 and add9 chords;
  - slash chords and open and close voicing (Berklee Online Guitar Fundamentals lesson 11, Trinity G5);
  - diminished and augmented shapes used as passing chords.
- **V7 and the tritone resolution** inside chord functions (ABRSM G5 cadences, Berklee ET-111, Trinity G4 dominant 7ths).
- **Borrowed chords (♭III, iv, ♭VI, ♭VII) and modulation**: Berklee PW-111, and modulation in Trinity Theory Grade 4.
- **Soloing material:**
  - the major blues scale;
  - mixing major and minor pentatonic;
  - targeting chord tones when the chord changes (RSL G5 "playing over changes").
- **Major-scale practice:** three-notes-per-string patterns and scale sequences in 3rds and in groups (LCM G5–6).
- **Fingerstyle history:** landmarks for Merle Travis, Chet Atkins and Elizabeth Cotten, checked against their Wikipedia articles.

### Proposals for other tiers

These are not built into tier 2. Each one needs a decision by whoever owns the tier named.

1. **Seventh chords arrive too late for the exams.** RSL wants dominant 7ths at G3, and maj7, m7 and dom7 chords and arpeggios at G4. Trinity improvising uses 7th chords at G3 and maj7 and m7 at G4. The skeleton starts seventh chords in tier 3.
   - Proposal: tier 0/1 should include open and E-shape and A-shape dominant-7th grips (E7, A7, D7, B7), and tier 3 should open with seventh-chords.
   - Tier 2 only adds V7's spelling and function.
2. **Natural harmonics** (RSL G5; Trinity G6 playback) sit in tier 4.
   - Proposal: add a 4-card "natural harmonics at frets 12, 7 and 5" unit to tier 1, or to tier 2 lead-technique by taking cards from combining-articulations.
   - Tier 4 would keep artificial, pinch and tapped harmonics.
   - I did not add it, because tier 4's summary claims it.
3. **Arpeggios:** RSL G3–5 test one- and then two-octave major and minor arpeggios. Tier 2 covers only one-octave arpeggiated triads (triads-in-rhythm-parts), so tier 3's arpeggios module should start from two-octave triad arpeggios rather than re-teach one-octave shapes.
4. **6 and m6 chords** (LCM G5 B♭m6 and C6; Trinity G6 "added 6th chords") are not placed in any tier. Proposal: tier 3 seventh-chords names them explicitly as four-note chords.
5. **Picking techniques:**
   - Cross picking and open-string pedal-tone riffs (RSL G3) have no home. Proposal: tier 1 picking-basics.
   - Mandolin-style tremolo picking (Trinity G5) stays in tier 4.
6. **Ear-training overlap:** tier 2 has a 5-card hearing-intervals unit (reference melodies, consonance and dissonance) and hearing chord function. Tier 3 ear-training should build recognition drills and transcription on top of these rather than repeat the reference-song list.
7. **Key signatures on the staff:** tier 2 teaches signatures by their number and names of accidentals, without staff reading. Tier 3 reading-notation should add how signatures sit on the treble staff.
8. **Possible pentatonic overlap with tier 1:** JustinGuitar's Beginner Grade 2 (Module 8) already teaches the open E minor pentatonic and deliberate muting. If tier 1 also teaches the movable position 1, cut pentatonic-position-1 to 4 cards and give the 2 cards to soloing-and-phrasing.
9. **Key-term coordination:**
   - "p i m a" may also be introduced in tier 1 picking-basics.
   - "dominant seventh chord" is introduced here and will reappear in tier 3.
   - Tier 2 uses "borrowed chord" and leaves "modal interchange" to tier 6 and secondary dominants (V/V) to tier 4.
10. **Single key terms:** seven application units list one key term because they introduce only one genuine new term, for example caged-sequence and three-notes-per-string. I did not pad them with invented terms.

### Sources

**Exam syllabi**

- RSL Rockschool Electric Guitar Grade 3, 4 and 5 (2024):
  - https://www.rslawards.com/products/electric-guitar-grade-3-2024/
  - https://www.rslawards.com/products/electric-guitar-grade-4-2024/
  - https://www.rslawards.com/products/electric-guitar-grade-5-2024/
- RSL exam details, Grades 3, 4 and 5:
  - https://www.rslawards.com/tabbed-content/electric-guitar-grade-three/
  - https://www.rslawards.com/tabbed-content/electric-guitar-grade-four/
  - https://www.rslawards.com/tabbed-content/electric-guitar-grade-five/
- Trinity Rock & Pop Guitar syllabus (from 2018; PDF read directly): https://www.trinitycollege.com/resource?id=7899
- Trinity digital grades page: https://www.trinitycollege.com/resource?id=9167
- ABRSM and Trinity theory syllabus comparison: https://mymusictheory.com/exam-boards/abrsm-v-trinity-syllabus-comparison/
- LCM Electric Guitar technical requirements and spoken questions: https://lcme.uwl.ac.uk/media/bcledr1w/technical-requirements-and-spoken-test-questions-electric-guitar.pdf

**Berklee**

- Harmony core sequence: https://college.berklee.edu/harmony
- PW-111: https://college.berklee.edu/node/2274846
- HR-112: https://college.berklee.edu/node/2270786
- ET-111: https://college.berklee.edu/node/2270561
- Berklee Online Ear Training 1: https://online.berklee.edu/courses/ear-training-1
- Berklee Online Guitar Fundamentals (OGUIT-105): https://online.berklee.edu/courses/guitar-fundamentals

**JustinGuitar course outlines**

- Practical Music Theory: https://www.justinguitar.com/classes/practical-music-theory-course-fast-hands-on
- Intermediate Grade 4: https://www.justinguitar.com/classes/intermediate-guitar-course-grade-four
- Intermediate Grade 5: https://www.justinguitar.com/classes/intermediate-guitar-course-grade-five
- Intermediate Grade 6: https://www.justinguitar.com/classes/intermediate-guitar-course-grade-six

**Open Music Theory (v1)**

- https://openmusictheory.github.io/intervals.html
- https://openmusictheory.github.io/keySignatures.html
- https://openmusictheory.github.io/triads.html
- https://openmusictheory.github.io/harmonicFunctions.html
- https://openmusictheory.github.io/cadenceTypes.html

**musictheory.net**

- Lessons index: https://www.musictheory.net/lessons (lessons 22–25, 30–33, 40, 42–44, 50, 55–57)
- Exercises index: https://www.musictheory.net/exercises

**Manufacturer guides**

- D'Addario CAGED guide: https://www.daddario.com/the-lesson-room/guitar/guitarists-guide-to-the-caged-system/
- Yamaha CAGED article (used for background, not cited in the JSON): https://hub.yamaha.com/guitars/g-how-to/using-the-caged-system-to-expand-your-guitar-vocabulary/
- Fender Travis-picking article: https://www.fender.com/articles/techniques/travis-picking-on-guitar

**Facts for landmark and ear cards**

- https://en.wikipedia.org/wiki/Merle_Travis
- https://en.wikipedia.org/wiki/Elizabeth_Cotten
- https://en.wikipedia.org/wiki/Interval_recognition (source of the reference melodies)

**Books, cited without chapter numbers**

- Kostka & Payne, *Tonal Harmony*
- Greene, *Chord Chemistry*
- Leavitt, *A Modern Method for Guitar* (Berklee Press)
- Goodrick, *The Advancing Guitarist*
- Tagliarino, *Guitar Fretboard Workbook*: https://www.halleonard.com/product/695712/guitar-fretboard-workbook-2nd-edition
- Wyatt & Schroeder, *Harmony and Theory*: https://www.halleonard.com/product/695161/harmony-and-theoryharmony-and-theory
- Nolan & Gill, *Rock Lead Basics* (Musicians Institute Press)
- Hanson, *The Art of Contemporary Travis Picking*: https://www.halleonard.com/product/266628/the-art-of-contemporary-travis-picking
- Edwards, *Fretboard Logic SE*

### How the practice URLs were checked

**All 32 practice links load and match their drill.**

- **WebFetch:**
  - Open Music Theory pages;
  - the RSL Grade 5 exam-details page;
  - the D'Addario CAGED guide;
  - musictheory.net exercise titles.
- **The desktop app's built-in browser**, where WebFetch could not read the page:
  - justinguitar.com and fender.com return 403 to WebFetch and curl (bot protection), but load normally in a browser;
  - musictheory.net renders with JavaScript, so WebFetch sees only titles. The exercises and lessons were opened in the browser to read their contents.

**Rejected:**

- A guessed JustinGuitar major-pentatonic URL (404).
- Fender Play courses (subscription).
- JustinGuitar's Practical Music Theory lessons beyond Module 2 and the "Make It Sing" bending course, which are paid. They appear only as refs, never as practice links.

**Search budget:** the shared web-search budget ran out near the end of the research. The last checks used direct fetches and browser loads of URLs already in hand.

**Computed facts:** every fret-and-note fact in the objectives was computed with a script rather than taken from memory: triad shapes on all four string sets, the five A minor pentatonic positions and their one-note-per-string overlaps, and the bend and unison targets.

## Tier 3 (Intermediate player, "Band-ready"): research notes

`tier-3.json` has 9 modules, 68 units and 450 cards. `node check-tier.mjs tier-3.json` prints `OK: tier 3, 9 modules, 68 units, 450 cards`.

### Coverage table

Topics expected at this level, mapped to the unit that covers them. "T2" means the topic is already taught in tier 2 (`tier-2.json`), and tier 3 builds on it.

#### RSL Rockschool Electric Guitar, Grades 5–6

| Syllabus topic | Unit |
|---|---|
| G5: major and minor arpeggios (one and two octaves) | T2 triads/triads-in-rhythm-parts (one octave); arpeggios/two-octave-triad-arpeggios |
| G5: major, natural minor, pentatonic and blues scales in two positions; harmonic minor (2018 syllabus) | T2 pentatonic-blues-scales, major-scale-caged, keys-circle-of-fifths |
| G5: triads in three inversions on the top strings | T2 triads/triads-on-strings-1-3 |
| G5: sight reading (8 bars; rock, funk or blues; F or G major, E or G minor) | reading-notation/open-position-notes, key-signatures-on-the-staff, position-playing, intermediate-rhythm-reading |
| G5: improvisation and interpretation; "playing over changes" | arpeggios/outlining-changes; blues-guitar/playing-the-blues-changes; modes/modal-vamps |
| G5–6 ear tests: melodic recall (pentatonic, natural minor) | ear-training/melodic-recall |
| G5–6 ear tests: harmonic recall (I, ii, iii, IV, V, vi, V7) | ear-training/progressions-by-ear |
| G5 musicianship: repeat marks, 1st and 2nd time bars, D.C., D.S., al Coda, al Fine | reading-notation/road-map-symbols |
| G5 musicianship: construction of m7, maj7 and dominant 7 | seventh-chords/seventh-chord-family |
| G5–6 musicianship: hammer-ons, accents, vibrato; expressive and dynamic markings | reading-notation/dynamics-and-guitar-markings |
| G5–6 musicianship: a scale for the solo and how it relates to the harmony | modes/characteristic-notes; blues-guitar/playing-the-blues-changes |
| G5–6 instrument: volume and tone controls; amp settings; changing tone within a song | gear-and-tone/pickup-switching-and-controls, dialing-in-tone |
| G6 instrument: the same pitch on two strings | reading-notation/position-playing |
| G6: Dorian and Mixolydian in two positions (two octaves, 100 bpm) | modes/mode-shapes, dorian-and-mixolydian |
| G6: maj7, m7 and dominant 7 arpeggios in two positions | arpeggios/seventh-chord-arpeggios |
| G6: m7♭5 and diminished chords in two positions | seventh-chords/drop-3-root-6-voicings, drop-2-root-5-voicings |
| G6 stylistic study, funk: staccato phrasing and 16th-note strumming | rhythm-styles/sixteenth-note-strumming, funk-rhythm |
| G6 stylistic study, jazz/Latin/blues: bends and double-stops | blues-guitar/blues-phrasing |
| G6 stylistic study, rock/metal: tapping and legato | Tier 4 (legato-tapping-harmonics); legato is T2 lead-technique |
| G5: natural harmonics | Notation only here (dynamics-and-guitar-markings); technique is tier 4 |

#### Trinity Rock & Pop Guitar, Grades 5–6 (2018 syllabus)

| Syllabus topic | Unit |
|---|---|
| Syncopation as a regular feature (G5), complex in places (G6) | rhythm-styles/pushes-stops-and-hits; reading-notation/intermediate-rhythm-reading |
| Improvising: G5 sus4 chords, 12/8, funk, shuffle and disco styles | seventh-chords/sixth-chords-and-7sus4; blues-guitar/shuffle-rhythm; rhythm-styles/funk-rhythm, sixteenth-note-strumming |
| Improvising: G6 added 6th chords, power chords, slash chords | seventh-chords/sixth-chords-and-7sus4 (slash chords are T2) |
| Improvising: solos of about 8 bars (G5) and 12 bars (G6) | modes/modal-vamps, dorian-and-mixolydian; blues-guitar/blues-phrasing; arpeggios/outlining-changes |
| Playback: up to 5th (G5) and 7th (G6) position, harmonics, keys up to four sharps or flats, pp/ff/sfz | reading-notation/position-playing, key-signatures-on-the-staff, dynamics-and-guitar-markings; ear-training/melodic-recall |
| G5 "more sophistication with sounds, effects and bends"; G6 flanger, phaser, chorus, wah | gear-and-tone/effect-types; blues-guitar/blues-phrasing |
| G5 mandolin-style (tremolo) picking; G6 pinch harmonics | Tier 4 (advanced-picking, legato-tapping-harmonics) |
| Irregular time signatures (G5 occasional, G6 more) | Tier 5 advanced-rhythm (see proposals) |

#### LCM Electric Guitar, Grades 5–6 (UWL technical requirements and spoken questions)

| Topic | Unit |
|---|---|
| G5 barre chords: B♭m6, C6, Fsus4 | seventh-chords/sixth-chords-and-7sus4 |
| G5 arpeggios: Bmaj7, C7; G6: E♭°7 | arpeggios/seventh-chord-arpeggios |
| G6: G Mixolydian; scale choice over Am7–D7 and Gm7–Cm7 | modes/dorian-and-mixolydian, characteristic-notes |
| G5 spoken: adjusting action; compressor; effects for funk; tone from picking-hand position | setup-and-strings/action-and-radius; gear-and-tone/effect-types, dialing-in-tone |
| G6 spoken: heavy-gauge pros and cons; modulation pedals; noise gate; delay types | setup-and-strings/choosing-strings; gear-and-tone/effect-types |
| G7 spoken (ahead of level): overdrive vs distortion; valve vs transistor amps | gear-and-tone/effect-types, amp-types |

#### Berklee core music

| Course topic | Unit |
|---|---|
| HR-112 Harmony 2: major- and minor-key harmony, minor subdominant | seventh-chords/diatonic-seventh-chords (T2 minor-key-harmony, borrowed-chords) |
| HR-112: linear harmonic continuity and guide-tone lines | seventh-chords/shell-voicings, two-five-one |
| HR-112: blues theory and chord progressions | blues-guitar/blues-forms, blues-chord-vocabulary |
| HR-112: secondary and extended dominants | Tier 4 jazz-harmony |
| Ear Training 2 (ET-112 / OEART-120): triads, 7th chords and inversions by ear | ear-training/chord-qualities-by-ear |
| Ear Training 2: diatonic progressions by ear | ear-training/progressions-by-ear |
| Ear Training 2: solfège, minor-key melodies, dictation | ear-training/ear-training-methods, intervals-in-context, melodic-recall |
| Ear Training 2: 6/8, cut time, quarter-note triplets, sixteenth syncopation | reading-notation/intermediate-rhythm-reading |
| Chord-scale theory (taught through Harmony 3; previewed here) | modes/characteristic-notes |

#### Musicians Institute Guitar Program (2026 catalog)

| Course | Unit |
|---|---|
| GUIT-012 Reading (open position, key signatures, accidentals, basic charts) | reading-notation/treble-clef-for-guitar, open-position-notes, key-signatures-on-the-staff |
| GUIT-022 Reading (5th position, symbols and terms, real-world charts) | reading-notation/position-playing, dynamics-and-guitar-markings, road-map-symbols |
| GUIT-120 Reading (2nd and 7th positions, reading harmonies) | reading-notation/position-playing, reading-chords-and-two-part-music |
| GUIT-110 Technique (Dorian, Mixolydian, Lydian; drop voicings; shuffle feel; blues tonalities) | modes; seventh-chords/drop-3-root-6-voicings, drop-2-root-5-voicings, drop-2-inversions; blues-guitar |
| GUIT-210 Technique (16th-note strum technique; Phrygian) | rhythm-styles/sixteenth-note-strumming; modes/lydian-phrygian-aeolian-locrian |
| GUIT-023 / GUIT-130 Performance (reggae; Chuck Berry and Bo Diddley; Motown and R&B; country) | rhythm-styles/reggae-and-ska, rock-rhythm, country-rhythm |
| GUIT-066E Blues Guitar; GUIT-082E Blues Listening; GUIT-064E Slide Guitar | blues-guitar (all units) |
| GUIT-164E Funk; GUIT-168E Rock Rhythm; GUIT-162E Country | rhythm-styles/funk-rhythm, rock-rhythm, country-rhythm |
| GUIT-015 Gear Maintenance & Mastery (setup, maintenance, intonation, tone) | gear-and-tone; setup-and-strings |
| GUIT-175E Guitar EFX (gain, modulation, delay, reverb, building a pedalboard) | gear-and-tone/effect-types, pedal-order-and-power |
| CC-021 / CC-101 Harmony & Theory (diatonic 7ths, modes, voice leading) | seventh-chords; modes |
| CC-022 / CC-102 / CC-202 Ear Training (triad qualities, progressions, 7th chords) | ear-training |

#### Leavitt, *A Modern Method for Guitar* (Berklee Press)

| Topic | Unit |
|---|---|
| Reading in positions, with stretch fingerings | reading-notation/position-playing |
| Movable chord forms and voice leading | seventh-chords (drop-3, drop-2, ii–V–I) |
| Diatonic seventh arpeggios in one position | arpeggios/diatonic-arpeggios-in-position |
| *Reading Studies* and *Melodic Rhythms for Guitar* | reading-notation/position-playing, intermediate-rhythm-reading |

#### Strings, setup and gear data

| Data | Unit |
|---|---|
| D'Addario wraps and cores (nickel-plated steel since 1974, phosphor bronze 1974, 80/20 bronze, hex core, nylon/silver-plated copper) | setup-and-strings/string-construction |
| D'Addario per-string tension charts (EXL120/110/115/140, EJ15/26/16/17/11, EJ45) | setup-and-strings/gauges-and-tension |
| Ernie Ball gauge guide by scale length and tuning | setup-and-strings/choosing-strings |
| Fender relief, action and pickup-height chart; Strat setup procedure (truss rod, tremolo, shims, intonation) | setup-and-strings/truss-rod-and-relief, action-and-radius, intonation, pickup-height-and-tremolo |
| Gibson specs via Jim DeCola (relief, nut, 12th-fret action, pickup heights) | setup-and-strings/truss-rod-and-relief, action-and-radius, nut-and-fret-buzz, pickup-height-and-tremolo |
| Martin SC-13E acoustic action; StewMac relief ranges and setup order | setup-and-strings/action-and-radius, setup-order-and-tools |
| Taylor humidity range and dry/wet symptoms | setup-and-strings/guitar-care-and-humidity |
| Fender speaker wiring; loudness vs wattage; pot values; Boss PSA power | gear-and-tone/speakers-and-power, pickup-switching-and-controls, pedal-order-and-power |

### Values checked for objectives

- **Fender** (Strat setup page and factory-spec chart): relief measured at the 8th fret with a capo at fret 1 and the string held at the last fret. Specs are .012" (0.3 mm) for 7.25", .010" (0.25 mm) for 9.5–12" and .008" (0.2 mm) for 15–17". Action at the 17th fret is 5/64" and 4/64", 4/64" and 4/64", and 4/64" and 3/64" for the same radii. Acoustic action at the 14th fret is 6/64" and 5/64".
- **Fender pickup heights**, measured at the last fret: Texas Special and Noiseless 8/64" and 6/64", vintage 6/64" and 5/64", standard 5/64" and 4/64", humbuckers 4/64" on both sides.
- **Other Fender values:** tremolo gap 1/8" (3.2 mm); a .010" shim raises the action about 1/32"; turning the truss rod clockwise removes relief.
- **Gibson** (Jim DeCola in Guitar World, 2020): relief .010–.012"; nut 1/64" under the high E and 2/64" under the low E; 12th-fret action 3/64" treble and 5/64" bass; pickups 4/64" at the neck and 3/64" at the bridge. Forum copies of an older Gibson email give 3/32" and 1/16" for the pickups. I used DeCola's published figures.
- **Fretboard radius:** Fender's American Vintage II models are 7.25"; American Professional II is 9.5" or a 10–14" compound radius. The Gibson Les Paul Standard '50s is 12" with a 24.75" scale.
- **D'Addario EXL110:** 16.2, 15.4, 16.6, 18.4, 19.0 and 16.9 lb, about 102.5 lb in total. The product pages don't state the scale length, but the PL010 value matches T = UW(2LF)²/386.4 at L = 25.5", so the objectives say "at a 25.5" scale".
- **D'Addario EJ16:** 23.4, 23.3, 30.1, 29.9, 28.9 and 24.9 lb, about 160.5 lb in total.
- **Other D'Addario totals:** EXL120 about 84 lb, EXL115 about 117 lb, EJ17 about 185 lb.
- **Taylor:** 45–55% relative humidity, plus its dry and wet symptom lists.
- **Martin SC-13E:** 12th-fret action at most .090" on the bass side and .065" on the treble side.
- **Speakers and loudness:** two 8 Ω speakers give 16 Ω in series and 4 Ω in parallel. Doubling amp power adds about 3 dB (Fender), and roughly ten times the power sounds twice as loud (Musician's Friend).
- **Pot values:** 250k for single coils and 500k for humbuckers (StewMac, Sweetwater, DiMarzio).
- **Pedal power:** the Boss PSA-S puts out 9 V regulated DC at 0.5 A with a negative center pin.
- **Gear landmark dates:** P-90 1946; PAF humbucker patent filed in 1955, on Gibson guitars from 1957 (lap steels in 1956), granted in 1959. Marshall's JTM45 (1962) used the 5F6-A Bassman circuit. The Maestro FZ-1 came out in 1962 and sold out after "Satisfaction" (1965).
- **Blues and rhythm landmarks** (Wikipedia):
  - Robert Johnson recorded in 1936–37 (29 songs).
  - T-Bone Walker, "Call It Stormy Monday" (1947), with 9th chords slid from a whole step above.
  - B.B. King, *Live at the Regal*, recorded in 1964 and released in 1965.
  - Freddie King, "Hide Away", recorded in 1960; #5 R&B in 1961.
  - Elmore James, "Dust My Broom" (1951).
  - *Blues Breakers with Eric Clapton* (1966).
  - Albert King, *Born Under a Bad Sign* (Stax, 1967).
  - *Texas Flood* (1983).
  - "Johnny B. Goode" (1958; straight guitar over a swinging band).
  - "You Really Got Me" (1964; "the first hit song built around power chords", per Robert Walser).
  - Luther Perkins with the Tennessee Two (from 1954).
  - Ska dates from the late 1950s, and reggae is slower than ska and rocksteady.
- **Modal examples:**
  - "So What" (1959), with D Dorian A sections and an E♭ Dorian bridge.
  - "Oye Como Va": Santana's version is on *Abraxas* (1970), and the tune is Tito Puente's. Lesson sites call it A Dorian; Wikipedia gives no mode, so the objective says "usually analyzed as".
  - "Sweet Home Alabama" (1974; D–C–G, Mixolydian per lesson sources).
  - "Flying in a Blue Dream" (1989; "much-cited" as Lydian, since Wikipedia doesn't state the mode).
- **Chord shapes:** every chord diagram in the objectives (drop-3 and drop-2 grips, shells, drop-2 inversions of Cmaj7, E9 and C9) was spelled note by note against its formula.

### Gaps filled

1. **Seventh chords build on tiers 0–2**, as the tier-2 coordination asked. Open 7ths and E/A-shape 7 and m7 barres are taught in tiers 0–1, and V7 with its tritone in tier 2. Tier 3 therefore opens with the whole seventh-chord family (maj7, m7, m7♭5, °7), then drop-3, drop-2, shells, drop-2 inversions and ii–V–I.
2. **6 and m6 chords** (LCM G5; Trinity G6 "added 6th") had no owner, so they now have their own unit, together with 7sus4.
3. **Arpeggios start at two octaves**, because tier 2 covers one-octave triads. A unit on arpeggio sequences and inversions has replaced the planned "what is an arpeggio" unit.
4. **Key signatures on the staff** (where each sharp and flat sits) added to reading-notation, since tier 2 teaches signatures only by counting.
5. **Ear training builds on tier 2's hearing-intervals unit.** It adds descending and harmonic intervals in context, scale degrees over a drone, chord qualities with inversions, progressions and learning songs for a band, and it does not repeat the ascending reference melodies.
6. **Things graded exams and MI expect at this level but the skeleton didn't name:**
   - reggae and ska as separate techniques;
   - pushes, stops and band hits;
   - two-guitar arranging beyond high triads;
   - turnarounds, intros and endings;
   - slide guitar basics (MI GUIT-064E);
   - reading chords and two-voice music (MI GUIT-120 and 220);
   - pedalboard power (Trinity G6 effects; MI GUIT-175E);
   - humidity care;
   - the nut and fret-buzz diagnosis;
   - Strat tremolo balancing.
7. **Gear landmarks and picking-hand tone** (LCM G5) added to gear-and-tone.

### Budget changes

| Module | Skeleton | Tier 3 | Change | Reason |
|---|---|---|---|---|
| gear-and-tone | 60 | 50 | −10 | Tier 5 spends 90 cards on rigs and recording, including impedance, buffers, gain staging, effects loops, power and noise, modelers and IRs. Tier 3 keeps the band-ready basics. |
| setup-and-strings | 50 | 60 | +10 | The owner's focus area "the strings". Strings, tension data, relief, action and radius, nut and buzz, intonation, pickup height, tremolo and humidity each need a unit to reach what a working player does on the road. |

Every other module keeps its skeleton budget, and the tier total stays at 450.

### Proposals for other tiers (not acted on)

1. **Tier 5 jazz-guitar repeats drop-2, drop-3 and shell voicings.** Its `drop-2-voicings` and `drop-3-and-shell-voicings` units define and play the same maj7, 7, m7 and m7♭5 drop voicings that tier 3 now teaches, as coordinated with tier 2. Proposal: tier 5 treats them as known (prereq `seventh-chords`) and spends those cards on drop-2 and drop-3 voicings with 9ths, 13ths and altered tensions, on inversion cycles through standards and on drop-2-and-4.
2. **Tier 5 funk-soul-gospel repeats sixteenth-note strumming.** Its `sixteenth-note-funk-rhythm` restates constant sixteenth motion, which `rhythm-styles/sixteenth-note-strumming` and `funk-rhythm` already teach. Proposal: start tier 5 at syncopated sixteenth grooves and extended funk voicings. I left the James Brown/Jimmy Nolen landmark to tier 5's `funk-soul-landmarks`, so funk in tier 3 has no landmark card.
3. **Tier 5 sight-reading-charts repeats basic road maps and the pre-reading scan.** Its `road-maps` covers repeats, endings, D.S. and coda, which RSL tests at G5 and tier 3 teaches. Proposal: tier 5 covers multiple endings, vamps, tags, cue notes and complex D.S./coda maps. Tier 3's reading module also leaves the scan-before-reading routine to tier 5's `sight-reading-strategy`.
4. **Tier 5 transcription vs tier 3's learning-songs-by-ear.** Tier 3 stops at learning songs for a band: tuning and capo checks, slow-down tools, chord charts and parts to play live. Finding fingerings by timbre and full notation stay in tier 5.
5. **Tier 5 rig-and-signal-chain.** Tier 3 only defines true and buffered bypass and basic 9 V power, so that tier 5's `impedance-and-buffers` and `power-and-noise` can build on them.
6. **Timing gaps against the exams.** These sit later in the skeleton than the exam grade that tests them:
   - natural harmonics (RSL G5);
   - tremolo picking (Trinity G5);
   - pinch harmonics (Trinity G6);
   - tapping (RSL G6 rock/metal);
   - irregular time signatures (Trinity G5–6).

   Proposal: tier 4 notes them as exam-relevant, or tier 2 lead-technique adds natural harmonics (about 3 cards).
7. **Slide guitar and open tunings.** Tier 3 teaches slide in standard tuning. Tier 4's `tunings-and-string-physics` should include open G, D and E for slide, and Elmore James-style slide in open D or E.

### Verification of practice links

I opened all 43 unique practice URLs this session and each one loads and matches its drill.

- **WebFetch:** Guitar World, Open Music Theory v1, Musician's Friend, Wikipedia, StewMac and Taylor pages loaded directly.
- **Browser pane:** these sites refuse automated fetchers (HTTP 403, 406 or 429) but load normally in a browser, where I checked status 200 and the page title.
  - JustinGuitar, musictheory.net and jazzguitar.be;
  - Open Music Theory v2 (viva.pressbooks.pub);
  - Fender Support, Ernie Ball and D'Addario.

  A link checker that uses plain HTTP fetches will flag these hosts as false failures.
- **Moved page:** D'Addario's site moved; the old `/products/guitar/...` URLs return 404. The EXL110 link in the JSON is the current one.
- **Searches cut short:** the session's web-search budget ran out near the end of the research. The last checks therefore used direct page loads of known URLs, with no searches.

### Sources

**Exam syllabi**
- RSL Rockschool Electric Guitar Grade 5: https://www.rslawards.com/tabbed-content/electric-guitar-grade-five/ and https://www.rslawards.com/products/electric-guitar-grade-5-2024/
- RSL Rockschool Electric Guitar Grade 6: https://www.rslawards.com/tabbed-content/electric-guitar-grade-six/
- Trinity Rock & Pop Guitar syllabus, from 2018 (song parameters, playback and improvising tables): https://trinitycollege.com/resource?id=7899
- LCM (University of West London) electric guitar technical requirements and spoken test questions: https://lcme.uwl.ac.uk/media/bcledr1w/technical-requirements-and-spoken-test-questions-electric-guitar.pdf

**College courses and method books**
- Berklee HR-112 Harmony 2: https://college.berklee.edu/node/2270786
- Berklee Online Ear Training 2 (OEART-120): https://online.berklee.edu/courses/ear-training-2
- Musicians Institute course catalog (GUIT, CC courses): https://www.mi.edu/wp-content/catalog/MI-Catalog.pdf
- Leavitt, *A Modern Method for Guitar* (Berklee Press/Hal Leonard): https://www.halleonard.com/product/50449468/a-modern-method-for-guitar-volumes-1-2-3-complete

**Open Music Theory**
- v2: https://viva.pressbooks.pub/openmusictheory/ (chapters: seventh-chords, inversion, chord-symbols, jazz-voicings, ii-v-i, chord-scale-theory, modal-schemas, intro-to-diatonic-modes-and-the-chromatic-scale, compound-meters-and-time-signatures, other-rhythmic-essentials, swing-rhythms)
- v1: https://openmusictheory.github.io/triads.html, https://openmusictheory.github.io/popRockHarmony-blues.html, https://openmusictheory.github.io/syncopation.html

**Strings**
- D'Addario EXL110 product page and tension chart: https://www.daddario.com/products/exl110-xl-nickel-wound-electric-guitar-strings-regular-light-10-46
- D'Addario EJ16: https://www.daddario.com/products/ej16-phosphor-bronze-acoustic-guitar-strings-light-12-53. The EXL120, EXL115, EXL140, EPN110, EJ15, EJ26, EJ17, EJ11 and EJ45 pages are on the same site.
- Ernie Ball, "What String Gauges Should You Be Playing?": https://www.ernieball.com/blog/strings/what-string-gauges-should-you-be-playing

**Setup**
- Fender, "What are factory setup specs?": https://support.fender.com/hc/en-gb/articles/42507226762651-What-are-factory-setup-specs
- Fender, Stratocaster setup: https://support.fender.com/hc/en-gb/articles/42584764005019-How-do-I-set-up-my-Stratocaster-guitar-properly
- Fender, Speaker Wiring and Impedance: https://support.fender.com/hc/en-gb/articles/42508019902875-Speaker-Wiring-and-Impedance-Explained
- Fender, "What tubes are in my amp?": https://support.fender.com/hc/en-gb/articles/42507659450779-What-tubes-are-in-my-amp
- Guitar World, "How to set up a Les Paul: 7 essential tips" (Jim DeCola, Gibson): https://www.guitarworld.com/lessons/how-to-set-up-a-les-paul-7-essential-tips
- StewMac, neck relief: https://stewmac.com/video-and-ideas/online-resources/neck-building-and-repair-and-setup/neck-relief-gauge-instructions
- StewMac, setup guide part 5: https://www.stewmac.com/video-and-ideas/online-resources/learn-about-building-instruments-and-kits/electric-guitar-and-bass-assembly-guide-part-5-setup/
- StewMac, control pots: https://www.stewmac.com/video-and-ideas/online-resources/learn-about-guitar-pickups-and-electronics-and-wiring/which-control-pot-to-choose
- Martin SC-13E set-up sheet: https://www.martinguitar.com/on/demandware.static/-/Library-Sites-MartinSharedLibrary/default/pdf/sc13e-setup-adjustment.pdf
- Taylor, dry guitar: https://www.taylorguitars.com/support/maintenance/symptoms-dry-guitar
- Taylor, wet guitar: https://www.taylorguitars.com/support/maintenance/symptoms-wet-guitar
- Seymour Duncan, pickup height: https://www.seymourduncan.com/blog/latest-updates/adjusting-pickup-height
- Gibson Les Paul Standard '50s specs (12" radius, 24.75" scale): https://www.gibson.com/products/gibson-les-paul-standard-50s-plain-top-ebony
- Fender American Vintage II 1973 Stratocaster (7.25" radius): https://www.fender.com/en-US/electric-guitars/stratocaster/american-vintage-ii-1973-stratocaster/0110272829.html
- Erlewine, *How to Make Your Electric Guitar Play Great!* and *Guitar Player Repair Guide* (Backbeat Books). Cited at book level.

**Amps, pickups and effects**
- Musician's Friend, wattage and loudness: https://musiciansfriend.com/thehub/understanding-wattage-speaker-efficiency-amplifier-loudness
- Roland, BOSS PSA-S specifications: https://support.roland.com/hc/en-us/articles/201953449-BOSS-PSA-S-Adaptor-Specifications
- Wikipedia, Effects unit: https://en.wikipedia.org/wiki/Effects_unit
- Wikipedia, Gibson PAF: https://en.wikipedia.org/wiki/Gibson_PAF
- Wikipedia, Gibson P-90: https://en.wikipedia.org/wiki/Gibson_P-90
- Wikipedia, Maestro FZ-1: https://en.wikipedia.org/wiki/Maestro_FZ-1_Fuzz-Tone
- Guitar World, JTM45 history: https://guitarworld.com/features/marshall-jtm45-legendary-amplifier

**Landmark recordings** (Wikipedia)
- https://en.wikipedia.org/wiki/Robert_Johnson
- https://en.wikipedia.org/wiki/Call_It_Stormy_Monday
- https://en.wikipedia.org/wiki/Live_at_the_Regal
- https://en.wikipedia.org/wiki/Hide_Away_(instrumental)
- https://en.wikipedia.org/wiki/Dust_My_Broom
- https://en.wikipedia.org/wiki/Born_Under_a_Bad_Sign
- https://en.wikipedia.org/wiki/Blues_Breakers_with_Eric_Clapton
- https://en.wikipedia.org/wiki/Texas_Flood
- https://en.wikipedia.org/wiki/Johnny_B._Goode
- https://en.wikipedia.org/wiki/You_Really_Got_Me
- https://en.wikipedia.org/wiki/Papa%27s_Got_a_Brand_New_Bag
- https://en.wikipedia.org/wiki/Jimmy_Nolen
- https://en.wikipedia.org/wiki/Luther_Perkins
- https://en.wikipedia.org/wiki/Reggae
- https://en.wikipedia.org/wiki/Ska
- https://en.wikipedia.org/wiki/So_What_(Miles_Davis_composition)
- https://en.wikipedia.org/wiki/Oye_Como_Va
- https://en.wikipedia.org/wiki/Sweet_Home_Alabama
- https://en.wikipedia.org/wiki/Flying_in_a_Blue_Dream

**Practice pages**
- jazzguitar.be: https://www.jazzguitar.be/blog/drop-2-chords/, https://www.jazzguitar.be/blog/drop-3-chords-and-inversions/, https://www.jazzguitar.be/blog/shell-jazz-guitar-chords-beginners/
- JustinGuitar lessons and modules: the URLs are listed under each module's `practice` in the JSON.
- musictheory.net exercises: chord, ear-scale, ear-interval, ear-chord, note, fretboard and keysig.

**Books cited at book level only** (no chapter numbers given):
- Greene, *Chord Chemistry*;
- Levine, *The Jazz Theory Book*;
- Goodrick, *The Advancing Guitarist*;
- Mulholland & Hojnacki, *The Berklee Book of Jazz Harmony*;
- Buckingham & Paschal, *Rhythm Guitar: The Complete Guide*;
- Oakes, *Music Reading for Guitar*;
- Leavitt, *Reading Studies for Guitar* and *Melodic Rhythms for Guitar*;
- Koch, *Hal Leonard Guitar Method: Blues Guitar*;
- *Ear Training for the Contemporary Musician* (Musicians Institute Press);
- Hunter, *The Guitar Amp Handbook*, *Guitar Effects Pedals* and *The Guitar Pickups Handbook*.

## Tier 4 notes: Advanced technique and harmony

`node check-tier.mjs tier-4.json` → `OK: tier 4, 10 modules, 71 units, 450 cards`

The tier has 10 modules, 71 units and 450 cards.

The teaching order interleaves the modules in blocks of about six units. Each block mixes a picking or legato technique unit with a theory unit, a tunings or physics unit, and a style or classical unit. Theory comes right before the technique or style unit that uses it. For example:
- the harmonic series comes before the harmonics units;
- string tension comes before drop tunings;
- Phrygian dominant comes before metal riff harmony;
- the diminished scales come before diminished passing chords.

### Coordination with tiers 0–3 (applied)

The coordinator's notes are applied as follows, and the finished tier-0 to tier-3 files were read to avoid repeats.

- **Tier 1 natural harmonics.** Tier 1 teaches the 12th-, 7th- and 5th-fret harmonics in `fretboard-notes/natural-harmonics`. The tier 4 unit `harmonics-at-higher-nodes` builds on it: frets 4, 9 and 16, about 3.2 and about 2.7, the mirror points, and harmonic melodies and chords. Its whole-module prereq is `fretboard-notes`, which matches where tier 1 put the unit.
- **Tier 2 minor scales and V7.** Tier 2 teaches natural, harmonic and melodic minor as scales, plus how V7 is spelled and how its tritone resolves.
  - `melodic-minor-scale` now covers the jazz melodic minor used in both directions, and how to harmonize it.
  - `harmonic-minor-modes` starts from harmonizing the scale rather than spelling it.
  - `tritone-substitution` builds on the V7 tritone.
- **Tier 3 harmony and voicings.** Tier 3 teaches drop-2 and drop-3 voicings, shell voicings, 3–7 voice leading, 6, m6 and 7sus4 chords, the modes, and outlining changes.
  - `ninth-chords` and `thirteenth-chords` derive their voicings from drop voicings.
  - `major-ii-v-i` adds extensions and key centers on top of 3–7 voice leading: the 9th of ii holds as the 13th of V.
  - `chord-tone-targeting` moves from blues to jazz standards, with arpeggio fragments and extension targets.
  - `diminished-passing-chords` uses tier 3's minor-third symmetry to find the four rootless 7♭9 chords a dim7 can stand for.
- **Slide in open tunings.** Tier 3 introduces slide in standard tuning. `tunings-and-string-physics/open-tunings`, now titled "Open tunings and slide", adds slide in open G, D and E, the I–IV–V positions, open-tuning chord shapes and the tension effects. Its prereq is `blues-guitar`, and it gains one card.
- **String physics builds on tier 3's setup module** (gauges, tension, intonation procedure, tremolo balance).
  - `string-vibration-and-tension` now centers on calculation: Mersenne's laws, 4× mass per octave, D'Addario's formula, 2^(−1/3) for a whole step down, and +6% from 24.75 to 25.5 in.
  - `intonation-compensation`, now "The physics of intonation compensation", drops the adjustment procedure. It explains stretch and stiffness, plain versus wound setback, why straight saddles and three-saddle bridges are compromises, nut compensation, multiscale frets, and why 12th-fret intonation still leaves other frets off.
  - To make room, `fret-spacing` went from 7 to 6 cards. The module total stays 45.
- **Gentle starts.** Tremolo picking (Trinity Grade 5), tapping (RSL Grade 6) and pinch harmonics (Trinity Grade 6) each now open at an easy level.
  - `tremolo-picking` moved up to the third unit of `advanced-picking`, at difficulty [5, 6]. It starts with measured 16ths on one note.
  - `two-hand-tapping` starts with slow single taps.
  - `artificial-harmonics` became `pinch-and-artificial-harmonics` [5, 7]. It opens with simple pinch harmonics before artificial, harp and tapped harmonics, and now comes before `multi-finger-tapping`.
  - `hybrid-picking` now precedes `sweep-picking`, so country chicken pickin' can follow it earlier in the tier.
- **Repeated key terms removed.** Every tier-4 key term that tiers 0–3 already introduce was dropped from tier 4's key-term lists, for example:
  - picking: inside and outside picking, chunking, hand synchronization, trill, downpicking, chug, cross picking;
  - harmony and jazz: shell voicing, avoid note, ii–V–I, guide tones, add9, 7sus4, dominant 9, turnaround, AABA form, bridge, minor blues, target note, playing the changes, Phrygian dominant;
  - strings and setup: string tension, wound string, cent, floating tremolo;
  - other: double stop, oblique bend, bass run, footstool, planting, guide finger, barre marking.

  A script check now finds no tier-4 key term that repeats an earlier tier's.

### Budget changes (tier total unchanged at 450)

| Module | Skeleton | Now | Change | Reason |
|---|---|---|---|---|
| advanced-picking | 50 | 50 | 0 | |
| legato-tapping-harmonics | 40 | 40 | 0 | |
| minor-scale-modes | 45 | 50 | **+5** | Adds the whole-tone and diminished (half-whole and whole-half) scales. RSL Grade 8 requires whole-tone, diminished and altered scales, and Levine treats them alongside melodic minor ("Chord/Scale Theory"). No other skeleton module covered symmetric scales. Retitled "Melodic minor, harmonic minor and symmetric scales". |
| extended-altered-chords | 55 | 50 | **−5** | Scale choice for 7♭9, 7♯5 and 7alt now lives with the scales, so `chord-scale-matching` is a short 5-card synthesis unit. |
| jazz-harmony | 55 | 55 | 0 | |
| improvisation | 60 | 55 | **−5** | Bebop vocabulary and transcription continue in tier 5 (`jazz-guitar`, `transcription`). The cut came from the stock-lick material. |
| rock-metal | 40 | 35 | **−5** | Tremolo picking, sweeps, tapping, pinch harmonics, the whammy bar and drop-tuning physics are taught in this tier's technique and physics modules. The style module only applies them. |
| country-acoustic | 40 | 35 | **−5** | Hybrid picking, DBX motion (for crosspicking) and open/DADGAD tunings are taught in the picking and tunings modules. Tier 3 already teaches boom-chick and oblique bends. |
| tunings-and-string-physics | 35 | 45 | **+10** | The owner's first focus is "the strings". The module has seven distinct topics: open tunings with slide; DADGAD, Nashville and other tunings; Mersenne's laws and tension; the harmonic series; 12-TET fret spacing; temperament and cents; and the physics of compensation. At 35 cards each would get about 5. |
| classical-guitar | 30 | 35 | **+5** | ABRSM Grades 6–8 technical work needs room: tirando and apoyando scales, interval scales in 3rds, 6ths, octaves and 10ths, broken chords with and without over-ringing, and dom7 and dim7 over three octaves. So do tremolo, planting and classical notation conventions (half-barré marks, scordatura, three-voice textures). |

### Gaps filled (not explicit in the skeleton)

1. **Pick-motion mechanics (Troy Grady).** Escape motion (USX, DSX, DBX), pickslant matching, stringhopping, primary motion, string-change parity and two-way pickslanting. These come first because tremolo, economy, sweep, string skipping, downpicking and crosspicking all depend on them.
2. **Symmetric scales.** Whole-tone and diminished scales (see the budget table).
3. **RSL Grade 7 skills:** hybrid picking and articulated chromatic runs. **Trinity Grade 8:** long trills.
4. **Upper-structure triads, hybrid chords and polychords, quartal voicings and the So What chord.** Berklee Harmony 4 lists compound chords and hybrid voicings; Levine has a "Slash Chords" chapter.
5. **Related ii chords, extended/contiguous dominants, deceptive resolutions and the backdoor progression** (Berklee Harmony 3–4).
6. **Physics detail.** Inharmonicity, the rule of 18 vs 17.817, multiscale guitars, tension scaling with length², the plain-versus-wound setback pattern, nut compensation, and why tuning by harmonics can't be exact.
7. **Classical-specific skills.** Sequential and block planting, tone color (sul ponticello, sul tasto, tambora, pizzicato), ligados and hinge barrés, and scordatura for vihuela and lute music. ABRSM marks some pieces "F♯ tuning optional".

### Coverage table

| Syllabus / source topic expected at this level | Unit(s) |
|---|---|
| **Trinity Rock & Pop Gr 5 and 7:** tremolo picking (started gently) | advanced-picking/tremolo-picking |
| **RSL Rockschool Electric Guitar Gr 6:** two-handed tapping (started gently) | legato-tapping-harmonics/two-hand-tapping |
| RSL Gr 6: natural and pinched harmonics | legato-tapping-harmonics/harmonics-at-higher-nodes, pinch-and-artificial-harmonics |
| **Trinity Gr 6:** pinch harmonics | legato-tapping-harmonics/pinch-and-artificial-harmonics |
| **RSL Gr 7:** articulated chromatic runs | advanced-picking/alternate-picking-string-changes |
| RSL Gr 7: natural harmonic melodies | legato-tapping-harmonics/harmonics-at-higher-nodes |
| RSL Gr 7: hybrid picking | advanced-picking/hybrid-picking; country-acoustic/chicken-pickin |
| RSL Gr 7: jazz melodic minor | minor-scale-modes/melodic-minor-scale, melodic-minor-modes |
| RSL Gr 7: maj9, m9 and dom9 chords and arpeggios | extended-altered-chords/ninth-chords |
| **RSL Gr 8:** whole-tone, diminished and altered scales | minor-scale-modes/whole-tone-scale, diminished-scales, altered-scale |
| RSL Gr 8: 7♯5, 7♭5, 7♯9 and 7♭9 chords and arpeggios | extended-altered-chords/altered-dominant-chords |
| RSL Gr 8: diminished arpeggios | minor-scale-modes/diminished-scales; jazz-harmony/diminished-passing-chords |
| RSL Gr 8: 16th-note triplets | advanced-picking/tremolo-picking, building-speed (time-signature changes are left to tier 5 advanced-rhythm) |
| RSL Gr 8 repertoire: Albert Lee, 'Country Boy' | country-acoustic/chicken-pickin |
| **Trinity Gr 7:** galloping rhythm | rock-metal/gallops-and-riff-rhythms |
| Trinity Gr 7: string skipping, position shifts, rhythmic trills | advanced-picking/string-skipping; classical-guitar/ligados-barres-and-shifts; legato-tapping-harmonics/advanced-legato |
| Trinity Gr 7: control of sounds, extreme dynamics | improvisation/phrasing-and-rhythm; rock-metal/drop-and-extended-range-tunings (gain and tightness) |
| **Trinity Gr 8:** legato, tapping, trills | legato-tapping-harmonics/advanced-legato, two-hand-tapping, multi-finger-tapping |
| Trinity Gr 8: extended soloing; session skills (improvising) | improvisation (all units) |
| **ABRSM Classical Guitar Gr 6–8:** fingers-only scales, tirando or apoyando (both from Gr 5) | classical-guitar/rest-and-free-strokes |
| ABRSM Gr 6–8: interval scales in 3rds, 6ths, octaves and 10ths; chromatic in octaves (Gr 8) | classical-guitar/classical-notation-and-technical-work |
| ABRSM Gr 6–8: broken chords with over-ringing; arpeggios without | classical-guitar/planting-and-arpeggios |
| ABRSM Gr 6–8: dominant 7ths (resolving) and dim 7ths over 3 octaves | classical-guitar/classical-notation-and-technical-work; minor-scale-modes/diminished-scales |
| ABRSM sight-reading Gr 7: 12th-fret harmonics. Gr 8: full barrés | tier 1 natural harmonics; legato-tapping-harmonics/harmonics-at-higher-nodes; classical-guitar/ligados-barres-and-shifts |
| ABRSM repertoire, Renaissance to 20th century (Narváez, Dowland, Bach, Weiss, Sor, Giuliani, Tárrega, Barrios, Villa-Lobos, Ponce, Brouwer) | classical-guitar/classical-notation-and-technical-work |
| **LCM Classical Gr 6–8:** harmonized scales (3rds, inverted 6ths, octaves, 10ths); triads in inversions with p i m; harp-harmonic study | classical-guitar/classical-notation-and-technical-work, planting-and-arpeggios; legato-tapping-harmonics/pinch-and-artificial-harmonics |
| **Berklee Harmony 3:** secondary dominants and related II-7 chords; extended dominants | jazz-harmony/secondary-dominants, related-ii-and-extended-dominants |
| Berklee Harmony 3: voice leading, guide tone lines | jazz-harmony/major-ii-v-i; improvisation/guide-tone-lines |
| Berklee Harmony 3: blues; minor key harmony | jazz-harmony/jazz-blues-and-song-forms; jazz-harmony/minor-ii-v-i; minor-scale-modes/harmonic-minor-modes |
| Berklee Harmony 3: modal interchange and subdominant minor | jazz-harmony/modal-interchange-and-backdoor |
| Berklee Harmony 3: substitute dominants and related II-7s | jazz-harmony/tritone-substitution |
| Berklee Harmony 3: diminished chord patterns | jazz-harmony/diminished-passing-chords |
| Berklee Harmony 3: chord scale theory | extended-altered-chords/chord-scale-matching; all minor-scale-modes units |
| Berklee Harmony 3: modulation | improvisation/modal-and-key-center-soloing (key centers only; compositional modulation is tier 6) |
| **Berklee Harmony 4:** deceptive resolutions; contiguous dominants | jazz-harmony/related-ii-and-extended-dominants |
| Berklee Harmony 4: dominant 7ths without dominant function | minor-scale-modes/lydian-dominant-and-mixolydian-b6; jazz-harmony/modal-interchange-and-backdoor |
| Berklee Harmony 4: modal harmony | improvisation/modal-and-key-center-soloing |
| Berklee Harmony 4: pedal point and ostinato | rock-metal/metal-riff-harmony (riff-level only; compositional use is tier 6) |
| Berklee Harmony 4: compound chords and hybrid voicings | extended-altered-chords/sus-and-slash-chords, upper-structure-triads |
| Berklee Harmony 4: constant structures | not covered (proposal 3) |
| **Berklee Online guitar:** melodic minor, harmonic minor and whole-tone work; Jazz Guitar 201 melodic-minor modes, Lydian ♭7, Locrian ♮2, altered | minor-scale-modes (all units) |
| **Musicians Institute (GIT):** Guitar Technique (finger independence, coordination, speed) | advanced-picking, legato-tapping-harmonics |
| MI: Melodic Soloing | improvisation |
| MI: Metal Guitar elective | rock-metal |
| MI: harmony/theory; styles incl. country | extended-altered-chords, jazz-harmony, minor-scale-modes; country-acoustic |
| **Levine, The Jazz Theory Book:** "Chord/Scale Theory" (melodic minor, diminished and whole-tone harmony) | minor-scale-modes; extended-altered-chords |
| Levine: "Slash Chords" | extended-altered-chords/sus-and-slash-chords, upper-structure-triads |
| Levine: "From Scales to Music" | improvisation/chord-tone-targeting, ii-v-i-vocabulary |
| Levine: "The Bebop Scales" | improvisation/bebop-scales |
| Levine: "Playing Outside"; "Pentatonic Scales" | improvisation/superimposition-and-outside |
| Levine: "The Blues"; "Rhythm Changes" | jazz-harmony/jazz-blues-and-song-forms, turnarounds-and-rhythm-changes |
| Levine: "Basic Reharmonization" | jazz-harmony/tritone-substitution, related-ii-and-extended-dominants, diminished-passing-chords |
| Levine: advanced reharmonization; Coltrane changes | tier 5 (proposal 3) |
| **Goodrick, The Advancing Guitarist:** modes, scales and chords across the fingerboard; contemporary (quartal) harmony | minor-scale-modes; extended-altered-chords/eleventh-chords-and-quartal-voicings; improvisation |
| **Troy Grady:** escape motion, USX/DSX/DBX, pickslant, stringhopping, primary motion | advanced-picking/pick-motion-mechanics |
| Grady: string changes by escape (building on tier 1 inside/outside picking), two-way pickslanting | advanced-picking/alternate-picking-string-changes |
| Grady: speed bursts and chunks | advanced-picking/building-speed |
| Grady: DBX in bluegrass crosspicking | country-acoustic/flatpicking-and-crosspicking |
| **Physics:** Mersenne's laws, f = (1/2L)√(T/μ), tension calculations | tunings-and-string-physics/string-vibration-and-tension |
| Physics: harmonic series, nodes, touch harmonics, inharmonicity | tunings-and-string-physics/harmonic-series; legato-tapping-harmonics/harmonics-at-higher-nodes |
| Physics: 12-TET fret rule, fret n at scale·(1 − 2^(−n/12)), 17.817, rule of 18 | tunings-and-string-physics/fret-spacing |
| Physics: equal temperament vs just intonation, cents, harmonic-tuning error | tunings-and-string-physics/temperament-and-cents |
| Physics: intonation compensation | tunings-and-string-physics/intonation-compensation (procedure stays in tier 3 setup-and-strings) |
| **Tunings:** open G/D/E/A/C with slide | tunings-and-string-physics/open-tunings |
| Tunings: DADGAD, double drop D, Nashville, all-fourths, New Standard | tunings-and-string-physics/modal-and-other-tunings |
| Tunings: drop C and B, 7- and 8-string, baritone | rock-metal/drop-and-extended-range-tunings |

### Proposals for other tiers

1. **Advanced ear training is a gap.** RSL Grades 7–8 test melodic and harmonic recall, and Berklee Ear Training 3–4 cover extended and altered chord qualities and the melodic-minor modes by ear. Tier 3 `ear-training` (40 cards) covers chord qualities and progressions at a basic level. Tier 4 is all flashcard theory and has no aural unit. Proposal: give tier 5 `transcription` one or two units, about 10 cards, on hearing extended and altered chords, melodic-minor modes and tritone/backdoor substitutions.
2. **Classical ornaments and rasgueado.** ABRSM Grade 8 sight-reading includes simple ornaments, and LCM Grade 7 offers a rasgueado study. Neither fits tier 4's 35 classical cards. Proposal: tier 5 `sight-reading-charts` should cover ornament signs (trill, mordent, appoggiatura, grace note), and tier 5 `latin-world` should cover rasgueado and golpe with flamenco.
3. **Coltrane changes, constant structures and modulation** (Levine; Berklee Harmony 3–4) belong in tier 5 `reharmonization-arranging` and tier 6 `composition-songwriting`. Tier 4 stops at tritone, diminished and backdoor substitutions.
4. **Odd meters and time-signature changes** (RSL Grade 8) belong to tier 5 `advanced-rhythm`.
5. **Tier 5 `jazz-guitar`** can treat upper structures, extended and altered voicings, bebop scales and enclosures (all tier 4) as known, and spend its cards on comping, chord-melody and repertoire.

### Sources

#### Exam syllabi and colleges

**RSL Rockschool Electric Guitar**
- Grade 6: https://www.rslawards.com/products/electric-guitar-grade-6/
- Grade 7: https://www.rslawards.com/products/electric-guitar-grade-7/ and https://www.rslawards.com/products/electric-guitar-grade-7-2024/
- Grade 8: https://www.rslawards.com/products/electric-guitar-grade-8/ and https://www.rslawards.com/products/electric-guitar-grade-8-2024/

**Trinity College London Rock & Pop Guitar**
- Grades 7–8: https://sogtrinityrock.trinitycollege.co.uk/instruments/guitar/grade7 and /grade8. These pages returned HTTP 522 during research, so their technique lists come from search-result extracts of those official pages.
- The Grade 5 and 6 items (tremolo picking, pinch harmonics) come from the coordinator.
- Rock & Pop grades page (Song 3 technical focus, session skills): https://www.trinitycollege.com/resource?id=9167

**ABRSM and LCM**
- ABRSM Guitar syllabus from 2019, official booklet, pp. 10–11 and 26–31: https://www.newschool.ie/wp-content/uploads/2019/09/complete_guitar_syllabus.pdf
- LCM (University of West London) Classical Guitar technical requirements and discussion questions (revised 2023): https://lcme.uwl.ac.uk/media/2hadb20m/technical-requirements-and-discussion-questions-classical-guitar.pdf

**Berklee**
- Harmony 3 (HR-213): https://college.berklee.edu/node/2473286
- Harmony 4 (HR-214): https://college.berklee.edu/node/2473291
- Online course outlines (from search results):
  - Jazz Guitar 201: https://online.berklee.edu/courses/jazz-guitar-201-advanced-jazz-guitar-improvisation
  - Private Guitar Lesson levels: https://online.berklee.edu/courses/private-guitar-lesson-level-6
- Take Note articles:
  - https://online.berklee.edu/takenote/jazz-improvisation-10-scales/
  - https://online.berklee.edu/takenote/voice-leading-for-guitar/
  - https://online.berklee.edu/takenote/simplifying-jazz-harmonic-theory-an-interview-with-suzanna-sifter/

**Musicians Institute**
- https://www.mi.edu/guitar/
- https://www.mi.edu/in-the-know/inside-guitar-program-musicians-institute/

#### Books and method sources

- Mark Levine, *The Jazz Theory Book* (Sher Music, 1995). Chapter titles were checked against the catalog record at https://archive.org/details/jazztheorybook0000levi. Refs cite chapter titles, not numbers.
- Mick Goodrick, *The Advancing Guitarist* (Hal Leonard): https://www.halleonard.com/product/603009
- Other books are cited by title only (no chapter or page numbers):
  - Ted Greene, *Chord Chemistry*
  - William Leavitt, *A Modern Method for Guitar*, Vol. 3
  - Hal Crook, *How to Improvise*
  - Frank Gambale, *Speed Picking*
  - Troy Stetina, *Speed Mechanics for Lead Guitar* and *Metal Rhythm Guitar*
  - Guthrie Govan, *Creative Guitar 1*
  - Happy Traum, *Bluegrass Guitar*
  - Mark Hanson, *Alternate Tunings Guide for Guitar*
  - Fletcher & Rossing, *The Physics of Musical Instruments*
  - Dan Erlewine, *Guitar Player Repair Guide*
  - Aaron Shearer, *Learning the Classic Guitar*
  - Scott Tennant, *Pumping Nylon*
  - Abel Carlevaro, *School of Guitar*
  - Kostka & Payne, *Tonal Harmony*
- Troy Grady:
  - https://troygrady.com/primer/
  - https://troygrady.com/2019/06/20/mastering-wrist-motion/ (dart thrower's motion is DSX; USX pairs with downward pickslant, DSX with upward)
  - https://troygrady.com/reference/escape-motion-reference/dbx-motion/
  - https://troygrady.com/2018/07/16/what-is-two-way-pickslanting-and-how-does-it-work/

#### Physics, temperament and lutherie

- Joe Wolfe, UNSW, "Strings, standing waves and harmonics" (an octave lower at the same length and tension needs 4× the mass per length; fretting raises tension; stiffness): https://newt.phys.unsw.edu.au/jw/strings.html
- HyperPhysics, vibrating string: https://hyperphysics.gsu.edu/hbase/Waves/string.html
- Mersenne's laws (Harmonie universelle, 1636): https://en.wikipedia.org/wiki/Mersenne%27s_laws
- D'Addario, "All About String Tension" (T = UW·(2LF)²/386.4): https://www.daddario.com/the-lesson-room/guitar/acoustic-guitar/care/all-about-string-tension
- StewMac:
  - Fret Position Calculator: https://www.stewmac.com/FretCalculator
  - "How to Intonate a Guitar": https://www.stewmac.com/video-and-ideas/tool-demo-videos/how-to-intonate-a-guitar
  - Fret scale ruler instructions (17.817154): https://www.stewmac.com/video-and-ideas/online-resources/learn-about-guitar-and-instrument-fretting-and-fretwork/fret-scale-rule-instructions/
- R. M. Mottola, "Was the Rule of 18 Good Enough?": https://liutaiomottola.com/PrevPubs/RuleOf18/RuleOf18.htm
- 12-TET history and cents deviations (Zhu Zaiyu 1584; Stevin): https://en.wikipedia.org/wiki/12_equal_temperament

#### Fact checks (dates and players)

- Torres: https://en.wikipedia.org/wiki/Antonio_de_Torres_Jurado
- Nylon strings, 650 mm scale, 48–54 mm nut: https://en.wikipedia.org/wiki/Classical_guitar
- *Recuerdos de la Alhambra*: https://en.wikipedia.org/wiki/Recuerdos_de_la_Alhambra (sources give 1896 or 1899, so objectives say "1890s")
- Giuliani Op. 1 (1812): https://imslp.org/wiki/Studio_per_la_chitarra,_Op.1_(Giuliani,_Mauro)
- Maybelle Carter: https://en.wikipedia.org/wiki/Maybelle_Carter
- Ibanez Universe: https://en.wikipedia.org/wiki/Ibanez_Universe
- "Misirlou": https://en.wikipedia.org/wiki/Misirlou
- "Cinnamon Girl": https://en.wikipedia.org/wiki/Cinnamon_Girl
- Stanley Jordan: https://en.wikipedia.org/wiki/Stanley_Jordan
- Lester Flatt: https://en.wikipedia.org/wiki/Lester_Flatt
- Floyd Rose (patent 1979): https://en.wikipedia.org/wiki/Floyd_Rose
- B-Bender (1967 or 1968, so "late 1960s"):
  - https://en.wikipedia.org/wiki/B-Bender
  - https://vintageguitar.com/1970/parsons-white-string-bender
- New Standard Tuning (1983): https://en.wikipedia.org/wiki/New_standard_tuning
- Nashville tuning: https://en.wikipedia.org/wiki/Nashville_tuning
- DADGAD and Davey Graham:
  - https://en.wikipedia.org/wiki/DADGAD
  - https://en.wikipedia.org/wiki/Davey_Graham

#### Practice links

All 42 practice URLs in `tier-4.json` were opened with WebFetch on 2026-12-04, and each loaded and matched its drill.
- **Guitar World:** these lessons show membership prompts, but the lesson text is free to read.
- **Removed after checking:**
  - The thisisclassicalguitar.com "Tremolo Exercises" lesson, which has no exercises on the page.
  - A Guitar World acoustic-bluegrass lesson, which turned out to cover drop-D fingerstyle rather than bluegrass rhythm.
  - JustinGuitar, Fender and the Pressbooks edition of Open Music Theory, which return HTTP 403 to automated fetching and so could not be verified.

### Verification caveats for card writers

- WebSearch's shared budget ran out partway through. Later facts were checked by opening specific pages directly (Wikipedia, IMSLP, official PDFs).
- The ".010 plain steel at E4 on a 25.5-inch scale ≈ 16 lb" figure is my own calculation from D'Addario's formula, using the PL010 unit weight I recalled (0.00002215 lb/in). It gives 16.2 lb, consistent with tier 3's "15–19 lb a string". Confirm the unit weight against D'Addario's tension chart before writing the card.
- The bluegrass "G run" is attributed to Lester Flatt by long-standing bluegrass usage. His Wikipedia page does not mention it.
- Saddle-compensation patterns (the B-string step on acoustic saddles, the set-back plain G on electrics) are stated qualitatively. No millimeter values are given in objectives.

## Tier 5 (Advanced player): research notes

**Result:** 9 modules, 64 units, 400 cards. `node check-tier.mjs tier-5.json` prints `OK`.

Module budgets changed at the coordinator's request:

| Module | Skeleton | Final | Change |
|---|---|---|---|
| jazz-guitar | 55 | 50 | −5 |
| rig-and-signal-chain | 45 | 40 | −5 |
| recording-guitar | 45 | 50 | +5 |
| transcription | 35 | 40 | +5 |

The other five modules keep their skeleton budgets. Details are under Budget changes below.

No key term in this tier repeats a key term from tiers 0–4 or tier 6. This was checked by script against the finished tier-0 to tier-4 files.

### How the level was benchmarked

Tier 5 sits between the end of graded exams (Grade 8) and the first diploma level. The benchmarks were:

- **RSL Level 4 Professional Performance Diploma:** a 30-minute performance with programme notes and an evaluation, for candidates past Grade 8. RSL benchmarks it alongside undergraduate study.
- **Trinity Rock & Pop ATCL:** a self-planned set of 32–38 minutes, comparable to first-year undergraduate standard.
- **ABRSM DipABRSM:** a recital, a viva voce and programme notes.
- **RGT@LCM DipLCM/ALCM in electric guitar performance:** a technical study, prepared performances, improvisation and chart reading.
- **Berklee:** the guitar labs (style labs ILGT-119/219/309 and topic labs) and core arranging (AR-123).
- **Musicians Institute's guitar program:** GUIT-220 Reading, GUIT-230 Performance, GUIT-350/360 and their electives.

### What this tier assumes from tiers 3 and 4

The coordinator's batches set these assumptions, and I checked them against the finished tier-3 and tier-4 files.

**From tier 3:**
- Seventh-chord grips: drop-3 root 6, drop-2 root 5, shells, drop-2 inversions on strings 1–4 and 2–5.
- ii–V–I with 3–7 voice leading; 6, m6 and 7sus4 chords.
- Constant sixteenth-note strumming, the muted scratch, funk stabs, the One, and half-step slide-ins.
- Pushes, stops and hits; arranging two guitars.
- Learning songs by ear, including slow-down software and a tuning check.
- Basic road maps (repeats, D.C., D.S., coda, endings); reading in 2nd, 5th and 7th position; intermediate rhythm reading; reading two-part music.
- Pedal order, true versus buffered bypass, and basic pedal power (9 V center-negative, current draw).

**From tier 4:**
- Extended, altered, sus and slash chords, including 9th and 13th voicings built from drop-2 and drop-3 shapes; upper-structure triads; rootless voicings.
- Melodic-minor and harmonic-minor modes; whole-tone and diminished scales.
- Chord-scale matching and avoid notes.
- ii–V–I in major and minor, secondary dominants, related ii chords and extended dominants, tritone substitution, diminished passing chords, modal interchange and the backdoor progression, turnarounds, rhythm changes, the jazz blues.
- Chord-tone targeting, guide-tone lines, enclosures, bebop scales, ii–V vocabulary, motivic development, superimposition.
- The 3+3+2 grouping (in rock and metal).

Tier 5 builds on all of this and doesn't re-teach it. Where an objective uses one of these tools, it applies it in a new setting: reharmonizing a melody, chord-melody, or a gospel or funk part.

### Coverage table

| Syllabus topic expected at this level (source) | Unit(s) |
|---|---|
| Altered tensions inside drop-2 shapes; inversion cycles of 9th, 13th and altered voicings; drop-2 on strings 3–6 (Berklee Take Note "Voice Leading for Guitar"; Greene) | jazz-guitar/extended-altered-drop-2 |
| Drop-3 inversions on both string sets, with tensions; choosing voicings by ensemble | jazz-guitar/drop-3-inversions |
| Comping (Levine, *Jazz Piano Book* ch. 21; MI GUIT-085E) | jazz-guitar/comping |
| Big-band comping and reading big-band charts (MI GUIT-230 "Big Band comping"; Berklee ILGT-386) | jazz-guitar/big-band-rhythm-guitar |
| American Songbook repertoire, learning tunes, jam-session practice (MI GUIT-230; Levine ch. 10–11) | jazz-guitar/learning-standards |
| Chord soloing (Berklee ILGT-227, ILGT-327) | jazz-guitar/octaves-and-chord-soloing; jazz-guitar/chord-melody |
| Chord-melody arranging (MI GUIT-051E/151E) | jazz-guitar/chord-melody |
| Walking bass with chords; bossa nova bass-and-chord duo comping (Berklee lab; MI GUIT-085E) | jazz-guitar/walking-bass-and-chords |
| Funk groove concepts beyond basic sixteenths (Berklee ILGT-253; MI GUIT-159E) | funk-soul-gospel/syncopated-funk-parts; funk-soul-gospel/funk-single-note-lines |
| Early R&B, Motown, classic soul (MI GUIT-130, GUIT-159E); funk landmarks, including James Brown with Jimmy Nolen | funk-soul-gospel/funk-soul-landmarks; funk-soul-gospel/soul-rnb-embellishments |
| Gospel and church-band playing | funk-soul-gospel/gospel-church-guitar |
| Contemporary R&B, neo-soul, acid jazz (MI LPW; GUIT-088E) | funk-soul-gospel/neo-soul-harmony |
| Afro-Cuban rhythm-section guitar, rumba strumming (MI GUIT-160E, GUIT-063E; Levine, *Jazz Piano Book* ch. 20) | latin-world/clave-and-afro-cuban-rhythm; latin-world/montunos-and-guajeos |
| Brazilian guitar: bossa nova and samba (MI GUIT-161E, GUIT-230) | latin-world/bossa-nova-and-samba |
| Flamenco compás; rasgueado, picado, alzapúa, golpe | latin-world/flamenco-compas; latin-world/flamenco-technique |
| World traditions (Berklee lists world music among its styles) | latin-world/world-guitar-traditions |
| Reharmonization method: melody function, function-family substitution (Felts; Berklee Take Note) | reharmonization-arranging/reharm-principles |
| Applying dominant substitutes to a melody (Levine ch. 13–14) | reharmonization-arranging/dominant-reharmonization |
| Pedal point, constant structure, line cliché, Coltrane changes (Levine ch. 14–15) | reharmonization-arranging/modal-and-chromatic-reharmonization |
| Voice leading across whole tunes; contrary motion; inner voices | reharmonization-arranging/voice-leading |
| Rhythm-section arranging, notation, intros and endings, planning a key change (Berklee AR-123; OCWPR-130) | reharmonization-arranging/rhythm-section-arranging |
| Guitar layers across a song, twin-guitar harmony, counter-lines | reharmonization-arranging/guitar-part-writing |
| Two-horn lines and transposition (Berklee AR-123; OCWPR-231) | reharmonization-arranging/horns-and-transposition |
| Odd meters and time-signature changes (RSL Grade 8; Berklee ILGT-213; MI GUIT-230) | advanced-rhythm/odd-meters; advanced-rhythm/playing-in-odd-meters; sight-reading-charts/advanced-rhythm-reading |
| Polyrhythm, polymeter, rhythmic displacement (Berklee ILGT-269; OCMUS-105) | advanced-rhythm/polyrhythm; advanced-rhythm/displacement-and-metric-modulation |
| Tuplets and subdivision | advanced-rhythm/tuplets-and-subdivision |
| Time discipline and swing feel (MI GUIT-159E; Friberg & Sundström 2002) | advanced-rhythm/time-feel-and-pocket |
| Buffers and impedance; gain staging (MI GUIT-015, GUIT-175E) | rig-and-signal-chain/impedance-and-buffers; rig-and-signal-chain/gain-staging |
| Effects loops, switchers, MIDI (MI GUIT-175E) | rig-and-signal-chain/effects-loops; rig-and-signal-chain/switching-and-midi |
| Power budgeting and noise (Strymon) | rig-and-signal-chain/power-and-noise |
| Modelers, captures and IRs | rig-and-signal-chain/modelers-and-irs |
| "Gig survival tactics" (MI GUIT-015) | rig-and-signal-chain/reliable-rig-design |
| Signal flow, mic selection and placement (MI GUIT-170E; Owsinski) | recording-guitar/recording-chain-and-levels; recording-guitar/miking-amps; recording-guitar/acoustic-guitar-recording |
| Phase with multiple mics (DPA) | recording-guitar/phase-and-polarity |
| DI and reamping; pre- and post-input effects (MI GUIT-150E) | recording-guitar/di-and-reamping |
| Tracking tactics, doubles, editing (MI GUIT-360/460) | recording-guitar/double-tracking; recording-guitar/punching-comping-editing |
| EQ and dynamics in the mix (MI GUIT-170E, GUIT-460; Berklee Take Note "EQ in Music") | recording-guitar/guitar-in-the-mix |
| Advanced ear training: extended and altered chords, melodic-minor modes, symmetric scales (Berklee Ear Training 3–4; RSL Grades 7–8 recall tests) | transcription/hearing-extended-and-altered-chords; transcription/hearing-scales-and-modes |
| Full transcriptions; transcribing sixteenth-note phrases and seventh-chord harmony (MI CC-202) | transcription/transcription-workflow; transcription/transcribing-chords; transcription/rhythm-and-articulation |
| Solo analysis and artist style labs (MI GUIT-145E, GUIT-082E/086E; Berklee Benson and Hendrix labs) | transcription/fingerings-from-timbre; transcription/style-analysis; transcription/vocabulary-building |
| Reading in multiple positions, polyphonic reading in the upper positions (MI GUIT-220; Leavitt, *Reading Studies*) | sight-reading-charts/position-reading |
| Advanced rhythm reading; meter changes in charts | sight-reading-charts/advanced-rhythm-reading |
| Classical ornaments (ABRSM-style classical reading; Tennant) | sight-reading-charts/classical-ornaments |
| Sight reading with a pre-reading scan (LCM ALCM/LLCM; Berklee ILGT-363/386) | sight-reading-charts/sight-reading-strategy |
| Lead sheets and "advanced real-world charts" (MI GUIT-220/230) | sight-reading-charts/lead-sheets; sight-reading-charts/rhythm-section-charts; sight-reading-charts/complex-road-maps |
| Nashville number charts | sight-reading-charts/nashville-number-charts |

### Gaps filled

These are topics the skeleton summaries don't name, but the sources expect at this level:

- **Advanced ear training** (+10 cards, at the coordinator's request; no earlier tier covers it):
  - Hearing maj9, 9, m9, 13, maj7♯11 and 6/9 chords, and telling altered dominants apart (7♭9, 7♯9, 7♯11, 7♭13, 7alt).
  - Hearing sus and hybrid sounds.
  - Hearing the melodic-minor modes most used in jazz, harmonic minor and Phrygian dominant (by their augmented 2nd), and whole-tone versus diminished scales.
  - Writing chords down after hearing them at tempo.
- **Big-band rhythm guitar and repertoire practice.** Freddie Green-style four-to-the-bar, big-band guitar parts, learning and interpreting standards, and jam-session etiquette.
- **Mixing guitars.** High-pass filtering, sweep-and-cut EQ, masking between parts, and compressor settings for clean versus distorted parts. Tier 3 covers EQ and compressor pedals only as effects.
- **Signal integrity beyond tier 3.** Cable capacitance and where to put buffers, unity gain, instrument versus line level. Power budgeting for 12 V, 18 V and center-positive pedals. Safe hum troubleshooting, never lifting the AC safety ground. Load boxes, and why a tube amp must never run without a load.
- **Phase, polarity and stereo technique.** Comb filtering, the 3:1 rule, the time-distance relation, and XY, ORTF, spaced and M/S pairs.
- **Horn writing and transposition.** Both Berklee arranging courses cover it.
- **Metric modulation, odd groupings and swing ratio.** Groupings of fives and sevens across 4/4; swing ratio from Friberg & Sundström (2002).
- **Classical ornaments**, at the coordinator's request: acciaccatura versus appoggiatura, upper and lower mordents, trills started on the upper note in Baroque and Classical music, turns, and how to play them on guitar.
- **Complex road maps and a fixed pre-reading scan**, building on tier 3's basic road maps.
- **Gospel church-band playing.** Following an MD or organist, step-up key changes, amen endings and walk-ups with slash chords.
- **Planning a key change in an arrangement**, placed beside Coltrane changes and constant structure as the coordinator asked. Tier 6 composition also covers modulation, Coltrane-style key centers and constant-structure moves.

### Budget changes

All changes were made at the coordinator's request. The tier total stays 400, and each change is within ±10 of the skeleton.

| Module | Skeleton | Final | Reason |
|---|---|---|---|
| jazz-guitar | 55 | 50 | Tiers 3–4 now teach the grips, inversions, ii–V–I, bebop scales, enclosures and altered and upper-structure voicings. The units were rebuilt to extend them, which needs fewer cards. |
| rig-and-signal-chain | 45 | 40 | Tier 3 covers pedal order, bypass types and basic pedal power. |
| recording-guitar | 45 | 50 | New 5-card unit guitar-in-the-mix. |
| transcription | 35 | 40 | First 30 (it paid for the mixing unit), then 40 with two 5-card ear-training units. The +10 came from jazz (−5) and rig (−5). |
| sight-reading-charts | 50 | 50 | Unchanged in total. The new 5-card classical-ornaments unit was funded inside the module: position-reading 8 → 7, advanced-rhythm-reading 7 → 6, rhythm-section-charts 7 → 6, complex-road-maps 7 → 6, nashville-number-charts 9 → 8. |

Unchanged: funk/soul/gospel 40, Latin/world 40, reharmonization and arranging 50, advanced rhythm 40.

### Units replaced or rebuilt to avoid repeating tiers 3–4

- **jazz-guitar:**
  - drop-2-voicings → extended-altered-drop-2
  - drop-3-and-shell-voicings → drop-3-inversions
  - bebop-scales-enclosures → big-band-rhythm-guitar
  - bebop-lines-on-changes → learning-standards
  - The comping, chord-melody (now with intros, endings and rubato) and walking-bass (now with bossa duo comping) units were revised.
- **funk-soul-gospel:** sixteenth-note-funk-rhythm → syncopated-funk-parts; gospel-harmony → gospel-church-guitar. The James Brown/Jimmy Nolen landmark stays in funk-soul-landmarks.
- **reharmonization-arranging:** dominant-reharmonization now applies tier 4's devices to a melody: the melody-note test, chromatic approach chords, and backdoor ii–V chosen by melody note. The modal unit now centers on pedal points, constant structure, line clichés and Coltrane changes. Voice leading goes beyond ii–V–I, and guitar part writing goes beyond tier 3's two-guitar unit.
- **sight-reading-charts:** road-maps → complex-road-maps. Position reading now covers the upper positions, rhythm reading covers off-beat sixteenths, cut time, tuplets and meter changes, and the strategy unit is built around the pre-reading scan.
- **transcription:** the workflow unit now covers full written transcriptions (tier 3 covers learning by ear). The chord unit now covers voicings, capos and tunings, with hearing extensions moved into the new ear-training unit.
- **Key terms already introduced in tiers 0–4 were removed** (for example comping, push, the One, muted scratch, interlocking parts, avoid note, backdoor progression, extended dominants, modal interchange, voice leading, pocket, true bypass, current draw, headroom, slash notation, N.C., D.S. al Coda, pre-bend). The objectives use them as known terms.

### Proposals and open issues

**Applied** (at the coordinator's request): the jazz-voicing rebuild, the mixing unit, advanced ear training, classical ornaments, explicit time-signature changes, and modulation alongside Coltrane changes and constant structure.

**Still open:**

1. **Guitar synths and MIDI pickups** (MI GUIT-175E) are left out as niche. They could be an extra objective in rig-and-signal-chain/switching-and-midi.
2. **Several world styles are not covered:** choro and seven-string guitar, Argentine tango, highlife and soukous. world-guitar-traditions picks slack key, gypsy jazz, fado, Malian guitar and the Mohan veena for their guitar-specific techniques.
3. **Diploma-level classical repertoire is out of scope.** ABRSM DipABRSM expects it, and tier 4 covers classical technique only; tier 5 adds ornaments. If the owner wants a classical path, add a repertoire unit to tier 6 history.

### Fact-checking

Each date, player and instrument in the objectives was checked against a page I fetched, either a Wikipedia article or an official page:

- **Odd-meter landmarks:**
  - "Take Five": Paul Desmond, recorded 1 July 1959, in 5/4.
  - "Blue Rondo à la Turk": 9/8 grouped 2+2+2+3 three times, then 3+3+3.
  - "Money": mostly 7/4, 1973.
- **Funk and soul landmarks:**
  - "Papa's Got a Brand New Bag" (1965): James Brown's first record with Jimmy Nolen, built on the One.
  - "Green Onions": Stax, 1962, with Steve Cropper on Telecaster.
  - The Funk Brothers: 1959–1972; guitarists Robert White, Joe Messina and Eddie Willis.
  - Nile Rodgers' "chucking": "Le Freak" (1978), "Good Times" (1979).
  - Curtis Mayfield: open F♯ tuning.
- **Afro-Cuban:**
  - Son clave falls on pulses 1, 4, 7, 11 and 13 of 16; rumba clave on 1, 4, 8, 11 and 13; tresillo.
  - Tres: courses G4/G3, C4/C4, E4/E3.
- **Brazilian:**
  - In bossa nova the thumb plays beats 1 and 2 of a 2/4 bar, stylizing the surdo and tamborim. It isn't swung.
  - "Chega de Saudade" (1958 single, 1959 LP); Getz/Gilberto (1964).
- **Flamenco:**
  - Bulerías: 12 beats, accents on 12, 3, 6, 8 and 10, 195–240 bpm, played por medio.
  - Soleá: Phrygian, played por arriba, Am–G–F–E.
  - Seguiriya: accents on 1, 3, 5, 8 and 11.
  - Paco de Lucía: "Entre dos aguas" (*Fuente y caudal*, 1973); his sextet brought the cajón into flamenco in 1981.
- **World:**
  - Slack key: taro patch tuning D–G–D–G–B–D; Gabby Pahinui's records of 1946–47.
  - Portuguese guitar: 12 strings in 6 courses.
  - *Talking Timbuktu* (1994) and *A Meeting by the River* (1993) both won the Grammy for Best World Music Album.
  - Quintette du Hot Club de France: founded 1934.
- **Jazz:**
  - Wes Montgomery, *The Incredible Jazz Guitar* (Riverside, 1960).
  - Joe Pass, *Virtuoso* (Pablo, 1973).
  - Freddie Green: with Count Basie from 1937; changed chords often, sometimes on every beat.
- **Nashville number system:** Neal Matthews Jr. (late 1950s) and Charlie McCoy (early 1960s); the diamond, push and split-bar symbols.
- **Swing ratio:** ranges from 1:1 to about 3:1 and narrows as the tempo rises (Friberg & Sundström 2002).
- **Recording:**
  - Proximity effect occurs only in pressure-gradient mics.
  - Comb filtering and the 3:1 rule; ORTF is 17 cm apart at 110°; XY at 90° (DPA).
  - Mix EQ bands: 200–600 Hz warmth or mud, 1–4 kHz presence, 5–9 kHz bite (Berklee Take Note).
- **Power:** most pedals are center-negative; daisy chains suit only low-current analog pedals; isolated outputs prevent ground loops (Strymon).
- **Ornaments** (Wikipedia, "Ornament (music)"):
  - Baroque and Classical trills start on the upper note.
  - Upper mordent: main, upper, main. Lower mordent: the sign with a vertical line, main, lower, main.
  - Turn: upper, main, lower, main.
  - Acciaccatura: slashed grace note, short. Appoggiatura: unslashed, often takes about half the main note's value.
- **Ear-training scale facts:**
  - The augmented 2nd falls between ♭6 and 7 in harmonic minor, and between ♭2 and 3 in Phrygian dominant.
  - The whole-tone scale has no half steps; diminished scales alternate half and whole steps.
  - These follow from the scale formulas taught in tier 4.

**Not checked directly.** The RSL Grades 7–8 ear-test details are cited at grade level only, following the coordinator's pointer; the RSL syllabus page returned 404. Berklee Ear Training 3–4 is cited as the brief lists it.

Three wordings are deliberately soft:
- the tumbao is described as "typically" anticipated
- Freddie Green's voicings are "associated with" him
- cable capacitance is given as "tens of pF per foot"

Product names stay out of the objectives.

**Process note:** the web-search budget for this session ran out partway through. After that, facts and links were checked by fetching the specific pages directly with WebFetch.

### Practice links (all opened with WebFetch on 2026-12-04)

| Module | URL | Check |
|---|---|---|
| jazz-guitar | https://online.berklee.edu/takenote/voice-leading-for-guitar/ | loads; drop-2 voice leading, "practice in all twelve keys" |
| jazz-guitar | https://openmusictheory.github.io/popRockHarmony-blues.html | loads; 12-bar blues phrase structure |
| funk-soul-gospel | https://www.premierguitar.com/lessons/rhythm/how-to-play-funk-guitar | loads; stabs and scratches on every sixteenth, 11 examples |
| funk-soul-gospel | https://online.berklee.edu/takenote/funk-and-rb-guitar-tutorial-with-thaddeus-hogarth/ | loads; funk and R&B pentatonic tutorial (video) |
| funk-soul-gospel | https://openmusictheory.github.io/popRockHarmony-plagal.html | loads; IV–I and double-plagal progressions |
| latin-world | https://en.wikipedia.org/wiki/Clave_(rhythm) | loads; son and rumba clave grids, MIDI audio |
| latin-world | https://en.wikipedia.org/wiki/Bossa_nova | loads; batida, thumb and finger pattern |
| latin-world | https://en.wikipedia.org/wiki/Buler%C3%ADas | loads; accents of the 12-beat compás |
| reharmonization-arranging | https://online.berklee.edu/takenote/reharmonization-simple-substitution/ | loads; substitution within function families |
| reharmonization-arranging | https://openmusictheory.github.io/modalMixture.html | loads; modal mixture |
| reharmonization-arranging | https://openmusictheory.github.io/appliedChords.html | loads; applied (secondary) chords |
| advanced-rhythm | https://www.premierguitar.com/articles/26063-obsessive-progressive-get-a-grip-on-odd-meter-time-signatures | loads; 10 odd-meter riffs plus a PDF |
| advanced-rhythm | https://ae.vicfirth.com/education/webrhythms/webrhythms-lesson-07/ | loads; odd meters, with notation and play-alongs |
| advanced-rhythm | https://college.berklee.edu/node/1030793 | loads; "Working with the Math" (odd versus even meters) |
| advanced-rhythm | https://ae.vicfirth.com/education/webrhythms/webrhythms-lesson-14/ | loads; triplets in compound meter |
| rig-and-signal-chain | https://www.strymon.net/effects-pedal-power-supplies-white-paper/ | loads; isolation, ground loops, digital pedal current |
| rig-and-signal-chain | https://www.strymon.net/how-to-power-just-about-any-pedal-with-your-strymon-power-supply/ | loads; voltage, current, polarity |
| rig-and-signal-chain | https://en.wikipedia.org/wiki/Ground_loop_(electricity) | loads; hum, ground lift, safety-ground warning |
| recording-guitar | https://www.dpamicrophones.com/mic-university/audio-production/the-basics-about-comb-filtering-and-how-to-avoid-it/ | loads; comb filtering, 3:1 rule |
| recording-guitar | https://www.dpamicrophones.com/mic-university/audio-production/stereo-recording-techniques-and-setups/ | loads; AB, XY, MS, ORTF |
| recording-guitar | https://www.dpamicrophones.com/mic-university/how-to-mic/how-to-mic-an-acoustic-guitar/ | loads; acoustic mic position |
| recording-guitar | https://online.berklee.edu/takenote/what-is-eq-in-music-10-audio-equalization-tips/ | loads; high-pass, sweep-and-cut, masking, frequency bands |
| transcription | https://www.teoria.com/en/exercises/rdp.php | loads (title "Rhythmic Dictation using Patterns"; the exercise runs in JavaScript) |
| transcription | https://www.musictheory.net/exercises/ear-chord | loads (title "Chord Ear Training"; JavaScript) |
| transcription | https://openmusictheory.github.io/syncopation.html | loads; tapping beats and divisions, 3+3+2 |
| transcription | https://www.musictheory.net/exercises/ear-scale | loads (title "Scale Ear Training"; JavaScript) |
| sight-reading-charts | https://www.musictheory.net/exercises/note | loads (title "Note Identification"; JavaScript) |
| sight-reading-charts | https://ae.vicfirth.com/education/webrhythms/webrhythms-lesson-10/ | loads; syncopation reading, play-alongs |
| sight-reading-charts | https://en.wikipedia.org/wiki/Nashville_Number_System | loads; notation symbols and history |
| sight-reading-charts | https://en.wikipedia.org/wiki/Ornament_(music) | loads; trill, mordents, turn, appoggiatura, acciaccatura |

Rejected because they don't load for automated fetches or returned errors:

- justinguitar.com: 403 on every page, including the home page
- jazzguitar.be: 403
- jazzguitarlessons.net: 403
- Open Music Theory v2 on viva.pressbooks.pub: 403
- fender.com articles: 403
- metmuseum.org essay: 429
- loc.gov National Recording Registry: 403
- RSL guitar grade page: 404

### Sources

- **Berklee course pages:**
  - Advanced Guitar Styles Skills ILGT-309: https://college.berklee.edu/node/2611196
  - Guitar Styles Skills Labs ILGT-119: https://college.berklee.edu/node/2271116
  - Polyrhythms for Guitar 1 ILGT-269: https://college.berklee.edu/node/2271241
  - Contemporary Sight-Reading Skills ILGT-386: https://college.berklee.edu/node/2271376
  - Advanced Reading ILGT-363: https://college.berklee.edu/node/2271341
  - Arranging 1 AR-123: https://college.berklee.edu/node/2473206
- **Berklee Online**, Arranging 1: Rhythm Section syllabus: https://online.berklee.edu/courses/arranging-1-rhythm-section
- **Musicians Institute Course Catalog 2025–26 (PDF):** https://www.mi.edu/wp-content/catalog/MI-Catalog.pdf. I extracted its text locally. Courses used: GUIT-015, 051E/151E, 063E, 067E, 085E/185E, 088E, 130, 145E, 150E, 159E, 160E, 161E, 164E, 170E, 175E, 220, 230, 360/460; CC-201 and CC-202; and the LPW list.
- **Exam boards and diplomas:**
  - Trinity Rock & Pop Diplomas: https://www.trinitycollege.com/qualifications/music/rock-and-pop/diplomas
  - RSL Professional Performance Diploma: https://www.rslawards.com/professional-performance-diploma/
  - RGT@LCM electric guitar diplomas syllabus (PDF): https://lcme.uwl.ac.uk/media/03hbrak4/electric-guitar-performance-and_teaching_diplomas_updated_sept_2016.pdf
- **Levine tables of contents:**
  - *The Jazz Theory Book* (sample PDF): https://www.jazzbooks.com/mm5/samples/D-MLT.pdf
  - *The Jazz Piano Book* (sample PDF): https://www.jazzbooks.com/mm5/samples/D-JP.pdf
- **Owsinski,** *The Recording Engineer's Handbook*, 5th ed.: https://bobbyowsinski.com/recording-engineers-handbook/. The table of contents wasn't available, so the book is cited without chapter numbers.
- **DPA Mic University:**
  - Proximity effect: https://www.dpamicrophones.com/mic-university/background-knowledge/proximity-effect-in-microphones-explained/
  - Polarity, phase and delay: https://www.dpamicrophones.com/mic-university/technology/polarity-phase-and-delay/
  - The comb-filtering, stereo and acoustic-guitar pages are in the practice table above.
- **Berklee Online Take Note,** "EQ in Music: 10 Audio Equalization Tips": https://online.berklee.edu/takenote/what-is-eq-in-music-10-audio-equalization-tips/
- **Friberg & Sundström (2002),** via Wikipedia "Swing (jazz performance style)": https://en.wikipedia.org/wiki/Swing_(jazz_performance_style)
- **Wikipedia articles fetched for fact checks:**
  - Ornament (music): https://en.wikipedia.org/wiki/Ornament_(music)
  - Take Five: https://en.wikipedia.org/wiki/Take_Five
  - Blue Rondo à la Turk: https://en.wikipedia.org/wiki/Blue_Rondo_%C3%A0_la_Turk
  - Money (Pink Floyd song): https://en.wikipedia.org/wiki/Money_(Pink_Floyd_song)
  - Papa's Got a Brand New Bag: https://en.wikipedia.org/wiki/Papa%27s_Got_a_Brand_New_Bag
  - Green Onions: https://en.wikipedia.org/wiki/Green_Onions
  - The Funk Brothers: https://en.wikipedia.org/wiki/The_Funk_Brothers
  - Nile Rodgers: https://en.wikipedia.org/wiki/Nile_Rodgers
  - Curtis Mayfield: https://en.wikipedia.org/wiki/Curtis_Mayfield
  - Tres (instrument): https://en.wikipedia.org/wiki/Tres_(instrument)
  - Soleá: https://en.wikipedia.org/wiki/Sole%C3%A1
  - Siguiriyas: https://en.wikipedia.org/wiki/Siguiriyas
  - Paco de Lucía: https://en.wikipedia.org/wiki/Paco_de_Luc%C3%ADa
  - Entre dos aguas (song): https://en.wikipedia.org/wiki/Entre_dos_aguas_(song)
  - Slack-key guitar: https://en.wikipedia.org/wiki/Slack-key_guitar
  - Portuguese guitar: https://en.wikipedia.org/wiki/Portuguese_guitar
  - Talking Timbuktu: https://en.wikipedia.org/wiki/Talking_Timbuktu
  - Vishwa Mohan Bhatt: https://en.wikipedia.org/wiki/Vishwa_Mohan_Bhatt
  - Django Reinhardt: https://en.wikipedia.org/wiki/Django_Reinhardt
  - Freddie Green: https://en.wikipedia.org/wiki/Freddie_Green
- **Books, cited without chapter numbers:**
  - Greene, *Chord Chemistry*
  - Leavitt, *A Modern Method for Guitar* and *Reading Studies for Guitar* (Berklee Press)
  - Felts, *Reharmonization Techniques* (Berklee Press)
  - Mauleón, *The Salsa Guidebook* (Sher Music)
  - Faria, *The Brazilian Guitar Book* (Sher Music)
  - Martín, *El Arte Flamenco de la Guitarra*
  - Hunter, *The Guitar Amp Handbook*
  - Goodrick, *The Advancing Guitarist*
  - Tennant, *Pumping Nylon*
  - Williams, *The Nashville Number System*

## Tier 6 (Professional): research notes

**Result:** 7 modules, 50 units, 300 cards. `node check-tier.mjs tier-6.json` prints `OK`.

Module budgets changed at the coordinator's request:

| Module | Skeleton | Now |
|---|---|---|
| session-work | 50 | 56 |
| history-landmarks | 50 | 44 |
| health-longevity | 25 | 30 |
| composition-songwriting | 55 | 50 |

The other three modules are unchanged; see Budget changes below. No key term in this tier repeats one from tiers 0–5. This was checked by script against the finished files.

### How the level was benchmarked

"Pro" means a music-college graduate in guitar performance who earns a living on stage, in the studio and as a teacher. I benchmarked against:

- **Musicians Institute's guitar program:**
  - Business: MUBUS-0360/0460 Business Practices for Musicians 1–2, MUBUS-206 Networking Strategies, MUBUS-0202 Media Relations, MUBUS-0307 Independent Artist Marketing.
  - Studio: GUIT-150E Guitar Tracking Tactics, GUIT-360/460 Project Recording.
  - Live Performance Workshops, including "Real World" (reading charts under a musical director) and "Playback" (performing to your own tracks).
- **Berklee:** PSPA-450 The Performing Artist Career Seminar, ILGT-386 Contemporary Sight-Reading Skills and ILGT-385 Show/Theater Guitar Lab ("guitar books from Broadway shows, night clubs, and recording sessions").
- **Diplomas:**
  - Trinity Rock & Pop: ATCL is about first-year undergraduate level, LTCL final-year undergraduate and FTCL master's. Sets run 32–48 minutes, and set planning is assessed.
  - RSL Level 4 and Level 6 Professional Performance and Teaching Diplomas.
  - RGT@LCM teaching diplomas: a lesson, a presentation, a discussion, and case studies of three pupils over 6–12 months.
- **Primary sources:**
  - AFM Sound Recording Labor Agreement musician packet; U.S. Copyright Office; SoundExchange; the Copyright Royalty Board's notice in the Federal Register.
  - NIOSH; the American Academy of Audiology's 2020 consensus document.
  - Systematic reviews on focal dystonia (Rozanski et al. 2015) and on musculoskeletal complaints (Kok et al. 2016).
  - MusiCares and Help Musicians on mental health.
- **Books:** Owsinski & ILL, *The Studio Musician's Handbook*; Passman, *All You Need to Know About the Music Business*; Pattison, *Writing Better Lyrics*; Kostka & Payne, *Tonal Harmony*.

**What tier 6 assumes from earlier tiers.** These are already taught: deliberate practice and spacing (tier 0); count-ins (tier 0); overdubs (tier 3); modes and parallel modes, contour and melodic recall (tier 3); and from tier 4, tonicization, quartal voicings, modal interchange, the backdoor progression, motivic development and sequences. Tier 5 adds the step-up modulation, the appoggiatura (as an ornament), Coltrane changes and constant structure. Tier 6 applies these terms rather than re-teaching them.

### Coverage table

| Syllabus topic expected at this level (source) | Unit(s) |
|---|---|
| Kinds of session and who hires players (Owsinski & ILL) | session-work/session-landscape |
| Session gear and tones; capos, slides, EBows, timed delays, open tunings (MI GUIT-150E) | session-work/session-prep-and-gear; session-work/building-parts |
| Reading in practical situations; adding parts on the spot (Berklee ILGT-386) | session-work/reading-in-the-studio |
| Show and theater guitar books; doubling on mandolin, banjo, ukulele, nylon and 12-string (Berklee ILGT-385; the AFM's definition of doubling) | session-work/doubling-and-pit-work |
| Building parts; studio etiquette (MI GUIT-150E, GUIT-360) | session-work/building-parts; session-work/working-with-producers; session-work/click-and-overdubs |
| Home-studio and remote dates; the AFM Single Song Overdub Scale | session-work/remote-sessions |
| Union recording pay: minimum call, premiums, doubling, B-4 forms, new use (AFM SRLA) | session-work/session-pay-and-paperwork; music-business/unions-and-societies |
| Weekly performance across styles (MI LPW) | live-performance/show-prep |
| Set planning and programme notes (Trinity ATCL/LTCL/FTCL; RSL Level 4/6) | live-performance/setlist-design |
| "Gig survival tactics" (MI GUIT-015) | live-performance/stage-rig-and-backups |
| In-ear monitors and safe monitoring levels (AAA 2020) | live-performance/monitoring-and-stage-volume; health-longevity/hearing-health |
| Organizing tours (Berklee PSPA-450); visas and international taxes (Berklee Take Note, lawyer article) | live-performance/soundcheck-and-tech-docs; live-performance/touring |
| Following a musical director; playing to backing tracks (MI "Real World" and "Playback" LPWs) | live-performance/click-tracks-and-md |
| Stagecraft (MI GUIT-230); performance anxiety | live-performance/stagecraft-and-nerves; health-longevity/mental-health-on-tour |
| Copyright and publishing; work for hire (MI MUBUS-0360; Berklee PSPA-450; U.S. Copyright Office) | music-business/copyright-basics; music-business/publishing-and-pros |
| Royalties and licensing; registering with collective management organizations (CMOs) (Berklee PSPA-450); the Music Modernization Act and The MLC; SoundExchange's 50/45/5 split | music-business/mechanicals-sync-neighboring; composition-songwriting/cowriting-and-demos |
| The artist's team; band partnerships (MI MUBUS-0360) | music-business/contracts; music-business/career-building |
| Accounting and pricing (Berklee PSPA-450) | music-business/pricing-and-money |
| Unions (MI MUBUS-0360; AFM; UK Musicians' Union) | music-business/unions-and-societies |
| Bios, EPK, website, networking, SMART goals (Berklee PSPA-450; MI MUBUS-206/0460, CC-407) | music-business/career-building |
| Teaching a lesson to pupils from beginner to Grade 8 (RGT@LCM DipLCM, ALCM, LLCM) | teaching-guitar/lesson-and-curriculum-planning; teaching-guitar/teaching-across-levels |
| Case studies: strengths, weaknesses, choice of material (RGT@LCM LLCM) | teaching-guitar/diagnosing-problems; teaching-guitar/lesson-and-curriculum-planning |
| Research on how skills are learned (contextual interference, external focus, fading feedback, the learning-styles myth) | teaching-guitar/motor-learning |
| Online teaching (Berklee Take Note) | teaching-guitar/teaching-across-levels |
| Running a teaching studio; safeguarding | teaching-guitar/running-a-studio |
| Playing-related musculoskeletal disorders (PRMDs) and prevention (Kok et al. 2016) | health-longevity/overuse-injuries; health-longevity/prevention-and-ergonomics |
| Musician's focal dystonia (Rozanski et al. 2015) | health-longevity/focal-dystonia |
| Noise limits, earplugs, IEMs, audiograms (NIOSH; AAA 2020) | health-longevity/hearing-health |
| Burnout, substance use and anxiety on tour; confidential help (MusiCares; Help Musicians) | health-longevity/mental-health-on-tour |
| Song structure, lyrics, melody and progressions (MI CC-107/207) | composition-songwriting/song-forms-and-sections; composition-songwriting/melody-writing; composition-songwriting/lyrics-and-prosody |
| Modal interchange beyond the parallel minor (MI CC-201; Open Music Theory) | composition-songwriting/modal-interchange-in-songs |
| Chromatic mediants, Neapolitan, augmented sixths (Open Music Theory; Kostka & Payne) | composition-songwriting/chromatic-harmony |
| Modulation (pivot, direct, truck-driver), plus Coltrane-style key centers and constant-structure moves (coordinator) | composition-songwriting/modulation |
| Instrumental forms: sentence, period, rondo, theme and variations (Open Music Theory) | composition-songwriting/instrumental-composition |
| Writing idiomatically for guitar (campanella, alternate tunings, planing) | composition-songwriting/idiomatic-guitar-writing |
| Co-writing, splits, demos, registration | composition-songwriting/cowriting-and-demos |
| Vihuela and baroque guitar; Torres and the classical guitar | history-landmarks/early-guitars; history-landmarks/torres-and-classical |
| Steel strings, archtops, resonators; electrification; amps, effects and studio technology | history-landmarks/american-acoustic; history-landmarks/electrification; history-landmarks/amps-effects-studio |
| Blues, country and rock landmarks | history-landmarks/blues-country-rock |
| Jazz, Brazilian, flamenco, funk and soul landmarks (taught in tier 5's style units and linked here) | history-landmarks/influence-and-timeline |

### Gaps filled

- **How a union recording session works** (AFM SRLA packet):
  - A 3-hour minimum call covering up to 15 minutes of music, with overtime in half-hour units.
  - The leader is paid double scale.
  - Doubling premiums are 20% for the first extra instrument and 15% for each one after that.
  - An overdubbed part is paid as if another player had been hired.
  - The B-4 report form serves as the invoice and must be paid within 15 business days.
  - Single-song overdub, limited-pressing and low-budget agreements cover independent and home-studio work.
- **Doubling and pit work** (coordinator; 6 cards):
  - Tunings of the common doubles, verified on Wikipedia: mandolin G3–D4–A4–E5 in fifths like a violin; five-string banjo in open G (g–D–G–B–D) with a short fifth string; ukulele G–C–E–A, usually with a high G.
  - Reading a show book, following a conductor, a doubling rig, and the trade-off of taking a doubling call.
- **Mental health on tour** (coordinator; 5 cards). Burnout and why touring raises the risk, sustainable workloads, recognizing alcohol or drugs used as a coping tool, and where to find confidential help: MusiCares in the US, Help Musicians' Music Minds Matter in the UK.
- **Royalties for non-featured performers.** SoundExchange's 5% pool goes to non-featured musicians through the AFM & SAG-AFTRA Fund, and accurate credits are what route it to them. US AM/FM radio pays nothing for the sound recording. Neighboring-rights societies such as PPL cover this outside the US.
- **Teaching research beyond tier 0.** Contextual interference, an external focus of attention, fading feedback, and the evidence against "learning styles". Tier 0 already covers deliberate practice and the spacing effect; here they are applied to setting assignments.
- **Health figures:**
  - PRMDs: lifetime prevalence of 62–93% in professional musicians.
  - Focal dystonia: about 1% of professional musicians, more often men, average onset at roughly 28–44. About half benefit from retraining, and about a quarter end their careers.
  - Noise limits: NIOSH recommends 85 dBA with a 3-dB exchange rate; OSHA allows 90 dBA with a 5-dB rate.
- **Technical paperwork:** stage plots, input lists, and technical versus hospitality riders.
- **Remote-session delivery:** matching sample rate, bit depth and tempo map; consolidated files with a common start point; a DI track plus the processed track; scope and rights agreed in writing.

### Budget changes

All of these were made at the coordinator's request. The tier total stays at 300, and every change is within ±10.

| Module | Skeleton | Final | Reason |
|---|---|---|---|
| session-work | 50 | 56 | New 6-card unit doubling-and-pit-work. |
| history-landmarks | 50 | 44 | Funds doubling and pit work. Six units lost one card each: early-guitars, torres-and-classical, american-acoustic, electrification and influence-and-timeline went from 7 to 6, and blues-country-rock from 8 to 7. Only one objective was removed, the tablature point, which was merged into the Milán objective. |
| health-longevity | 25 | 30 | New 5-card unit mental-health-on-tour. |
| composition-songwriting | 55 | 50 | Funds the mental-health unit. melody-writing, modal-interchange-in-songs and chromatic-harmony went from 7 to 6; instrumental-composition and cowriting-and-demos from 6 to 5. |

Unchanged: live-performance 45, music-business 45, teaching-guitar 30.

### Coordination changes

- **Key terms already introduced in tiers 0–5 were removed or renamed:** overdub, count-in, deliberate practice, spacing effect, tonicization, quartal voicing, parallel mode, melodic contour and sequence, appoggiatura, step-up modulation, and amp modeling. "Scale" became "union scale" to avoid a clash with the musical scale. The objectives still use these terms as known.
- **composition-songwriting/modulation** now also covers moving through key centers a major third apart (Coltrane-style) and by constant-structure shifts. Tier 5 reharmonization covers Coltrane changes and constant structure as reharmonization tools.
- **composition-songwriting/modal-interchange-in-songs** now uses mixture tones in the melody instead of re-teaching the minor iv, which tier 4 covers.
- **composition-songwriting/instrumental-composition** builds on tier 4's motivic development: it adds retrograde and composed forms (sentence, period, rondo, theme and variations).
- **teaching-guitar/motor-learning** applies deliberate practice and spacing to the assignments a teacher sets, rather than defining them again.

### Proposals and open issues

**Applied at the coordinator's request:** doubling and pit work, and mental health on tour, with the budgets shown above.

**Still open:**

1. **US-first business content.** UK and Canadian equivalents are named: PRS for Music, PPL, SOCAN and the Musicians' Union. **Proposal:** tag business cards by region and add UK and EU variants if the user base needs them.
2. **Artist-business topics are left out.** These are record deals, distribution, crowdfunding and grants (MI MUBUS-0460; Berklee PSPA-450) and trademarking a band name. This tier is about the working guitarist. They could become an optional unit.
3. **Writing music for picture** (film, TV, games and sync briefs) isn't covered.

### Figures that change: dated, for card writers only

The objectives describe how things work, not current amounts. A card that quotes a figure must name its source and year.

- **AFM SRLA musician packet** (March 13, 2023–January 31, 2026, extended to July 31, 2026; rates effective February 3, 2025):
  - Basic session (3 hours, up to 15 minutes of music): $488.29.
  - Special session (1½ hours, up to 7½ minutes and 2 tracks): $322.29.
  - Overtime: $162.76 per half hour.
  - Pension: 14.09% of scale in the US, 11.75% in Canada.
  - Health and welfare: $30 for the first service of the day, $25 for each later one.
  - Cartage: $17.
  - Late filing: the employer is no longer obliged to pay if the B-4 arrives more than 18 months after the work or 6 months after release, whichever comes first.
- **US mechanical rate for physical copies and downloads:** 13.1¢ per work or 2.52¢ per minute, whichever is larger, for 2026. Set by the Copyright Royalty Judges, Federal Register of December 1, 2025 (checked directly). The rate is adjusted each year from a 12¢ base set in 2023.
- **2027 mechanical rate, unverified:** a search summary reported 13.6¢, but I didn't open that notice.
- **Commissions:** managers commonly take 15–20% and booking agents commonly about 10% (Passman). The exact figure varies by deal and territory.

### Fact-checking

Each date, player and instrument in the objectives was checked against a source I fetched:

- **Early guitars:**
  - Vihuela: six paired gut courses, tuned like the lute (in 4ths with one 3rd). Milán's *El Maestro* (1536) was the first printed vihuela book, in tablature.
  - Baroque guitar: five courses, about 1600–1750, alfabeto notation. Sanz's *Instrucción* appeared in 1674.
- **Torres and the classical guitar:**
  - Torres (1817–1892) used symmetrical fan bracing; he didn't invent fan bracing. He built the papier-mâché guitar in 1862.
  - Tárrega met Torres around 1868.
  - Concierto de Aranjuez: composed 1939, premiered 9 November 1940 in Barcelona by Sainz de la Maza.
  - Segovia's first US tour in 1928 rests on secondary sources.
- **American acoustic:**
  - C. F. Martin was in New York from 1833 and Nazareth from 1839. Martin used X-bracing from the 1840s–50s.
  - Dreadnought: made for Ditson in 1916; Martin's D-18 and D-28 followed in 1931.
  - The L-5 dates from the early 1920s, under Loar; sources split between 1922 and 1923.
  - National tricone 1927; Dobro 1928.
- **Electrification:**
  - Frying Pan: designed 1931, sold from 1932. Patent filed 1934, granted 1937.
  - ES-150: 1936. Christian joined Goodman in August 1939.
  - Les Paul's Log: about 1941. Gibson Les Paul: 1952.
  - Fender: Esquire and Broadcaster 1950, Telecaster 1951, Stratocaster 1954.
  - Humbucker patent: filed 22 June 1955, granted 28 July 1959.
  - ES-335, Flying V and Explorer: 1958.
- **Amps, effects and recording:**
  - JTM45: 1962. *Blues Breakers*: July 1966.
  - Maestro FZ-1: 1962. The US single of "Satisfaction" came out on 4 June 1965 and used it.
  - Wah: built by Plunkett in 1966; Vox sold it from 1967.
  - "How High the Moon" (1951) was overdubbed on an Ampex 300. The 8-track Sel-Sync machine reached Les Paul in 1957.
  - Line 6 POD: 1998.
- **Blues, country and rock:**
  - Bristol sessions: 25 July–5 August 1927; the Carter Family recorded on 1–2 August.
  - Robert Johnson: 29 songs, recorded in 1936 and 1937.
  - Muddy Waters: went electric in 1944, first hits in 1948, toured England in 1958.
  - "Johnny B. Goode": 1958. *Live at the Regal*: 1965.
  - *Are You Experienced*: UK release 12 May 1967.
  - "Eruption": 10 February 1978.
- **Influence:**
  - *Friday Night in San Francisco*: 1981.
  - Getz/Gilberto: 1964.
- **Session history:** the Wrecking Crew became Phil Spector's house band in 1962 and played on *Pet Sounds* (1966).
- **Doubling:**
  - Tunings of mandolin, banjo and ukulele: Wikipedia.
  - Berklee ILGT-385 course description: Berklee course page.
- **Mental health:** MusiCares (financial help, mental-health and addiction-recovery support) and Help Musicians' Music Minds Matter (a free, confidential helpline). Both pages load.
- **Business:**
  - The US copyright term. Sound recordings have a public-performance right only for digital audio transmissions.
  - Registration is required before suing.
  - The MLC blanket license has run since 1 January 2021; the Music Modernization Act was signed on 11 October 2018.
  - SoundExchange splits royalties 50/45/5.

**Process note:** the shared web-search budget ran out partway through. After that I checked facts by fetching the specific pages with WebFetch.

### Practice links (all opened with WebFetch on 2026-12-04)

| Module | URL | Check |
|---|---|---|
| session-work | https://www.afm.org/wp-content/uploads/2026/05/SRLA-Musician-Packet-rates-through-7.2026.pdf | loads (PDF; text extracted); has a blank B-4 form and a guide. The file name is tied to the rate period, so re-check it after July 31, 2026 |
| session-work | https://afm47.org/soundrecording.html | loads; covers the SRLA, low-budget, limited-pressing, demo and single-song overdub agreements, and the B-4, B-5, B-9 and B-17 forms |
| session-work | https://online.berklee.edu/takenote/music-production-what-does-a-music-producer-do/ | loads; the producer's role |
| live-performance | https://www.trinitycollege.com/qualifications/music/rock-and-pop/diplomas | loads; set lengths; set planning is assessed |
| live-performance | https://www.rslawards.com/professional-performance-diploma/ | loads; a 30-minute performance with programme notes and an evaluation |
| live-performance, health-longevity | https://www.audiology.org/wp-content/uploads/legacy/publications/resources/Musicians%20Consensus%20Doc_Final_1.23.20.pdf | loads (PDF; text extracted); baseline audiogram, uniform-attenuation earplugs, IEMs, NIOSH and OSHA limits |
| music-business | https://copyright.gov/engage/musicians/ | loads; the two copyrights, registration, the MMA and The MLC |
| music-business | https://www.soundexchange.com/digital-performance-royalties/ | loads; the 50/45/5 split |
| music-business | https://online.berklee.edu/takenote/musician-hire-lawyer/ | loads; when to hire a lawyer, red flags |
| teaching-guitar | https://lcme.uwl.ac.uk/media/03hbrak4/electric-guitar-performance-and_teaching_diplomas_updated_sept_2016.pdf | loads (PDF; text extracted); lesson, presentation, discussion, case studies |
| teaching-guitar | https://online.berklee.edu/takenote/online-teaching-tips/ | loads; online lesson structure and follow-up |
| health-longevity | https://www.cdc.gov/niosh/noise/prevent/understand.html | loads; the 85 dBA limit and 3-dB exchange rate |
| health-longevity | https://www.helpmusicians.org.uk/get-support/mental-health/mental-health-support | loads; the Music Minds Matter helpline and crisis lines |
| composition-songwriting | https://openmusictheory.github.io/popRockForm.html | loads; strophic, AABA, verse–chorus, simple and super-simple forms |
| composition-songwriting | https://online.berklee.edu/takenote/prosody-in-music-and-songwriting/ | loads; Pattison on prosody and rhyme types |
| composition-songwriting | https://openmusictheory.github.io/alteredSubdominants.html | loads; the Neapolitan and the Italian, French and German sixths |
| composition-songwriting | https://openmusictheory.github.io/Modulation.html | loads; pivot, direct, step-up and truck-driver modulation |
| history-landmarks | https://www.soundonsound.com/techniques/classic-tracks-les-paul-mary-ford-how-high-moon | loads; how the overdubs were made |
| history-landmarks | https://www.nps.gov/locations/lowermsdeltaregion/robert-johnson.htm | loads; the 1936 and 1937 sessions, 29 songs |
| history-landmarks | https://en.wikipedia.org/wiki/Bristol_sessions | loads; the 1927 sessions, the Carter Family, Maybelle Carter's style |

**Rejected:**

- metmuseum.org essay "The Spanish Guitar" (HTTP 429, twice)
- loc.gov National Recording Registry (403)
- si.edu object pages (403)
- fender.com articles (403)
- hse.gov.uk RR664 (404)
- justinguitar.com (403 on every page)

### Sources

- **Musicians Institute Course Catalog 2025–26 (PDF):** https://www.mi.edu/wp-content/catalog/MI-Catalog.pdf. Courses used: MUBUS-0360/0460/0202/0307/206, CC-107/207/201, GUIT-015/150E/175E/230/360/460, and the LPW section.
- **Berklee course pages:**
  - The Performing Artist Career Seminar, PSPA-450: https://college.berklee.edu/node/2590386
  - Contemporary Sight-Reading Skills, ILGT-386: https://college.berklee.edu/node/2271376
  - Show/Theater Guitar Lab, ILGT-385: https://college.berklee.edu/node/2271371
- **Owsinski & ILL, *The Studio Musician's Handbook*:** publisher listing https://bobbyowsinski.com/?p=512. It now returns 404, so the book is cited without chapter numbers.
- **AFM:**
  - Single Song Overdub Scale: https://afm.org/emsd-resource-center/single-song-overdub-scale
  - SRLA Musician Packet and Local 47 page: links in the practice table above
- **U.S. Copyright Office:**
  - Music Modernization Act: https://www.copyright.gov/music-modernization/
  - Copyright duration FAQ: https://www.copyright.gov/help/faq/faq-duration.html
  - Musicians' page: link in the practice table above
- **Federal Register, 2026 mechanical rate (December 1, 2025):** https://www.govinfo.gov/content/pkg/FR-2025-12-01/html/2025-21695.htm
- **SoundExchange:** link in the practice table above
- **Health:**
  - Rozanski et al. (2015): https://pmc.ncbi.nlm.nih.gov/articles/PMC4736554
  - Kok et al. (2016): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4786597/
  - MusiCares: https://www.musicares.org/
  - Help Musicians mental-health page; NIOSH; AAA 2020: links in the practice table above
- **Doubling:** Wikipedia "Mandolin" (https://en.wikipedia.org/wiki/Mandolin), "Banjo" (https://en.wikipedia.org/wiki/Banjo) and "Ukulele" (https://en.wikipedia.org/wiki/Ukulele).
- **Teaching research (cited without page numbers):**
  - Ericsson, Krampe & Tesch-Römer (1993), *Psychological Review*
  - Pashler, McDaniel, Rohrer & Bjork (2008), *Psychological Science in the Public Interest*
  - Schmidt & Lee, *Motor Control and Learning*
- **Composition:**
  - Open Music Theory: https://openmusictheory.github.io/contents.html (Modal mixture, Chromatically altered subdominants, Modulation, Form in pop/rock, Sentence, Period, Rondo, Embellishing tones)
  - Berklee Take Note: "Prosody in Music and Songwriting" (Pattison), "Writing Melodies: 3 Simple Tools" (Stolpe), "How Music Copyright Works with E. Michael Harrington", "Modal Harmony in Jazz Composition"
- **History (Wikipedia articles fetched for fact checks):**
  - Vihuela: https://en.wikipedia.org/wiki/Vihuela
  - Baroque guitar: https://en.wikipedia.org/wiki/Baroque_guitar
  - Antonio de Torres Jurado: https://en.wikipedia.org/wiki/Antonio_de_Torres_Jurado
  - Concierto de Aranjuez: https://en.wikipedia.org/wiki/Concierto_de_Aranjuez
  - Bristol sessions: https://en.wikipedia.org/wiki/Bristol_sessions
  - Muddy Waters: https://en.wikipedia.org/wiki/Muddy_Waters
  - Are You Experienced: https://en.wikipedia.org/wiki/Are_You_Experienced
  - Eruption: https://en.wikipedia.org/wiki/Eruption_(instrumental)
  - Satisfaction: https://en.wikipedia.org/wiki/(I_Can%27t_Get_No)_Satisfaction
  - The Wrecking Crew: https://en.wikipedia.org/wiki/The_Wrecking_Crew_(music)
- **History (other sources):**
  - Sound On Sound, "Classic Tracks", and the National Park Service page on Robert Johnson (links in the practice table above).
  - Pages found by search on Martin, the dreadnought, resonators, the Frying Pan, the ES-150, the P.A.F. pickup, Fender and the ES-335. Where dates differed, I cross-checked them across at least two sources.
- **Books (cited without chapter numbers):**
  - Passman, *All You Need to Know About the Music Business*
  - Pattison, *Writing Better Lyrics*
  - Kostka & Payne, *Tonal Harmony*
  - Wade, *A Concise History of the Classic Guitar*
  - Bacon, *The Ultimate Guitar Book*
  - Kenny, *The Psychology of Music Performance Anxiety*
  - Owsinski, *How to Make Your Band Sound Great*
  - Erlewine, *Guitar Player Repair Guide*

