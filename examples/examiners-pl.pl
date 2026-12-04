% Russell and Wittgenstein both teach the philosophy course, and Wittgenstein
% also participates in it. Participants are students, and a teacher who is
% not a student is an examiner. Every course with a participant needs some
% examiner, so a rule introduces a fresh one.
%
% eyemind concludes that Russell is the course's only examiner: he already
% satisfies the rule's conclusion, so no fresh examiner is made, and the
% count is 1. It shows negation, a fresh/1 witness introduced only when no
% fact already satisfies its conclusion (the restricted chase), and a count
% with aggregate_all over the result. The scenario follows the restricted
% chase and chain stratification paper, https://arxiv.org/abs/2607.28778

teacher(philosophy, russell).
teacher(philosophy, wittgenstein).
participant(philosophy, wittgenstein).

student(Person) :-
    participant(Course, Person).

% A teacher who is not a student examines the course.
examiner(Course, Person) :-
    teacher(Course, Person),
    \+ student(Person).

% A course with a participant has some examiner; the witness is made only
% when no examiner of the course is known.
examiner(Course, Examiner) :-
    participant(Course, Person),
    fresh(Examiner).

examiners(Course, Count) :-
    participant(Course, Person),
    aggregate_all(count, examiner(Course, Examiner), Count).

?- examiner(Course, Examiner).
?- examiners(Course, Count).
