% A gas cell holds one mole at 300 kelvin in 0.024 cubic meters. Its pressure
% follows from the ideal gas law, P V = n R T, here with the rounded gas
% constant 8 joules per mole-kelvin, which is part of this illustrative
% calculation.
%
% eyemind gives a pressure of 100000.0 pascals and the status
% near_atmospheric, since the pressure lies strictly inside the band from
% 95000 to 105000 pascals. It shows float arithmetic and comparisons.

gas_cell(cell1, 1.0, 8.0, 300.0, 0.024).
pressure_limit(cell1, low_Pa, 95000.0).
pressure_limit(cell1, high_Pa, 105000.0).

% P = n R T / V, for a positive volume.
pressure(Cell, Pressure) :-
    gas_cell(Cell, Moles, GasConstant, Temperature, Volume),
    NR is Moles * GasConstant,
    NRT is NR * Temperature,
    Pressure is NRT / Volume.

near_atmospheric(Cell) :-
    pressure(Cell, Pressure),
    pressure_limit(Cell, low_Pa, Low),
    pressure_limit(Cell, high_Pa, High),
    Pressure > Low,
    Pressure < High.

pressure_Pa(Cell, Pressure) :-
    pressure(Cell, Pressure).

status(Cell, near_atmospheric) :-
    near_atmospheric(Cell).

reason(Cell, "pressure is inside the one-atmosphere tolerance band") :-
    near_atmospheric(Cell).

?- pressure(Cell, Pascals).
?- status(Cell, Status).
?- check(pressure(cell1, 100000.0)).
?- check(near_atmospheric(cell1)).
?- check(aggregate_all(count, status(Cell, Status), 1)).
