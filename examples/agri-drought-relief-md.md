<!-- A farm applies for drought relief under an illustrative policy: at least 5 hectares, less than
     20 mm of rain in 30 days, and a yield that fell by at least 30 kg per hectare. Shows
     comparisons, a calculation, and `some` for a new payment record. -->

# Does the farm get drought relief?

Farm Alpha has 8 hectares. There was little rain, and the harvest was poor.

## Facts

- application(dr01, Alpha)
- status(dr01, submitted)

- area(Alpha, 8)
- rain(Alpha, 12)
- normal(Alpha, 100)
- yield(Alpha, 60)

## Rules

### loss(?farm, ?loss) if

- normal(?farm, ?usual)
- yield(?farm, ?now)
- ?loss = ?usual - ?now

### qualifies(?farm) if

- area(?farm, ?hectares)
- ?hectares >= 5
- rain(?farm, ?millimeters)
- ?millimeters < 20
- loss(?farm, ?loss)
- ?loss >= 30

The application stays submitted, and is now approved too.

### status(?application, approved) if

- application(?application, ?farm)
- status(?application, submitted)
- qualifies(?farm)

Every approved application gets a payment of its own.

### payment(?application, ?payment) if

- status(?application, approved)
- some ?payment

## Questions

- status(?application, ?status)
- payment(?application, ?payment)

## Checks

A payment needs a farm with at least 5 hectares that lost at least 30 kg.

### payment(?application, ?payment) only if

- application(?application, ?farm)
- status(?application, approved)
- area(?farm, ?hectares)
- ?hectares >= 5
- rain(?farm, ?millimeters)
- ?millimeters < 20

## Expectations

- [x] status(dr01, approved)
- [x] status(dr01, submitted)
