# Dice Shake AI

Een installeerbare mobiele webapp voor experimenten met één dobbelsteen.

## Sensor- en modelgedrag

- De telefoonmodus bewaart een begrensde reeks versnellingsmetingen met tijdstempels.
- De fysicasimulatie leest die reeks terug op simulatie-tijd en interpoleert tussen metingen.
- Bij ontbrekende of verouderde metingen valt de invoer terug op zwaartekracht in plaats van een oude schudwaarde onbeperkt vast te houden.
- De camera-/geluidsweergave toont **relatief modelgewicht** over 128 simulaties. Dat percentage is geen empirisch gekalibreerde kans dat een echte worp op dat getal eindigt.
- De simulatie is experimenteel; hij is geen gecertificeerde dobbelsteenvoorspeller.

## Installeren op iPhone

Open de site in Safari → Deel → **Zet op beginscherm**. Na een update kan Safari de bijgewerkte service-worker-cache ophalen; sluit de app volledig en open opnieuw als de oude versie zichtbaar blijft.

## Technische bronnen

Deze repositories zijn gebruikt als technische referentie, niet als bron om blind code in de app te kopiëren:

- [TheAlgorithms](https://github.com/TheAlgorithms/Python): educatieve algoritmevoorbeelden en numerieke methoden. Implementaties moeten op geschiktheid en randgevallen worden gecontroleerd voordat ze productiecode worden.
- [freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp): open curriculum en codebase als referentie voor modulaire ontwikkeling, testen en documentatie.
