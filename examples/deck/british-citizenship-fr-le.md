# Citoyenneté britannique

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## La question

La section 1 du British Nationality Act 1981 accorde la citoyenneté britannique à toute personne née au Royaume-Uni après l'entrée en vigueur, si un parent était alors citoyen ou établi dans le pays. Un enfant trouvé nouveau-né est traité de la même façon, sauf preuve contraire. Lesquelles des dix personnes ont la citoyenneté ?

## Réponse intuitive

Anna, Ben et Eve par ces règles, et Gwen l’était déjà. La citoyenneté se transmet, comme un flambeau. Farid était
établi au pays, donc Anna est citoyenne, et son fils Ben aussi. Eve a été trouvée bébé et personne n’a montré le
contraire, elle a donc le bénéfice du doute. Pour Finn, on l’a montré. Aux autres, il manque quelque chose : nés trop
tôt, nés à l’étranger, ou un parent établi trop tard.

## Contexte historique

Les principales dispositions de la loi ont pris effet le 1er janvier 1983. En 1986, Sergot, Sadri, Kowalski, Kriwaczek, Hammond et Cory ont publié sa formalisation comme programme logique. Cet exemple suit ce travail en Logical English, développé par Kowalski et ses collègues. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Ce que nous indiquons à eyemind

Chaque paragraphe de la section 1 est une règle. Un parent est qualifiant comme citoyen, ou comme établi au plus tard à la naissance ; l'indentation groupe ces alternatives. Gwen a la citoyenneté en vertu du droit antérieur, donnée comme fait.

## Ce qu’eyemind conclut

```text
Eve a la citoyenneté britannique.
Gwen a la citoyenneté britannique.
Anna a la citoyenneté britannique.
Ben a la citoyenneté britannique.
Farid est parent qualifiant pour Anna.
Gwen est parent qualifiant pour Hugo.
Anna est parent qualifiant pour Ben.
Anna est parent qualifiant pour Jo.
```

## Ce que la preuve établit

Le verdict **checked** confirme que chaque citoyenneté découle de l'une des deux règles, celle de Ben par la citoyenneté dérivée d'Anna, et qu'aucune preuve contraire n'est consignée pour Eve.

## Essayez

```sh
node bin/eyemind.js examples/british-citizenship-fr.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-fr-le.jsonld examples/british-citizenship-fr.le
```

Changez la date d'établissement d'Ivan en `1999-01-01` : Dara obtient alors la citoyenneté, et la sortie signale un écart par rapport aux réponses attendues.
