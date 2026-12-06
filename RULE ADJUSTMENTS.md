# RULE ADJUSTMENTS
Changes and additions to the Great Helm core rules (page numbers: Great Helm 0.4.0 playtest). Terms marked * are explained under Keywords.

## Dice actions
| die | action                                  | restriction                                                           | effect                                                                                                                   |
|-----|-----------------------------------------|-----------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| 4   | Ranged Bash ("suppressive fire")        | cannot be contacting enemies; needs a ranged weapon and line of sight | success lets the defender move up to 3" and they lose all momentum                                                       |
| 2   | Light Ranged Attack (LRA), "Hip Shot"   | cannot be contacting enemies                                          | success deals 1 damage (core)                                                                                            |
| 1   | Heavy Ranged Attack (HRA), "Aimed Shot" | cannot be contacting enemies                                          | success deals 2 damage (core)                                                                                            |
| x   | Battle cry (house rule)                 |                                                                       | the battle crier gains 1 momentum, then roll one die per ally within 3". Each ally that rolls 4+ gains 1 momentum itself |

- Battle cry: house rule, as the p34 action list reads; the p35 text gives all momentum to the battle crier.
- No limit on ranged attacks. The core rule of one ranged attack per model per round (p36) does not apply.
- No complex weapons: the core rule of spending an additional die to attack (p36) does not apply. Big weapons are unwieldy instead (once per round, see the kits).
- The core rule stays that you cannot target an enemy in base contact with an allied model (p36).

## Defenses against ranged attacks
These three replace the core ranged defenses, including shield blocks and terrain cover (p36).

| defense      | needs           | bonus                                                               | success                                                                                                           |
|--------------|-----------------|---------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| Return Fire  | a ranged weapon |                                                                     | negates up to 1 damage and deals 1 automatic damage* to the attacker                                              |
| Taking cover |                 | +1 for each model or terrain feature between* attacker and defender | negates all damage on the defender; roll one die per model between*, on a 4+ that model takes 1 automatic damage* |
| Dodge        |                 |                                                                     | negates all damage; the defender may move up to 1" immediately                                                    |

- Return Fire never negates more than 1 damage; that is the trade-off. Damage that gets through is rolled on the armor table as normal. No line of sight or base contact restriction.
- Taking cover: models between can be the defender's own allies. Friendly fire is on.

## Scenario

### Goal
Da Big Boss wants to see some loot.
- You can flee at any time. Loot cannot be lost.
- The game ends when all enemies are dead, or when the squads have had enough and get all their orks to the edge of the map.
- As soon as one ork reaches the edge on its own strength, the squads get the combined loot as team score. Play the rest out anyway (campaign).
- 8 loot markers, worth 2 loot each. The endboss robot is worth 4 loot. Max 20.

| team score | da big boss is... |
|------------|-------------------|
| 0 - 4      | big unhappy       |
| 5 - 10     | satiated          |
| 11 - 15    | happy             |
| 16 - 20    | impressed         |

### Areas
The play area has three areas, one NPC faction each.

**Area 1: guard (tutorial).** Guard (Spectre Squad), 6 models. No special rules.

**Area 2: vet guard comms.**
- 8 vet guard start on the table. The other 6 are sidelined (14 in total).
- 3 comms units. They are control objectives (p57): a side controls one when it has more models in base contact with it than the other side. Tied: nobody controls it. Place 2 where the vet guard can hold them easily and 1 where the orks can easily attack it.
- At the end of the round, after the courage phase, count the comms units the vet guard control: 1 reinforcement per comms unit (1, 2 or 3).
- Reinforcements come from the sidelined models, 6 at most in total. They arrive at the start of the next round, before the initiative roll, in contact with the table edge on the vet guard's side of area 2, without momentum. Their initiative dice count that round.
- DM: cautious vet guard stay in base contact with a comms unit, at least 1 per comms unit the vet guard control.

**Area 3: ad mech and the robot.**
- Ad mech (Hunter Clade), 10 models, and the broken Armiger (see NPC KIT, Boss).
- 3 prayer markers, spread out so that one ork group cannot guard all of them. The desperate prayer that starts the robot can only be made from a prayer marker.

### Loot action
Loot markers are looted with the Interact action (die 1, cannot be contacting enemies). Killing the endboss robot also counts as a loot action, worth 4 loot (double all personal loot in Share or Grab).
1. The shop moves (see Da Shop).
2. Share or Grab.
3. The looter may buy, as after any of their own dice.

### Share or Grab
Both bosses pick either one die (share) or two dice (grab) and reveal their choice simultaneously.

| outcome     | personal loot         | consequences                                                |
|-------------|-----------------------|-------------------------------------------------------------|
| share share | 1 each                | none                                                        |
| grab share  | grabber gets both     | none                                                        |
| grab grab   | clash winner gets one | naked clash test, loser takes 1 damage (armor save applies) |

**Naked clash test:** a clash test between the two closest orks, one from each squad, with no bonuses at all (no momentum, weapons, items or outnumbering). Fumbles still apply: a natural 1 gives the other ork +1.

### Da Shop
```
new boon -> [2-slot] -> [1-slot] -> [last 1-slot] -> discarded
```
Prices are in personal loot. Common and epic boons are shuffled into one boon deck.
- First loot action: stock the shop with 3 boons, commons only (draw until you have 3 commons, shuffle the epics back).
- Every later loot action: discard the boon in the last 1-slot, slide the other two toward the cheap end, add a new boon to the 2-slot.
- Buying: after resolving one of your own dice, you may buy one boon. The remaining boons slide toward the cheap end, a new boon is added to the 2-slot.
- A bought boon goes to the squad mate with the fewest boons, never to a bomb squig (see BOONS).
- Paid loot still counts for the team score: track personal loot with tokens and flip the ones you pay with.

## Keywords
| keyword          | meaning                                                                                                                                                                                                                                                                                |
|------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| LA / HA          | light / heavy melee attack (die 2 / die 1)                                                                                                                                                                                                                                             |
| LRA / HRA        | light / heavy ranged attack (die 2 / die 1)                                                                                                                                                                                                                                            |
| automatic damage | damage applied without an armor roll                                                                                                                                                                                                                                                   |
| between          | the defender draws ONE line from any point of the attacker's base to any point of the defender's base. Any model or terrain feature on that line is between attacker and defender for this clash test. Models and terrain features touching the attacker's base never count as between |
| facing           | a model faces the direction its face points. Models can only change facing as part of a move. A model may turn during any of its own moves, including a dodge move. Any move action may be used just to turn. Bashed models keep their facing. Line of sight stays 360 degrees         |
| behind           | draw ONE line through target T in facing* direction and extend it behind the target. When any part of attacker A touches that line, A is behind the target                                                                                                                             |
| blast x          | on a successful clash test, roll one die per other model within x" of (and visible to) the target. On a 4+, that model automatically takes 1 damage                                                                                                                                    |
