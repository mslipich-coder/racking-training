\# Assets Index



This file maps visual assets to the planned training slides.



Status values:

\- ready

\- needs labels

\- needs arrows

\- choose one

\- optional

\- missing

\- replace later



\---



\## 01-components



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-basic-rack-anatomy.png | Basic selective rack structure: upright frames, beams, wire decks / levels. Good for the short opening explanation that most rack systems are built from similar core components. | Racking as a modular system / Core components | ready |

| 02-density-vs-selectivity\_density.png | Top-view dense storage example with rack blocks and reduced aisle count. Shows how dense systems use more floor area for storage and less for forklift aisles. | Main trade-off: density vs selectivity | ready |

| 02-density-vs-selectivity\_selectivity.png | Top-view selective rack layout with multiple aisles between rows. Shows why selective rack provides access but consumes more floor space. | Main trade-off: density vs selectivity / Selective weakness | ready |

| 03-fifo-vs-lifo.png | Simple external diagram comparing FIFO and LIFO logic with inbound/outbound arrows. Useful as a quick concept reminder before dense systems. | FIFO vs LIFO | ready |



Notes:

\- The density/selectivity concept is now split into two separate images. This is fine. In the slide deck they can be shown side by side.

\- 03-fifo-vs-lifo.png looks like an external/reference-style image. Use it internally if acceptable, or later recreate it in the same visual style as the deck.



\---



\## 02-selective



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-selective-overview.png | General selective pallet rack render. Should show standard pallet rack with frames, beams, pallets/wire decks if available. | Selective Pallet Rack intro | missing / add |

| 02-selective-direct-access.png | Visual showing that each pallet position is directly accessible from an aisle. Can be a render with arrows or highlighted pallet positions. | Why selective rack works | missing / add |

| 03-selective-aisle-space.png | Top view or plan-style view showing that selective rack requires many aisles. | The weak point of selective rack | missing / can reuse 02-density-vs-selectivity\_selectivity.png |



Notes:

\- Current `01-components/02-density-vs-selectivity\_selectivity.png` can cover the aisle-space idea if no separate selective image is available.

\- For selective, do not overbuild. This audience already knows basic rack. One good overview plus the aisle-space visual is enough.



\---



\## 03-double-deep



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-double-deep-overview.png | General double-deep layout: pallets stored two deep, with rack rows arranged to increase density compared with standard selective. | Double-deep rack intro | ready |

| 02-double-deep-access-limitation.png | Front/rear pallet access limitation. Shows that the rear pallet is not directly accessible while the front pallet is in place. | Double-deep trade-off: higher density, lower selectivity | ready |

| 03-double-deep-equipment.png | Deep-reach truck / pantograph fork concept. Would explain why double-deep requires special equipment. | Why double-deep is not always practical | optional / missing |



Notes:

\- Two images are enough for this section.

\- Do not spend much time on double-deep. Keep it as a short bridge between selective and dense systems.

\- If there is no good equipment image, skip the third visual and explain the equipment requirement verbally.



\---



\## 04-drive-in



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-drive-in-overview.png | General drive-in rack block with pallets and forklift. Good recognition visual for dense block storage. | Drive-in rack intro | ready |

| 02-drive-in-forklift-inside.png | Forklift operating inside the drive-in lane. Shows the key operational difference from push-back and pallet flow. | How drive-in works | choose one |

| 02-drive-in-forklift-inside-2.png | Alternative visual of forklift inside / near the drive-in structure, with a cleaner wider view. | How drive-in works | choose one |

| 03-drive-in-lifo-deep-lane.png | Front/side visual of deep lane storage. Can support explanation of LIFO and access limitation. | Drive-in trade-off: density vs access | ready / may need arrows |



Notes:

\- Keep both `02-drive-in-forklift-inside` versions for now.

\- Later choose one based on slide composition:

&#x20; - use `02-drive-in-forklift-inside.png` if you want a more dramatic “forklift inside the rack” visual;

&#x20; - use `02-drive-in-forklift-inside-2.png` if you want a cleaner overview.

\- `03-drive-in-lifo-deep-lane.png` probably needs arrows or numbered pallet sequence later: first loaded deep, last loaded near aisle, first unloaded near aisle.



\---



\## 05-push-back



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-push-back-overview.png | General push-back rack view with pallets and forklift. Good recognition visual. | Push-back rack intro | ready |

| 02-push-back-carts-detail.png | Close-up of push-back carts / rails and pallets. Shows the key mechanical difference from drive-in. | How push-back works | ready |

| 03-push-back-front-access.png | Forklift operating from the aisle face. Shows that the forklift does not enter the rack structure. | Push-back vs drive-in | ready |

| 04-push-back-carts-animation.mp4 | Animation showing push-back carts operation. Strong visual for explaining how carts nest and how pallets move in the lane. | Push-back operation demo | ready / use in HTML deck |



Notes:

\- The video is useful and should be integrated into the HTML presentation.

\- Best use: one slide with the animation and 2–3 bullets:

&#x20; - pallets are loaded from the aisle face;

&#x20; - each new pallet pushes the previous one back;

&#x20; - unloading is LIFO.

\- In HTML this can be inserted as a video element:

&#x20; `<video src="../assets/05-push-back/Push Back Animation Carts.530.mp4" controls muted loop></video>`

\- Consider renaming the video later to:

&#x20; `04-push-back-carts-animation.mp4`

&#x20; This will make file paths cleaner.



\---



\## 06-pallet-flow



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-pallet-flow-overview.png | General pallet flow / gravity flow rack render. Should show roller lanes and pallet storage block. | Pallet flow rack intro | ready / add |

| 02-pallet-flow-rollers-detail.png | Roller lanes, brake rollers, stops, guides, or close-up of the flow rails. | Why pallet flow is engineered | ready / add |

| 03-pallet-flow-fifo-slope.png | FIFO operation: loading from one side, unloading from the opposite side. Should also communicate slope if possible. | FIFO and slope trade-off | ready / add |



Notes:

\- Pallet flow needs visuals more than selective because the system logic depends on movement, slope, rollers, braking, and FIFO.

\- If no strong roller close-up exists, this is one of the few images worth rendering or recreating as a clean diagram.



\---



\## 07-cantilever



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-cantilever-overview.png | General cantilever rack render. | Cantilever rack intro | ready / add |

| 02-cantilever-long-loads.png | Cantilever rack with long loads: lumber, pipes, steel profiles, sheet materials, or similar. | What cantilever is for | ready / add |

| 03-cantilever-single-vs-double-sided.png | Comparison of single-sided and double-sided cantilever, or two configurations shown separately. | Cantilever configurations | ready / add |



Notes:

\- Cantilever should be a short separate logic block, not part of pallet rack flow.

\- Main message: this is for long, bulky, irregular products where standard pallet rack is inefficient.



\---



\## 08-mezzanine



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-mezzanine-overview.png | General mezzanine / work platform render. | Mezzanine / work platform intro | ready / add |

| 02-mezzanine-vertical-space.png | Visual showing how unused vertical warehouse space becomes usable floor area. | Using vertical space | ready / add |

| 03-mezzanine-safety-elements.png | Stairs, handrails, gates, guardrails, or other safety/code-related elements. | Mezzanine is more than a platform | ready / add |



Notes:

\- Mezzanine should be presented as a storage/workspace solution, not as a pallet rack type.

\- The key explanation is not “steel platform”; it is vertical expansion, permits, access, loading, and safety.



\---



\## 09-shuttle



| File | What it shows | Slide use | Status |

|---|---|---|---|

| 01-shuttle-overview.png | General shuttle rack / high-density block storage overview. | Shuttle systems intro | ready |

| 02-shuttle-operation.png | Shuttle operation inside deep lanes. Shows that the shuttle moves pallets inside the system. | How shuttle systems work | ready |

| Shuttle-Cart-1024x576.jpg | Shuttle cart product image. Useful as a simple object reference if the audience has not seen the cart itself. | Shuttle cart detail | ready |

| 03-shuttle-vs-drive-in.png | Comparison: drive-in requires forklift entry; shuttle uses cart inside lane while forklift stays at the face. | Advanced dense storage comparison | missing / optional |



Notes:

\- Shuttle should stay short unless Speedrack West actively sells or promotes it.

\- The current three images are enough for a brief optional section.

\- If time is limited, use only `01-shuttle-overview.png` and verbally explain that it is a more advanced high-density system.



\---



\# Current Visual Coverage



\## Ready / mostly ready



\- Components / modular rack concept

\- Density vs selectivity

\- FIFO vs LIFO

\- Double-deep

\- Drive-in

\- Push-back

\- Push-back animation

\- Shuttle



\## Needs confirmation / add files



\- Selective folder may still need dedicated files

\- Pallet flow folder files not shown here but expected

\- Cantilever folder files not shown here but expected

\- Mezzanine folder files not shown here but expected



\## Likely needs labels/arrows later



\- Density vs selectivity comparison

\- Drive-in LIFO deep lane

\- Push-back front access

\- Pallet flow FIFO/slope

\- Any client-need decision diagram



\# Recommended First Deck Use



Use images in this order:



1\. `01-components/01-basic-rack-anatomy.png`

2\. `01-components/02-density-vs-selectivity\_selectivity.png`

3\. `01-components/02-density-vs-selectivity\_density.png`

4\. `01-components/03-fifo-vs-lifo.png`

5\. `02-selective/01-selective-overview.png`

6\. `03-double-deep/01-double-deep-overview.png`

7\. `04-drive-in/01-drive-in-overview.png`

8\. `04-drive-in/02-drive-in-forklift-inside.png` or `02-drive-in-forklift-inside-2.png`

9\. `04-drive-in/03-drive-in-lifo-deep-lane.png`

10\. `05-push-back/01-push-back-overview.png`

11\. `05-push-back/02-push-back-carts-detail.png`

12\. `05-push-back/Push Back Animation Carts.530.mp4`

13\. `06-pallet-flow/01-pallet-flow-overview.png`

14\. `06-pallet-flow/02-pallet-flow-rollers-detail.png`

15\. `06-pallet-flow/03-pallet-flow-fifo-slope.png`

16\. `07-cantilever/01-cantilever-overview.png`

17\. `08-mezzanine/01-mezzanine-overview.png`

18\. `09-shuttle/01-shuttle-overview.png`

