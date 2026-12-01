// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-gegevens', 'Ada', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-gemengd', 'Cato', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-onbevestigd', 'Daan', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-andere-grens', 'Evi', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-onbevoegd', 'Fien', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-ander-persoon', 'Hana', 'Pas-2026', 'ouder-dan-65', 'geboortedatum')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-gegevens', 'Ada', 'Pas-2026', 'inkomen-onder-grens', 'inkomensgegeven')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-bewijs', 'Bo', 'Pas-2026', 'ouder-dan-65', 'bewijs-Bo-leeftijd')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-bewijs', 'Bo', 'Pas-2026', 'inkomen-onder-grens', 'bewijs-Bo-inkomen')
struct('le:answer', 'onderbouwing', 'proefaanvragen', 'aanvraag-gemengd', 'Cato', 'Pas-2026', 'inkomen-onder-grens', 'bewijs-Cato-inkomen')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-gegevens', 'Ada', 'Pas-2026')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-gemengd', 'Cato', 'Pas-2026')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-bewijs', 'Bo', 'Pas-2026')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-onbevestigd', 'Daan', 'Pas-2026', 'inkomen-onder-grens')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-hergebruik', 'Bo', 'Pas-2026', 'ouder-dan-65')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-hergebruik', 'Bo', 'Pas-2026', 'inkomen-onder-grens')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-andere-grens', 'Evi', 'Pas-2026', 'inkomen-onder-grens')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-onbevoegd', 'Fien', 'Pas-2026', 'inkomen-onder-grens')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-ander-persoon', 'Hana', 'Pas-2026', 'inkomen-onder-grens')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-grens', 'Gijs', 'Pas-2026', 'ouder-dan-65')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-grens', 'Gijs', 'Pas-2026', 'inkomen-onder-grens')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
