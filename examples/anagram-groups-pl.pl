% Words that are anagrams of one another, grouped.
%
% Each word gets a key, its letters in sorted order: 'listen', 'silent' and
% 'enlist' share the key eilnst. setof/3 groups the words by key, and the
% query keeps the groups of more than one word.
% It shows the library predicates atom_chars/2, msort/2 and length/2, and
% setof/3 grouping by a free variable.

word(listen).
word(silent).
word(enlist).
word(stone).
word(tones).
word(notes).
word(onset).
word(apple).
word(below).
word(elbow).
word(bowel).
word(night).
word(thing).
word(table).

% The key of a word: its letters, sorted, as one atom.
key(Word, Key) :- word(Word), atom_chars(Word, Letters), msort(Letters, Sorted), atom_chars(Key, Sorted).

anagrams(Key, Words) :- setof(Word, key(Word, Key), Words), length(Words, N), N > 1.

?- anagrams(Key, Words).
