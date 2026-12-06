# Interaction data attribution

`ddi_data.js` contains drug-drug interaction pairs derived from DDInter 2.0
(https://ddinter.scbdd.com), Xiangya Hospital, Central South University.
Licence: Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0).
Changes: drug names mapped to this app's ingredient names; pairs with an unknown
severity level were dropped; only pairs between app ingredients are kept.
This file and the derived data stay under the same licence. Non-commercial use only.
Reference tool only: needs review by a pharmacist or physician.

`ddi_why.js` holds a one-sentence Arabic mechanism per pair. For major pairs the
sentence category was chosen from the DDInter 2.0 interaction text of that pair;
for other pairs it comes from DDInter's mechanism category (metabolism, absorption,
synergy...), marked as a general classification. The Arabic wording is a short
paraphrase written for this app, not DDInter text. Same licence (CC BY-NC-SA 4.0).
