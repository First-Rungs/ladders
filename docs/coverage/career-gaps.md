# Careers with no field ladder: what they ask for

Status: Draft, 6 Dec 2026; rerun 7 Dec 2026. Answers the question whether the careers in the "No ladder yet" group on /careers/ signal a need for more ladders. Data: `catalog/coverage/soc-coverage.csv` (O*NET-SOC 30.0, 1,016 careers), `catalog/catalog.csv`, the live ladders in `ladders/`, and yearly openings from `catalog/career-data.csv` (BLS Employment Projections 2025–35). The counts and the ranking come from `node tools/career-gaps.mjs` (`--fixes` lists careers whose planned ladder has gone live), which reproduces the 6 Dec figures below exactly.

## Rerun, 7 Dec 2026

After the fifteen career-gap ladders (G1 to G15) and the wave-three ladders landed, **82 of 1,016 careers still have no live field ladder** (340 on 6 Dec before the mapping fixes, 213 after them, 103 on main this morning).

| | Careers |
|---|---:|
| In "No ladder yet" on main, 7 Dec, before this change | 103 |
| Mapping fixes: the planned ladder is now a live field ladder (mapped here) | 21 |
| **Still no ladder** | **82** |
| of which: live ladder named, fit not clear (left for review, as on 6 Dec) | 13 |
| of which: need a field ladder not yet written | 69 |

- **Mapping fixes (21).** Funeral Service (Funeral Home Managers, Embalmers, Crematory Operators, Funeral Attendants, Morticians), Rail Operations (Locomotive Engineers, Rail Yard Engineers, Railroad Brake, Signal and Switch Operators, Railroad Conductors and Yardmasters, Subway and Streetcar Operators, and Rail Transportation Workers, All Other as partial), Process and Plant Operations (Stationary Engineers and Boiler Operators, Gas Compressor Operators, Pump Operators, Wellhead Pumpers), Religious Ministry (Clergy, Directors of Religious Activities and Education, and Religious Workers, All Other as partial), Leather and Footwear Production (Shoe Machine Operators), Plastics and Rubber Processing (Tire Builders) and Commercial Maritime Operations (Bridge and Lock Tenders). `direct` where the ladder's catalog row lists the career's code, `partial` for the two "All Other" codes. Models stays unmapped: Stunt and Circus Performance does not clearly prepare for it.
- **Candidates.** The 69 careers group into 30 candidate field ladders with about 210,200 openings a year between them, against 5,632,300 for the 200 careers on 6 Dec: the largest gaps are now filled. All but two have a catalog row; Water and Wastewater Treatment and Court Reporting and Captioning are new ids. The first fifteen are queued as G16 to G30 in ops/QUEUE.md.
- **Left for review (13).** Personal Service Managers, All Other; Spa Managers; Regulatory Affairs Managers; Government Property Inspectors and Investigators; Coroners; Regulatory Affairs Specialists; Hearing Aid Specialists; Crossing Guards and Flaggers; Manicurists and Pedicurists; Skincare Specialists; Models; Stone Cutters and Carvers, Manufacturing; Cleaners of Vehicles and Equipment.

### Candidate field ladders, ranked (7 Dec 2026)

| Rank | Candidate ladder | Careers unlocked | Openings a year | Job family (SOC major group) | SOC minor groups | Catalog row |
|---:|---|---:|---:|---|---|---|
| 1 | Butchery and Meat Cutting (`butchery`) | 2 | 24,700 | Production | 51-3000 | Catalog row, not yet written; queued G16 |
| 2 | Library Science (`library-science`) | 3 | 23,700 | Educational instruction and library | 25-1000, 25-4000 | Catalog row, not yet written; queued G17 |
| 3 | Medical Imaging (`medical-imaging`) | 4 | 22,100 | Healthcare practitioners and technical | 29-2000 | Catalog row, not yet written; queued G18 |
| 4 | Printing and Bookbinding (`printing-and-bookbinding`) | 2 | 14,400 | Production | 51-5000 | Catalog row, not yet written; queued G19 |
| 5 | Concrete Finishing (`concrete-finishing`) | 2 | 13,700 | Construction and extraction | 47-2000 | Catalog row, not yet written; queued G20 |
| 6 | Industrial Maintenance and Millwright (`industrial-maintenance`) | 1 | 13,600 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written; queued G21 |
| 7 | Roofing (`roofing`) | 2 | 12,600 | Construction and extraction | 47-2000, 47-3000 | Catalog row, not yet written; queued G22 |
| 8 | Speech-Language Pathology (`speech-language-pathology`) | 2 | 12,500 | Healthcare practitioners and technical; Healthcare support | 29-1000, 31-9000 | Catalog row, not yet written; queued G23 |
| 9 | Water and Wastewater Treatment (`water-and-wastewater-treatment`) | 1 | 10,000 | Production | 51-8000 | New (proposed in coverage/new-ladders.csv; no catalog row); queued G24 |
| 10 | Sheet Metal (`sheet-metal`) | 1 | 9,800 | Construction and extraction | 47-2000 | Catalog row, not yet written; queued G25 |
| 11 | Drywall and Plastering (`drywall-and-plaster`) | 3 | 9,000 | Construction and extraction | 47-2000 | Catalog row, not yet written; queued G26 |
| 12 | Masonry (`masonry`) | 5 | 8,200 | Construction and extraction; Installation, maintenance and repair | 47-2000, 47-3000, 47-4000, 49-9000 | Catalog row, not yet written; queued G27 |
| 13 | Interior Design (`interior-design`) | 1 | 7,700 | Arts, design, entertainment, sports and media | 27-1000 | Catalog row, not yet written; queued G28 |
| 14 | Floral Design (`floral-design`) | 1 | 5,200 | Arts, design, entertainment, sports and media | 27-1000 | Catalog row, not yet written; queued G29 |
| 15 | Glazing (`glazing`) | 1 | 3,900 | Construction and extraction | 47-2000 | Catalog row, not yet written; queued G30 |
| 16 | Tile and Stone Setting (`tile-and-stone-setting`) | 1 | 3,300 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 17 | Structural Ironworking (`ironworking`) | 2 | 2,700 | Construction and extraction; Installation, maintenance and repair | 47-2000, 49-9000 | Catalog row, not yet written |
| 18 | Court Reporting and Captioning (`court-reporting`) | 1 | 1,800 | Arts, design, entertainment, sports and media | 27-3000 | New (proposed in coverage/new-ladders.csv; no catalog row) |
| 19 | Philosophy and Religious Studies (`philosophy-and-religious-studies`) | 1 | 1,800 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 20 | Composites Fabrication (`composites-fabrication`) | 1 | 1,700 | Production | 51-2000 | Catalog row, not yet written |
| 21 | Upholstery (`upholstery`) | 1 | 1,700 | Production | 51-6000 | Catalog row, not yet written |
| 22 | Energy Systems (`energy-systems`) | 6 | 1,400 | Management; Office and administrative support | 11-3000, 11-9000, 43-5000 | Catalog row, not yet written |
| 23 | Locksmithing (`locksmithing`) | 1 | 1,200 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written |
| 24 | Cultural Studies (`cultural-studies`) | 1 | 1,000 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 25 | Sociology and Anthropology (`sociology-and-anthropology`) | 1 | 1,000 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 26 | Marine Engineering and Naval Architecture (`marine-engineering`) | 1 | 900 | Transportation and material moving | 53-5000 | Catalog row, not yet written |
| 27 | Musical Instrument Making and Repair (`instrument-making-and-repair`) | 1 | 600 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written |
| 28 | Military Service and Leadership (`military-service`) | 18 | 0 | Military specific | 55-1000, 55-2000, 55-3000 | Catalog row, not yet written |
| 29 | Glassworking (`glassworking`) | 1 | 0 | Production | 51-9000 | Catalog row, not yet written |
| 30 | Wind Turbine Technology (`wind-turbine-technology`) | 1 | 0 | Management | 11-9000 | Catalog row, not yet written |
| | **Total** | **69** | **210,200** | | | |

Military Service and Leadership still has the most careers (18) but no BLS openings, as on 6 Dec. Wind Turbine Technology, Energy Systems and Glassworking carry little or no openings for the same reason as before (specialty codes whose figures belong to a broader occupation).

## 6 Dec 2026 analysis

### Short answer

Yes, but fewer than the page suggested. On 6 Dec 2026, 340 careers sat in "No ladder yet". 127 of them already had a live field ladder that prepares for them; the coverage file had not caught up as ladders went live. This change maps those 127 (list below). Thirteen more (Models, and twelve removed in independent review) name a live ladder that does not clearly prepare for them and stay unmapped. The other 200 careers need a field ladder that is not yet written. They group into 52 candidate field ladders; 47 already have a catalog row, and the first fifteen not yet claimed elsewhere unlock 110 careers and about 5,349,600 openings a year.

| | Careers |
|---|---:|
| In "No ladder yet" before this change | 340 |
| Mapping fixes: a live field ladder already prepares for them (mapped here) | 127 |
| Live ladder named, fit not clear (left for review) | 13 |
| Need a field ladder not yet written | 200 |

### Method

- **Who counts as "No ladder yet".** The same rule the /careers/ page uses: no ID in the row's `live_ladders` is a live field ladder.
- **Mapping fix.** The row's `planned_ladder` or `new_ladder` is now a live field ladder, or a live field ladder lists the career's O*NET code in its catalog row and clearly prepares for it. Fits are `direct` unless the ladder covers only part of the work (`partial`). Where a better live ladder exists than the one planned (for example Intelligence and National Security for Intelligence Analysts), it is listed first.
- **Candidate ladder.** Each remaining career is grouped under the ladder its coverage row names (`planned_ladder` or `new_ladder`). Job family is the SOC major group; minor groups are listed in the table.
- **Ranking.** By yearly openings across the careers a ladder unlocks, then by number of careers. O*NET specialty codes (any code not ending in .00) count as careers but add no openings, because `career-data.csv` repeats the parent occupation's figure for them; where two careers in one ladder carry the same BLS group figure, it is counted once. Openings count jobs, not young people's interest, and military occupations have no BLS projection, so Military Service ranks low on openings despite 18 careers.

### Candidate field ladders, ranked

| Rank | Candidate ladder | Careers unlocked | Openings a year | Job family (SOC major group) | SOC minor groups | Catalog row |
|---:|---|---:|---:|---|---|---|
| 1 | Food and Beverage Service (`food-and-beverage-service`) | 5 | 1,501,700 | Food preparation and serving | 35-3000, 35-9000 | New (proposed in coverage/new-ladders.csv; no catalog row) |
| 2 | Supply Chain and Logistics (`supply-chain-and-logistics`) | 21 | 1,019,800 | Management; Business and financial operations; Office and administrative support; Transportation and material moving | 11-3000, 13-1000, 43-5000, 53-6000, 53-7000 | Catalog row, not yet written |
| 3 | Retail and Customer Service (`retail-and-customer-service`) | 3 | 827,200 | Sales; Office and administrative support; Transportation and material moving | 41-2000, 43-4000, 53-6000 | Catalog row, not yet written |
| 4 | Office Administration (`office-administration`) | 13 | 629,600 | Office and administrative support | 43-2000, 43-4000, 43-6000, 43-9000 | Catalog row, not yet written |
| 5 | Ground Transportation Operations (`ground-transportation-operations`) | 8 | 507,600 | Transportation and material moving | 53-3000 | Catalog row exists as a live skill ladder; a field ladder is new |
| 6 | Manufacturing Technology (`manufacturing-technology`) | 18 | 233,600 | Management; Production | 11-3000, 51-2000, 51-4000, 51-9000 | Catalog row, not yet written |
| 7 | Medical Assisting (`medical-assisting`) | 2 | 127,700 | Healthcare support | 31-9000 | Catalog row, not yet written |
| 8 | Heavy Equipment Operation (`heavy-equipment-operation`) | 10 | 126,500 | Construction and extraction; Transportation and material moving | 47-2000, 47-4000, 47-5000, 53-7000 | Catalog row, not yet written |
| 9 | Human Resources (`human-resources`) | 9 | 118,000 | Management; Business and financial operations; Office and administrative support | 11-3000, 13-1000, 43-4000 | Catalog row, not yet written |
| 10 | Hospitality and Food Service Management (`hospitality-management`) | 5 | 56,000 | Management; Personal care and service; Office and administrative support; Transportation and material moving | 11-9000, 39-6000, 43-4000, 53-6000 | Catalog row, not yet written |
| 11 | Pharmacy (`pharmacy`) | 2 | 49,800 | Healthcare practitioners and technical; Healthcare support | 29-2000, 31-9000 | Catalog row, not yet written |
| 12 | Religious Ministry (`religious-ministry`) | 3 | 44,300 | Community and social service | 21-2000 | Catalog row; already queued (unpaid callings U5) |
| 13 | Painting and Finishing (trade) (`painting-and-finishing`) | 5 | 41,800 | Construction and extraction; Production | 47-2000, 47-3000, 51-9000 | Catalog row, not yet written |
| 14 | Insurance and Risk (`insurance-and-risk`) | 2 | 38,400 | Business and financial operations; Office and administrative support | 13-1000, 43-9000 | Catalog row, not yet written |
| 15 | Real Estate (`real-estate`) | 1 | 36,900 | Management | 11-9000 | Catalog row, not yet written |
| 16 | Physical and Occupational Therapy (`physical-therapy-and-rehabilitation`) | 6 | 35,000 | Healthcare practitioners and technical; Healthcare support | 29-1000, 31-2000 | Catalog row, not yet written |
| 17 | Butchery and Meat Cutting (`butchery`) | 2 | 24,700 | Production | 51-3000 | Catalog row, not yet written |
| 18 | Library Science (`library-science`) | 3 | 23,700 | Educational instruction and library | 25-1000, 25-4000 | Catalog row, not yet written |
| 19 | Medical Imaging (`medical-imaging`) | 4 | 22,100 | Healthcare practitioners and technical | 29-2000 | Catalog row, not yet written |
| 20 | Printing and Bookbinding (`printing-and-bookbinding`) | 2 | 14,400 | Production | 51-5000 | Catalog row, not yet written |
| 21 | Concrete Finishing (`concrete-finishing`) | 2 | 13,700 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 22 | Industrial Maintenance and Millwright (`industrial-maintenance`) | 1 | 13,600 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written |
| 23 | Roofing (`roofing`) | 2 | 12,600 | Construction and extraction | 47-2000, 47-3000 | Catalog row, not yet written |
| 24 | Speech-Language Pathology (`speech-language-pathology`) | 2 | 12,500 | Healthcare practitioners and technical; Healthcare support | 29-1000, 31-9000 | Catalog row, not yet written |
| 25 | Funeral Service (`funeral-service`) | 5 | 12,200 | Management; Personal care and service | 11-9000, 39-4000 | No catalog row yet; reserved in ops/parallel-200/wave3-batch-05.md |
| 26 | Water and Wastewater Treatment (`water-and-wastewater-treatment`) | 1 | 10,000 | Production | 51-8000 | New (proposed in coverage/new-ladders.csv; no catalog row) |
| 27 | Sheet Metal (`sheet-metal`) | 1 | 9,800 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 28 | Drywall and Plastering (`drywall-and-plaster`) | 3 | 9,000 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 29 | Masonry (`masonry`) | 5 | 8,200 | Construction and extraction; Installation, maintenance and repair | 47-2000, 47-3000, 47-4000, 49-9000 | Catalog row, not yet written |
| 30 | Interior Design (`interior-design`) | 1 | 7,700 | Arts, design, entertainment, sports and media | 27-1000 | Catalog row, not yet written |
| 31 | Rail Operations (`rail-operations`) | 6 | 7,200 | Transportation and material moving | 53-4000 | Catalog row; reserved in ops/parallel-200/wave3-batch-03.md |
| 32 | Process and Plant Operations (`process-plant-operations`) | 4 | 6,200 | Production; Transportation and material moving | 51-8000, 53-7000 | Catalog row; reserved in ops/parallel-200/wave3-batch-09.md |
| 33 | Floral Design (`floral-design`) | 1 | 5,200 | Arts, design, entertainment, sports and media | 27-1000 | Catalog row, not yet written |
| 34 | Glazing (`glazing`) | 1 | 3,900 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 35 | Tile and Stone Setting (`tile-and-stone-setting`) | 1 | 3,300 | Construction and extraction | 47-2000 | Catalog row, not yet written |
| 36 | Structural Ironworking (`ironworking`) | 2 | 2,700 | Construction and extraction; Installation, maintenance and repair | 47-2000, 49-9000 | Catalog row, not yet written |
| 37 | Plastics and Rubber Processing (`plastics-and-rubber-processing`) | 1 | 1,900 | Production | 51-9000 | No catalog row yet; reserved in ops/parallel-200/wave3-batch-05.md |
| 38 | Philosophy and Religious Studies (`philosophy-and-religious-studies`) | 1 | 1,800 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 39 | Court Reporting and Captioning (`court-reporting`) | 1 | 1,800 | Arts, design, entertainment, sports and media | 27-3000 | New (proposed in coverage/new-ladders.csv; no catalog row) |
| 40 | Composites Fabrication (`composites-fabrication`) | 1 | 1,700 | Production | 51-2000 | Catalog row, not yet written |
| 41 | Upholstery (`upholstery`) | 1 | 1,700 | Production | 51-6000 | Catalog row, not yet written |
| 42 | Energy Systems (`energy-systems`) | 6 | 1,400 | Management; Office and administrative support | 11-3000, 11-9000, 43-5000 | Catalog row, not yet written |
| 43 | Locksmithing (`locksmithing`) | 1 | 1,200 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written |
| 44 | Cultural Studies (`cultural-studies`) | 1 | 1,000 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 45 | Sociology and Anthropology (`sociology-and-anthropology`) | 1 | 1,000 | Educational instruction and library | 25-1000 | Catalog row, not yet written |
| 46 | Marine Engineering and Naval Architecture (`marine-engineering`) | 1 | 900 | Transportation and material moving | 53-5000 | Catalog row, not yet written |
| 47 | Musical Instrument Making and Repair (`instrument-making-and-repair`) | 1 | 600 | Installation, maintenance and repair | 49-9000 | Catalog row, not yet written |
| 48 | Leather and Footwear Production (`leather-and-footwear`) | 1 | 400 | Production | 51-6000 | Catalog row; reserved in ops/parallel-200/wave3-batch-09.md |
| 49 | Commercial Maritime Operations (`maritime-operations`) | 1 | 300 | Transportation and material moving | 53-6000 | Catalog row; reserved in ops/parallel-200/wave3-batch-09.md |
| 50 | Military Service and Leadership (`military-service`) | 18 | 0 | Military specific | 55-1000, 55-2000, 55-3000 | Catalog row, not yet written |
| 51 | Wind Turbine Technology (`wind-turbine-technology`) | 1 | 0 | Management | 11-9000 | Catalog row, not yet written |
| 52 | Glassworking (`glassworking`) | 1 | 0 | Production | 51-9000 | Catalog row, not yet written |
| | **Total** | **200** | **5,632,300** | | | |

Notes on the ranking:

- **Food and Beverage Service** has the most openings of any gap (fast food and counter workers, waiters, hosts). The catalog has Hospitality and Food Service Management (`hospitality-management`), which covers managing the work; the Catalog thread may decide to widen it instead of adding a new field.
- **Ground Transportation Operations** is live as a skill ladder (it counts toward Occupational Safety), so truck, bus and delivery drivers still have no field ladder. Either promote it or add a field parent; that is a Catalog & Taxonomy decision.
- **Wind Turbine Technology and Energy Systems** carry no openings here because their careers are O*NET specialty codes whose figures belong to "Managers, All Other" and "Industrial Production Managers". The careers are real; the openings figure is not theirs alone.
- Six candidates (Funeral Service, Rail Operations, Process and Plant Operations, Plastics and Rubber Processing, Leather and Footwear, Commercial Maritime Operations) are already reserved for wave-three parallel drafting and are not queued again.

### Careers unlocked by each candidate

- **Food and Beverage Service**: Fast Food and Counter Workers; Waiters and Waitresses; Hosts and Hostesses, Restaurant, Lounge, and Coffee Shop; Dining Room and Cafeteria Attendants and Bartender Helpers; Food Servers, Nonrestaurant.
- **Supply Chain and Logistics**: Stockers and Order Fillers; Laborers and Freight, Stock, and Material Movers, Hand; Packers and Packagers, Hand; Shipping, Receiving, and Inventory Clerks; Customs Brokers; Production, Planning, and Expediting Clerks; Logisticians; Logistics Engineers; Logistics Analysts; Transportation, Storage, and Distribution Managers; Supply Chain Managers; Dispatchers, Except Police, Fire, and Ambulance; Cargo and Freight Agents; Freight Forwarders; Purchasing Managers; Weighers, Measurers, Checkers, and Samplers, Recordkeeping; Machine Feeders and Offbearers; Material Moving Workers, All Other; Conveyor Operators and Tenders; Transportation Workers, All Other; Tank Car, Truck, and Ship Loaders.
- **Retail and Customer Service**: Cashiers; Customer Service Representatives; Parking Attendants.
- **Office Administration**: Office Clerks, General; Secretaries and Administrative Assistants, Except Legal, Medical, and Executive; Receptionists and Information Clerks; Executive Secretaries and Executive Administrative Assistants; Office and Administrative Support Workers, All Other; Legal Secretaries and Administrative Assistants; Interviewers, Except Eligibility and Loan; Data Entry Keyers; Mail Clerks and Mail Machine Operators, Except Postal Service; Switchboard Operators, Including Answering Service; Office Machine Operators, Except Computer; Telephone Operators; Communications Equipment Operators, All Other.
- **Ground Transportation Operations**: Heavy and Tractor-Trailer Truck Drivers; Light Truck Drivers; Bus Drivers, School; Driver/Sales Workers; Shuttle Drivers and Chauffeurs; Bus Drivers, Transit and Intercity; Taxi Drivers; Motor Vehicle Operators, All Other.
- **Manufacturing Technology**: Team Assemblers; Assemblers and Fabricators, All Other; Production Workers, All Other; Helpers--Production Workers; Industrial Production Managers; Mixing and Blending Machine Setters, Operators, and Tenders; Cutting and Slicing Machine Setters, Operators, and Tenders; Extruding, Forming, Pressing, and Compacting Machine Setters, Operators, and Tenders; Crushing, Grinding, and Polishing Machine Setters, Operators, and Tenders; Furnace, Kiln, Oven, Drier, and Kettle Operators and Tenders; Cleaning, Washing, and Metal Pickling Equipment Operators and Tenders; Metal Workers and Plastic Workers, All Other; Adhesive Bonding Machine Operators and Tenders; Cooling and Freezing Equipment Operators and Tenders; Etchers and Engravers; Grinding and Polishing Workers, Hand; Cutters and Trimmers, Hand; Timing Device Assemblers and Adjusters.
- **Medical Assisting**: Medical Assistants; Phlebotomists.
- **Heavy Equipment Operation**: Industrial Truck and Tractor Operators; Operating Engineers and Other Construction Equipment Operators; Highway Maintenance Workers; Crane and Tower Operators; Paving, Surfacing, and Tamping Equipment Operators; Excavating and Loading Machine and Dragline Operators, Surface Mining; Rail-Track Laying and Maintenance Equipment Operators; Hoist and Winch Operators; Pile Driver Operators; Dredge Operators.
- **Human Resources**: Human Resources Specialists; Equal Opportunity Representatives and Officers; Human Resources Managers; Compensation, Benefits, and Job Analysis Specialists; Human Resources Assistants, Except Payroll and Timekeeping; Labor Relations Specialists; Training and Development Managers; Compensation and Benefits Managers; Farm Labor Contractors.
- **Hospitality and Food Service Management**: Hotel, Motel, and Resort Desk Clerks; Concierges; Lodging Managers; Passenger Attendants; Baggage Porters and Bellhops.
- **Pharmacy**: Pharmacy Technicians; Pharmacy Aides.
- **Religious Ministry**: Clergy; Directors, Religious Activities and Education; Religious Workers, All Other.
- **Painting and Finishing (trade)**: Painters, Construction and Maintenance; Coating, Painting, and Spraying Machine Setters, Operators, and Tenders; Helpers--Painters, Paperhangers, Plasterers, and Stucco Masons; Painting, Coating, and Decorating Workers; Paperhangers.
- **Insurance and Risk**: Claims Adjusters, Examiners, and Investigators; Insurance Claims and Policy Processing Clerks.
- **Real Estate**: Property, Real Estate, and Community Association Managers.
- **Physical and Occupational Therapy**: Physical Therapist Assistants; Low Vision Therapists, Orientation and Mobility Specialists, and Vision Rehabilitation Therapists; Occupational Therapy Assistants; Physical Therapist Aides; Recreational Therapists; Occupational Therapy Aides.
- **Butchery and Meat Cutting**: Meat, Poultry, and Fish Cutters and Trimmers; Slaughterers and Meat Packers.
- **Library Science**: Librarians and Media Collections Specialists; Library Technicians; Library Science Teachers, Postsecondary.
- **Medical Imaging**: Radiologic Technologists and Technicians; Diagnostic Medical Sonographers; Magnetic Resonance Imaging Technologists; Nuclear Medicine Technologists.
- **Printing and Bookbinding**: Printing Press Operators; Print Binding and Finishing Workers.
- **Concrete Finishing**: Cement Masons and Concrete Finishers; Terrazzo Workers and Finishers.
- **Industrial Maintenance and Millwright**: Helpers--Installation, Maintenance, and Repair Workers.
- **Roofing**: Roofers; Helpers--Roofers.
- **Speech-Language Pathology**: Speech-Language Pathology Assistants; Speech-Language Pathologists.
- **Funeral Service**: Funeral Attendants; Morticians, Undertakers, and Funeral Arrangers; Funeral Home Managers; Embalmers; Crematory Operators.
- **Water and Wastewater Treatment**: Water and Wastewater Treatment Plant and System Operators.
- **Sheet Metal**: Sheet Metal Workers.
- **Drywall and Plastering**: Drywall and Ceiling Tile Installers; Plasterers and Stucco Masons; Tapers.
- **Masonry**: Brickmasons and Blockmasons; Segmental Pavers; Helpers--Brickmasons, Blockmasons, Stonemasons, and Tile and Marble Setters; Stonemasons; Refractory Materials Repairers, Except Brickmasons.
- **Interior Design**: Interior Designers.
- **Rail Operations**: Railroad Conductors and Yardmasters; Locomotive Engineers; Railroad Brake, Signal, and Switch Operators and Locomotive Firers; Subway and Streetcar Operators; Rail Yard Engineers, Dinkey Operators, and Hostlers; Rail Transportation Workers, All Other.
- **Process and Plant Operations**: Stationary Engineers and Boiler Operators; Wellhead Pumpers; Pump Operators, Except Wellhead Pumpers; Gas Compressor and Gas Pumping Station Operators.
- **Floral Design**: Floral Designers.
- **Glazing**: Glaziers.
- **Tile and Stone Setting**: Tile and Stone Setters.
- **Structural Ironworking**: Riggers; Reinforcing Iron and Rebar Workers.
- **Plastics and Rubber Processing**: Tire Builders.
- **Philosophy and Religious Studies**: Philosophy and Religion Teachers, Postsecondary.
- **Court Reporting and Captioning**: Court Reporters and Simultaneous Captioners.
- **Composites Fabrication**: Fiberglass Laminators and Fabricators.
- **Upholstery**: Upholsterers.
- **Energy Systems**: Wind Energy Development Managers; Geothermal Production Managers; Biofuels Production Managers; Biomass Power Plant Managers; Hydroelectric Production Managers; Meter Readers, Utilities.
- **Locksmithing**: Locksmiths and Safe Repairers.
- **Cultural Studies**: Area, Ethnic, and Cultural Studies Teachers, Postsecondary.
- **Sociology and Anthropology**: Sociology Teachers, Postsecondary.
- **Marine Engineering and Naval Architecture**: Ship Engineers.
- **Musical Instrument Making and Repair**: Musical Instrument Repairers and Tuners.
- **Leather and Footwear Production**: Shoe Machine Operators and Tenders.
- **Commercial Maritime Operations**: Bridge and Lock Tenders.
- **Military Service and Leadership**: Aircraft Launch and Recovery Officers; Armored Assault Vehicle Officers; Artillery and Missile Officers; Command and Control Center Officers; Infantry Officers; Special Forces Officers; Military Officer Special and Tactical Operations Leaders, All Other; First-Line Supervisors of Air Crew Members; First-Line Supervisors of Weapons Specialists/Crew Members; First-Line Supervisors of All Other Tactical Operations Specialists; Air Crew Members; Aircraft Launch and Recovery Specialists; Armored Assault Vehicle Crew Members; Artillery and Missile Crew Members; Command and Control Center Specialists; Infantry; Special Forces; Military Enlisted Tactical Operations and Air/Weapons Specialists and Crew Members, All Other.
- **Wind Turbine Technology**: Wind Energy Operations Managers.
- **Glassworking**: Glass Blowers, Molders, Benders, and Finishers.

### Mapping fixes made in this change (127)

Each moves from "No ladder yet" to the field ladder named, and gets a generated draft career page.

| O*NET-SOC | Career | Was waiting for | Now mapped to | Fit |
|---|---|---|---|---|
| 11-2011.00 | Advertising and Promotions Managers | `marketing` | `marketing` | direct |
| 11-2021.00 | Marketing Managers | `marketing` | `marketing` | direct |
| 11-3013.00 | Facilities Managers | `management` | `building-maintenance-and-services`, `management` | direct |
| 11-3051.01 | Quality Control Systems Managers | `quality-and-inspection` | `quality-and-inspection` | direct |
| 11-9071.00 | Gambling Managers | `hospitality-management` | `gaming-and-recreation-operations` | direct |
| 11-9072.00 | Entertainment and Recreation Managers, Except Gambling | `hospitality-management` | `tourism-recreation-and-sport-management` | direct |
| 11-9111.00 | Medical and Health Services Managers | `public-health` | `health-administration` | direct |
| 11-9131.00 | Postmasters and Mail Superintendents | `postal-and-courier-services` | `postal-and-courier-services` | direct |
| 11-9199.02 | Compliance Managers | `law` | `law` | partial |
| 11-9199.08 | Loss Prevention Managers | `security-management` | `security-management` | partial |
| 13-1011.00 | Agents and Business Managers of Artists, Performers, and Athletes | `tourism-recreation-and-sport-management` | `arts-and-entertainment-management`, `tourism-recreation-and-sport-management` | direct |
| 13-1041.00 | Compliance Officers | `law` | `law` | partial |
| 23-1012.00 | Judicial Law Clerks | `law` | `law` | direct |
| 23-2011.00 | Paralegals and Legal Assistants | `law` | `law` | direct |
| 23-2099.00 | Legal Support Workers, All Other | `law` | `law` | direct |
| 25-1064.00 | Geography Teachers, Postsecondary | `geography` | `geography` | direct |
| 25-1111.00 | Criminal Justice and Law Enforcement Teachers, Postsecondary | `law-enforcement` | `criminal-justice-and-corrections`, `law-enforcement` | direct |
| 25-1112.00 | Law Teachers, Postsecondary | `law` | `law` | direct |
| 29-2072.00 | Medical Records Specialists | `allied-health-technology` | `health-informatics`, `health-administration` | direct |
| 29-2081.00 | Opticians, Dispensing | `optometry-and-vision-care` | `optometry-and-vision-care` | direct |
| 29-2099.01 | Neurodiagnostic Technologists | `allied-health-technology` | `allied-health-technology` | direct |
| 29-2099.08 | Patient Representatives | `allied-health-technology` | `health-administration` | direct |
| 29-9021.00 | Health Information Technologists and Medical Registrars | `allied-health-technology` | `health-informatics`, `health-administration` | direct |
| 31-9093.00 | Medical Equipment Preparers | `allied-health-technology` | `allied-health-technology` | direct |
| 31-9094.00 | Medical Transcriptionists | `allied-health-technology` | `health-administration`, `health-informatics` | direct |
| 33-1011.00 | First-Line Supervisors of Correctional Officers | `law-enforcement` | `criminal-justice-and-corrections`, `law-enforcement` | direct |
| 33-1012.00 | First-Line Supervisors of Police and Detectives | `law-enforcement` | `law-enforcement` | direct |
| 33-1021.00 | First-Line Supervisors of Firefighting and Prevention Workers | `firefighting` | `firefighting` | direct |
| 33-1091.00 | First-Line Supervisors of Security Workers | `security-management` | `security-management` | direct |
| 33-1099.00 | First-Line Supervisors of Protective Service Workers, All Other | `law-enforcement` | `law-enforcement` | direct |
| 33-2021.00 | Fire Inspectors and Investigators | `firefighting` | `firefighting` | direct |
| 33-3011.00 | Bailiffs | `law-enforcement` | `law-enforcement` | direct |
| 33-3012.00 | Correctional Officers and Jailers | `law-enforcement` | `criminal-justice-and-corrections`, `law-enforcement` | direct |
| 33-3021.00 | Detectives and Criminal Investigators | `law-enforcement` | `law-enforcement` | direct |
| 33-3021.02 | Police Identification and Records Officers | `law-enforcement` | `law-enforcement` | direct |
| 33-3021.06 | Intelligence Analysts | `law-enforcement` | `intelligence-and-national-security`, `law-enforcement` | direct |
| 33-3041.00 | Parking Enforcement Workers | `law-enforcement` | `law-enforcement` | direct |
| 33-3051.00 | Police and Sheriff's Patrol Officers | `law-enforcement` | `law-enforcement` | direct |
| 33-3051.04 | Customs and Border Protection Officers | `law-enforcement` | `law-enforcement` | direct |
| 33-3052.00 | Transit and Railroad Police | `law-enforcement` | `law-enforcement` | direct |
| 33-9021.00 | Private Detectives and Investigators | `law-enforcement` | `law-enforcement` | direct |
| 33-9031.00 | Gambling Surveillance Officers and Gambling Investigators | `security-management` | `security-management` | direct |
| 33-9032.00 | Security Guards | `security-management` | `security-management` | direct |
| 33-9093.00 | Transportation Security Screeners | `security-management` | `security-management` | direct |
| 33-9099.00 | Protective Service Workers, All Other | `law-enforcement` | `law-enforcement` | direct |
| 33-9099.02 | Retail Loss Prevention Specialists | `security-management` | `security-management` | direct |
| 37-1011.00 | First-Line Supervisors of Housekeeping and Janitorial Workers | `building-maintenance-and-services` | `building-maintenance-and-services` | direct |
| 37-2011.00 | Janitors and Cleaners, Except Maids and Housekeeping Cleaners | `building-maintenance-and-services` | `building-maintenance-and-services` | direct |
| 37-2012.00 | Maids and Housekeeping Cleaners | `building-maintenance-and-services` | `building-maintenance-and-services` | direct |
| 37-2019.00 | Building Cleaning Workers, All Other | `building-maintenance-and-services` | `building-maintenance-and-services` | direct |
| 39-1013.00 | First-Line Supervisors of Gambling Services Workers | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-1014.00 | First-Line Supervisors of Entertainment and Recreation Workers, Except Gambling Services | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-1022.00 | First-Line Supervisors of Personal Service Workers | `cosmetology` | `cosmetology`, `personal-and-household-services` | partial |
| 39-3011.00 | Gambling Dealers | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3012.00 | Gambling and Sports Book Writers and Runners | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3019.00 | Gambling Service Workers, All Other | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3031.00 | Ushers, Lobby Attendants, and Ticket Takers | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3091.00 | Amusement and Recreation Attendants | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3093.00 | Locker Room, Coatroom, and Dressing Room Attendants | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-3099.00 | Entertainment Attendants and Related Workers, All Other | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 39-5011.00 | Barbers | `cosmetology` | `cosmetology` | direct |
| 39-5012.00 | Hairdressers, Hairstylists, and Cosmetologists | `cosmetology` | `cosmetology` | direct |
| 39-5093.00 | Shampooers | `cosmetology` | `cosmetology` | direct |
| 39-9099.00 | Personal Care and Service Workers, All Other | `personal-and-household-services` | `personal-and-household-services` | direct |
| 41-2012.00 | Gambling Change Persons and Booth Cashiers | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 43-3041.00 | Gambling Cage Workers | `gaming-and-recreation-operations` | `gaming-and-recreation-operations` | direct |
| 43-4181.00 | Reservation and Transportation Ticket Agents and Travel Clerks | `tourism-recreation-and-sport-management` | `tourism-recreation-and-sport-management` | direct |
| 43-5021.00 | Couriers and Messengers | `postal-and-courier-services` | `postal-and-courier-services` | direct |
| 43-5051.00 | Postal Service Clerks | `postal-and-courier-services` | `postal-and-courier-services` | direct |
| 43-5052.00 | Postal Service Mail Carriers | `postal-and-courier-services` | `postal-and-courier-services` | direct |
| 43-5053.00 | Postal Service Mail Sorters, Processors, and Processing Machine Operators | `postal-and-courier-services` | `postal-and-courier-services` | direct |
| 43-6013.00 | Medical Secretaries and Administrative Assistants | `medical-assisting` | `health-administration` | direct |
| 47-2131.00 | Insulation Workers, Floor, Ceiling, and Wall | `flooring-and-insulation` | `flooring-and-insulation` | direct |
| 47-5011.00 | Derrick Operators, Oil and Gas | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5012.00 | Rotary Drill Operators, Oil and Gas | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5013.00 | Service Unit Operators, Oil and Gas | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5023.00 | Earth Drillers, Except Oil and Gas | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5032.00 | Explosives Workers, Ordnance Handling Experts, and Blasters | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5041.00 | Continuous Mining Machine Operators | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5043.00 | Roof Bolters, Mining | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5044.00 | Loading and Moving Machine Operators, Underground Mining | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5049.00 | Underground Mining Machine Operators, All Other | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5051.00 | Rock Splitters, Quarry | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5071.00 | Roustabouts, Oil and Gas | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5081.00 | Helpers--Extraction Workers | `mining-and-extraction` | `mining-and-extraction` | direct |
| 47-5099.00 | Extraction Workers, All Other | `mining-and-extraction` | `mining-and-extraction` | direct |
| 49-9064.00 | Watch and Clock Repairers | `precision-instruments-and-horology` | `precision-instruments-and-horology` | direct |
| 51-2011.00 | Aircraft Structure, Surfaces, Rigging, and Systems Assemblers | `aviation-maintenance` | `aviation-maintenance` | partial |
| 51-4021.00 | Extruding and Drawing Machine Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4022.00 | Forging Machine Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4023.00 | Rolling Machine Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4041.00 | Machinists | `machining` | `machining` | direct |
| 51-4051.00 | Metal-Refining Furnace Operators and Tenders | `metal-production` | `metal-production` | direct |
| 51-4052.00 | Pourers and Casters, Metal | `metal-production` | `metal-production` | direct |
| 51-4071.00 | Foundry Mold and Coremakers | `metal-production` | `metal-production` | direct |
| 51-4072.00 | Molding, Coremaking, and Casting Machine Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4111.00 | Tool and Die Makers | `machining` | `machining` | direct |
| 51-4191.00 | Heat Treating Equipment Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4192.00 | Layout Workers, Metal and Plastic | `machining` | `machining` | direct |
| 51-4193.00 | Plating Machine Setters, Operators, and Tenders, Metal and Plastic | `metal-production` | `metal-production` | direct |
| 51-4194.00 | Tool Grinders, Filers, and Sharpeners | `machining` | `machining` | direct |
| 51-6011.00 | Laundry and Dry-Cleaning Workers | `building-maintenance-and-services` | `personal-and-household-services` | direct |
| 51-6021.00 | Pressers, Textile, Garment, and Related Materials | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6061.00 | Textile Bleaching and Dyeing Machine Operators and Tenders | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6062.00 | Textile Cutting Machine Setters, Operators, and Tenders | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6063.00 | Textile Knitting and Weaving Machine Setters, Operators, and Tenders | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6064.00 | Textile Winding, Twisting, and Drawing Out Machine Setters, Operators, and Tenders | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6091.00 | Extruding and Forming Machine Setters, Operators, and Tenders, Synthetic and Glass Fibers | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-6099.00 | Textile, Apparel, and Furnishings Workers, All Other | `textile-and-apparel-manufacturing` | `textile-and-apparel-manufacturing` | direct |
| 51-9061.00 | Inspectors, Testers, Sorters, Samplers, and Weighers | `quality-and-inspection` | `quality-and-inspection` | direct |
| 51-9071.00 | Jewelers and Precious Stone and Metal Workers | `jewelry-making` | `jewelry-making` | direct |
| 51-9071.06 | Gem and Diamond Workers | `jewelry-making` | `jewelry-making` | direct |
| 51-9081.00 | Dental Laboratory Technicians | `dental-and-optical-technology` | `dental-and-optical-technology` | direct |
| 51-9082.00 | Medical Appliance Technicians | `dental-and-optical-technology` | `prosthetics-and-orthotics`, `dental-and-optical-technology` | direct |
| 51-9083.00 | Ophthalmic Laboratory Technicians | `dental-and-optical-technology` | `dental-and-optical-technology` | direct |
| 51-9111.00 | Packaging and Filling Machine Operators and Tenders | `manufacturing-technology` | `paper-and-packaging` | partial |
| 51-9196.00 | Paper Goods Machine Setters, Operators, and Tenders | `paper-and-packaging` | `paper-and-packaging` | direct |
| 53-1042.01 | Recycling Coordinators | `waste-and-hazardous-materials` | `waste-and-hazardous-materials` | direct |
| 53-2021.00 | Air Traffic Controllers | `air-transport-operations` | `air-transport-operations` | direct |
| 53-2022.00 | Airfield Operations Specialists | `air-transport-operations` | `air-transport-operations` | direct |
| 53-2031.00 | Flight Attendants | `air-transport-operations` | `air-transport-operations` | direct |
| 53-6032.00 | Aircraft Service Attendants | `air-transport-operations` | `air-transport-operations` | direct |
| 53-6051.00 | Transportation Inspectors | `quality-and-inspection` | `quality-and-inspection` | partial |
| 53-6051.01 | Aviation Inspectors | `aviation-maintenance` | `aviation-maintenance` | direct |
| 53-6051.07 | Transportation Vehicle, Equipment and Systems Inspectors, Except Aviation | `quality-and-inspection` | `quality-and-inspection` | partial |
| 53-7062.04 | Recycling and Reclamation Workers | `waste-and-hazardous-materials` | `waste-and-hazardous-materials` | direct |
| 53-7081.00 | Refuse and Recyclable Material Collectors | `waste-and-hazardous-materials` | `waste-and-hazardous-materials` | direct |

### Left for review

- **Models (41-9012.00).** The coverage row names Circus, Variety and Stunt Performance, which is live, but that ladder does not clearly prepare for modeling. It stays in "No ladder yet" until Catalog & Taxonomy picks a path (a fashion, theater or digital content ladder, or none).
- **Removed in independent review (6 Dec 2026), twelve careers.** The draft mapped these to a live ladder whose upper rungs do not lead to the career. Each row in `soc-coverage.csv` now carries a review note and no ladder; Catalog & Taxonomy should name a candidate for each and rank it with the list above. Yearly openings are BLS figures from `career-data.csv` (specialty codes add none).
  - Skincare Specialists (39-5094.00, 14,200) and Spa Managers (11-9179.02): Cosmetology names skin care as out of its scope and points to an esthetics ladder not yet drafted.
  - Manicurists and Pedicurists (39-5092.00, 21,900): Cosmetology leaves nail work to the Nail Art skill ladder; a nail technology field ladder would be needed.
  - Personal Service Managers, All Other (11-9179.00, 2,000): Cosmetology ends at master stylist, not service management.
  - Hearing Aid Specialists (29-2092.00, 900): Optometry and Vision Care covers sight only; hearing care needs its own ladder.
  - Regulatory Affairs Specialists (13-1041.07), Regulatory Affairs Managers (11-9199.01) and Government Property Inspectors and Investigators (13-1041.04): Law leads to practising law, not product regulation or government inspection. Compliance Officers and Compliance Managers stay mapped to Law as partial.
  - Coroners (13-1041.06): Forensic Science leads to laboratory examination, not medicolegal death investigation.
  - Crossing Guards and Flaggers (33-9091.00, 17,300): Security Management does not lead to traffic control.
  - Cleaners of Vehicles and Equipment (53-7061.00, 51,500): Building Maintenance and Services leads to facility management, not vehicle care; the Car Washing and Detailing skill ladder covers part. As its own candidate it would rank 11th on openings, so Catalog & Taxonomy should decide its home before the queue is next reordered.
  - Stone Cutters and Carvers, Manufacturing (51-9195.03, 5,100): Sculpture leads to an art practice, not production stone fabrication.
- **Better ladders chosen in review.** Facilities Managers now map first to Building Maintenance and Services, whose master level is a facility manager; medical records, health information and transcription careers map to Health Informatics and Health Administration rather than Allied Health Technology; Patient Representatives to Health Administration; Laundry and Dry-Cleaning Workers to Personal and Household Services, which covers garment care; Agents and Business Managers of Artists, Performers, and Athletes first to Arts and Entertainment Management. Transportation inspectors are `partial` on Quality and Inspection, which centres on product quality.
- **Openings corrected in review.** Manufacturing Technology counted Cooling and Freezing Equipment Operators and Etchers and Engravers (800 each) once, as if they shared a BLS figure; they are separate occupations with their own wages and outlook, so the figure is 233,600, not 232,800, and the total 5,632,300. The ranking does not change.

### Not changed

- `catalog/coverage/README.md` summary counts and `gaps.csv` / `GAPS.md` were written before many ladders went live and are not regenerated here; the weekly catalog refresh should rebuild them from `soc-coverage.csv`.
