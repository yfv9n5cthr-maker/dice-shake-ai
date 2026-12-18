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

## Learning and high-frame-rate camera analysis

- Actual recorded outcomes are stored locally (maximum 500), separated by phone-sensor and generated-shake method.
- The history screen reports observed face frequencies and Laplace-smoothed descriptive frequencies. The physical simulator is not automatically biased by a small sample.
- Export local observations as JSON. Data remains on this device unless the user exports it.
- Camera capture requests up to 60 fps and uses a higher-resolution image grid for centroid-motion analysis. Actual frame rate depends on device/browser capability. It estimates image motion and settling; it does not reconstruct the die's 3D orientation or guarantee the top face.

## Technical research references

- [TheAlgorithms/Python](https://github.com/TheAlgorithms/Python) was consulted for numerical-method concepts; no unreviewed algorithm code was copied into the app.
- [freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) informed the incremental modular design and regression-test approach.
