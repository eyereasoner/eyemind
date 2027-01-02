## Answers

### child(?child, ?parent)

- child(Bob, Alice)
- child(Carol, Alice)

### allowed(?child)

- allowed(Carol)

### children(?parent, ?list)

- children(Alice, (Bob, Carol))

## Check results

- [x] allowed(?child): holds for 1 answer, shares only parent and blocked
- [x] children(?parent, ?list): holds for 1 answer, shares only parent
