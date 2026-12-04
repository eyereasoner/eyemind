% A tiny command language has sentences of a verb, open or close, followed
% by a noun, door or window.
%
% eyemind parses "open door" to command(open, door) with nothing left over,
% and "close window please" to command(close, window) with [please] left
% over; goal checks reject "open door please" as a complete command, an
% unknown verb and a missing noun. It shows list patterns in clause heads,
% which consume one word each, as a difference-list parser does.

:- table verb/3, noun/3, sentence/3.

% Each word rule takes the input list and returns the words after its word.
verb([open | Rest], open, Rest).
verb([close | Rest], close, Rest).
noun([door | Rest], door, Rest).
noun([window | Rest], window, Rest).

% The sentence threads the rest of the verb into the noun, and returns
% what the noun leaves, so a caller can require [] for a complete command.
sentence(Input, command(Verb, Object), Rest) :-
    verb(Input, Verb, Middle), noun(Middle, Object, Rest).

?- sentence([open, door], Command, []).
?- sentence([close, window, please], Command, Rest).

?- check(sentence([close, door], command(close, door), [])).
?- check(sentence([open, window], command(open, window), [])).
?- check(\+ sentence([open, door, please], command(open, door), [])).
?- check(\+ sentence([paint, door], command(paint, door), [])).
?- check(\+ sentence([open], command(open, door), [])).
