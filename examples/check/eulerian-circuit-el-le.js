// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v1', 4)
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v2', 4)
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v3', 4)
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v4', 4)
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v5', 2)
struct('le:answer', 'βαθμοί', 'έξι κόμβοι', 'v6', 4)
struct('le:answer', 'βαθμοί', 'ανοικτή αλυσίδα', 'v1', 1)
struct('le:answer', 'βαθμοί', 'ανοικτή αλυσίδα', 'v2', 2)
struct('le:answer', 'βαθμοί', 'ανοικτή αλυσίδα', 'v3', 1)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v1', 2)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v2', 2)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v3', 2)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v4', 2)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v5', 2)
struct('le:answer', 'βαθμοί', 'δύο τρίγωνα', 'v6', 2)
struct('le:answer', 'κυκλώματα', 'έξι κόμβοι', 'υπάρχει κύκλωμα')
struct('le:answer', 'κυκλώματα', 'ανοικτή αλυσίδα', 'περιττός βαθμός')
struct('le:answer', 'κυκλώματα', 'δύο τρίγωνα', 'μη συνεκτικός')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
