% A small family tree: who is whose parent, and who is male or female.
%
% The queries find Lia's relatives, the parents whose children are all
% daughters, the parents without grandchildren, each parent's children, the
% sorted set of grandparents, and every mother with her children.
% It shows disjunction, a negated conjunction, forall/2, findall/3, bagof/3
% with ^, and setof/3, all lowered to Prolog's pure subset.

parent(ada, carl).
parent(ben, carl).
parent(ben, eva).
parent(carl, lia).
parent(carl, noor).
parent(noor, finn).

female(ada).
female(eva).
female(lia).
female(noor).
male(ben).
male(carl).
male(finn).

% Two people are siblings when they share a parent.
sibling(X, Y) :- parent(P, X), parent(P, Y), X \= Y.

% A relative here is a parent, a child or a sibling: a disjunction of three.
relative(X, Y) :- (parent(X, Y) ; parent(Y, X) ; sibling(X, Y)).

% forall/2: every child of the parent is female.
only_daughters(P) :- parent(P, _), forall(parent(P, C), female(C)).

% A negated conjunction: no child of the parent has a child of their own.
no_grandchildren(P) :- parent(P, _), \+ (parent(P, C), parent(C, _)).

?- relative(lia, Who).
?- only_daughters(P).
?- no_grandchildren(P).
?- bagof(C, parent(P, C), Children).
?- setof(G, C^Y^(parent(G, C), parent(C, Y)), Grandparents).
?- findall(M-C, (parent(M, C), female(M)), MothersAndChildren).
