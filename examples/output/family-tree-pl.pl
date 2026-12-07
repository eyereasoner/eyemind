% Answer 1
relative(lia, carl).
relative(lia, noor).

% Answer 2
only_daughters(carl).

% Answer 3
no_grandchildren(noor).

% Answer 4
answer(4, [
    binding("P", ada),
    binding("Children", [carl])
]).
answer(4, [
    binding("P", ben),
    binding("Children", [carl, eva])
]).
answer(4, [
    binding("P", carl),
    binding("Children", [lia, noor])
]).
answer(4, [
    binding("P", noor),
    binding("Children", [finn])
]).

% Answer 5
answer(5, [
    binding("Grandparents", [ada, ben, carl])
]).

% Answer 6
answer(6, [
    binding("MothersAndChildren", ['-'(ada, carl), '-'(noor, finn)])
]).
