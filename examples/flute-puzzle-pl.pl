% Chris, Sandy and Pat each have a different occupation (doctor, lawyer,
% engineer) and play a different instrument (piano, violin, flute). Chris is
% married to the doctor, the lawyer plays the piano, Chris is not the
% engineer, and Sandy is a patient of the violinist. Who plays the flute?
%
% eyemind finds that Sandy plays the flute, the only solution. It shows
% generate and test: the rules assign distinct people to the roles and test
% each assignment against the clues with = and \=. The rules read the clues
% as the violinist being the doctor, Chris differing from the doctor, and
% Sandy differing from the violinist.
%
% The puzzle and its program follow Hector Levesque's slides for Thinking
% as Computation: https://www.cs.toronto.edu/~hector/PublicTCSlides.pdf

person(chris).
person(sandy).
person(pat).

% Assign the occupations, then the instruments, and test the clues.
solution(Flute) :-
    uniq_people(Doctor, Lawyer, Engineer),
    uniq_people(Piano, Violin, Flute),
    chris \= Doctor,        % Chris is married to the doctor.
    Lawyer = Piano,         % The lawyer plays the piano.
    Engineer \= chris,      % The engineer is not Chris.
    Violin = Doctor,        % Sandy is a patient of the violinist.
    sandy \= Violin.

% Three distinct people, in each of the six orders.
uniq_people(A, B, C) :-
    person(A),
    person(B),
    person(C),
    A \= B,
    A \= C,
    B \= C.

?- solution(Flute).
?- check(solution(sandy)).
?- check(\+ solution(chris)).
?- check(\+ solution(pat)).
?- check(aggregate_all(count, solution(Flute), 1)).
?- check(aggregate_all(count, uniq_people(A, B, C), 6)).
