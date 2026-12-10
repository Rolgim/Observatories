/* English text for the observatory sheets and clickable parts (applied over src/data-tele.js by src/i18n.js). */
var EN_TELE = {
  hubble:{
    agency:'NASA / ESA', launch:'Launched 24 April 1990, Space Shuttle Discovery (STS-31)',
    sub:'Low Earth orbit, ultraviolet, visible, near infrared', src:'Model: NASA VTAD (public domain), via Gaia Sky',
    cmp:{ tag:'13.2 m', dim:'13.2 m long' },
    desc:"The first of NASA's Great Observatories, Hubble has circled the Earth since 1990. Five Space Shuttle missions repaired and upgraded it in orbit: almost all of its current instruments date from those visits. Its silver tube houses a Ritchey-Chrétien telescope and a bay of replaceable instruments.",
    sourceNote:"Model created by NASA Visualization Technology Applications and Development (VTAD), distributed with Gaia Sky. The original file is split by texture; it has been re-cut here into physical parts so that a click picks the right piece.",
refs:{ gyro:'NASA to Change How It Points Hubble Space Telescope (release 2024-023, 4 June 2024)', reg:'Hubble\'s orbit is decaying (25 February 2026)' },
    sections:[
      { title:'Spacecraft', rows:[['Length','13.2 m'],['Maximum diameter','4.3 m'],['Mass','≈ 10,800 kg at launch · ≈ 12,200 kg after the last servicing mission'],['Servicing missions','5 (1993, 1997, 1999, 2002, 2009)'],['Pointing','on 1 gyroscope since June 2024; 3 of the 6 still working']] },
      { title:'Optics', rows:[['Design','Ritchey-Chrétien'],['Primary mirror','2.4 m · 828 kg'],['Secondary mirror','0.3 m · 12.4 kg'],['Focal length','57.6 m'],['Focal ratio','f/24'],['Pointing accuracy','0.007″']] },
      { title:'Active instruments', rows:[['WFC3','wide-field camera, ultraviolet to near infrared'],['ACS','survey camera'],['STIS','imaging spectrograph'],['COS','ultraviolet spectrograph'],['FGS','fine guidance sensors']] },
      { title:'Orbit', rows:[['Altitude','≈ 480 km'],['Trend','below 500 km in 2026 and falling; re-entry possible from 2028 without a reboost'],['Inclination','28.5°'],['Period','≈ 95 min'],['Speed','≈ 27,000 km/h']] },
      { title:'Power and data', rows:[['Solar arrays','2 panels of 7.54 × 2.44 m, gallium arsenide'],['Power','≈ 5,500 W in sunlight'],['Batteries','6, nickel-hydrogen'],['Link','S band, relayed by the TDRS satellites']] }
    ],
    parts:{
      door:{ name:'Aperture door and light shield', desc:"The entrance to the telescope. The door closes automatically if the line of sight strays too close to the Sun, to protect the optics. Behind it, the light shield blocks stray light from the Earth and the Moon.", facts:["Closes by itself if the line of sight nears the Sun"] },
      ota:{ name:'Forward shell (secondary mirror)', desc:"The tube that extends the telescope forward. It holds the internal baffles and, inside, the 0.3 m secondary mirror, held in front of the primary by a structure that barely reacts to temperature.", facts:["Secondary mirror: 0.3 m", "4.9 m from the primary mirror", "Internal baffles against stray light"] },
      ssm:{ name:'Equipment section', desc:"The ring of bays around the telescope. It holds the flight computers, the batteries, the reaction wheels that turn the spacecraft and the communications equipment. The doors open so that astronauts could swap the units.", facts:["4 reaction wheels", "6 nickel-hydrogen batteries, in two modules of 3"] },
      aft:{ name:'Aft shroud (instruments)', desc:"The widest section. The 2.4 m primary mirror sits just ahead of it; behind the mirror, at the focus, are the science instruments, in axial bays, and four radial bays holding WFC3 and the three fine guidance sensors. The yellow handrails were for the astronauts.", facts:["Primary mirror: 2.4 m, 828 kg", "4 radial bays: WFC3 and the 3 Fine Guidance Sensors", "The other instruments sit in the axial bays"] },
      array_stbd:{ name:'Solar array (+V2)', desc:"One of the two rigid gallium-arsenide solar wings fitted in 2002. Smaller than the original flexible arrays, they nevertheless produce more power and shake less at each day–night crossing.", facts:["7.54 × 2.44 m", "Gallium arsenide", "Rigid panels, fitted in 2002 (SM3B)"] },
      array_port:{ name:'Solar array (−V2)', desc:"The second solar wing, identical to the first. Both rotate about their mast to stay face-on to the Sun whatever direction the telescope is pointing.", facts:["7.54 × 2.44 m", "≈ 5,500 W for both arrays"] },
      hga_top:{ name:'High-gain antenna', desc:"A steerable dish at the end of a mast. Hubble does not talk to the ground directly: it sends its data to the TDRS relay satellites in geostationary orbit, which pass them on to White Sands, New Mexico.", facts:["Two high-gain antennas", "Relayed through the TDRS satellites"] },
      hga_bottom:{ name:'High-gain antenna (second)', desc:"The second dish, on the opposite side. Two antennas keep a relay satellite in view whatever the telescope's orientation.", facts:["Redundancy and coverage"] }
    }
  },
  jwst:{
    agency:'NASA / ESA / CSA', launch:'Launched 25 December 2021, Ariane 5, Kourou',
    sub:'Lagrange point L2, near and mid infrared', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'21.2 × 14.2 m', dim:'21.2 × 14.2 m (sunshield)' },
    desc:"Built for the infrared, Webb has to stay very cold so that it is not blinded by its own heat. A five-layer sunshield the size of a tennis court splits the observatory in two: a hot side facing the Sun, and a cold side at about −233 °C that holds the mirror and the instruments.",
    sourceNote:"Official model published by NASA (NASA 3D Resources). The parts are identified from the file's materials and their position; the pinkish tint on the underside of the sunshield is that of the real doped-silicon coating.",
refs:{ hz:'JPL Horizons ephemerides (object -170), measured on this site' },
    sections:[
      { title:'Spacecraft', rows:[['Sunshield','21.197 × 14.162 m'],['Launch mass','≈ 6,200 kg'],['Mission duration','5 to 10 years planned'],['Propellant','for more than 20 years']] },
      { title:'Optics', rows:[['Design','three-mirror anastigmat (Korsch)'],['Primary mirror','6.5 m · 18 hexagonal segments of 1.32 m · gold-coated beryllium'],['Collecting area','25.44 m² (measured)'],['Secondary mirror','0.738 m, 7.17 m from the primary'],['Focal length','131.4 m · f/20'],['Wavelength range','0.6 to 28.5 µm'],['Resolution','≈ 0.1″']] },
      { title:'Thermal', rows:[['Cold side','≈ −233 °C; telescope and instruments near 40 K'],['MIRI detectors','< 7 K (cryocooler)'],['Hot side','≈ 85 °C'],['Sunshield','5 layers of aluminised Kapton · 0.05 mm (layer 1), 0.025 mm (the others)']] },
      { title:'Instruments', rows:[['NIRCam','near-infrared camera'],['NIRSpec','multi-object spectrograph (ESA)'],['MIRI','mid-infrared imager and spectrograph'],['NIRISS / FGS','imager, slitless spectrograph and guider (CSA)']] },
      { title:'Orbit and communications', rows:[['Location','halo orbit around L2, ≈ 1.5 million km away'],['Halo period','≈ 175 days'],['Science link','Ka band, up to 28 Mbit/s'],['Volume','up to 57 GB per day · 68 GB recorder']] }
    ],
    parts:{
      primary:{ name:'Primary mirror', desc:"Eighteen hexagons of beryllium, a light metal that stays stable in the cold, coated with 100 nanometres of gold, which reflects infrared light very well. Seven actuators position each segment to the nanometre so that together they behave as a single mirror.", facts:["18 segments of 1.32 m (flat to flat)", "≈ 20 kg of beryllium per segment", "Gold: 100 nm thick", "25.44 m² of collecting area"] },
      secondary:{ name:'Secondary mirror and tripod', desc:"A 74 cm convex mirror held in front of the primary by three long struts that unfolded after launch. It sends the collected light back towards the opening at the centre of the primary mirror.", facts:["Convex mirror, 0.738 m", "Radius of curvature: 1.779 m"] },
      aos:{ name:'Aft optics subsystem (AOS)', desc:"The black tower at the centre of the mirror. It holds the tertiary mirror, which corrects the image, and the small fine steering mirror, which cancels the observatory's tiny motions several times a second.", facts:["Concave tertiary mirror, 728 × 517 mm", "Fine steering mirror, flat"] },
      isim:{ name:'Instrument module (ISIM)', desc:"Behind the mirror, the structure that carries the four science instruments. It sits at about 40 K in the shadow of the sunshield; MIRI, which observes at longer wavelengths, is cooled to 7 K by a helium refrigerator.", facts:["Telescope at ≈ −233 °C (40 K)", "MIRI at ≈ −266 °C (7 K)"] },
      sunshield:{ name:'Sunshield', desc:"Five sheets of aluminised Kapton, thinner than a hair, separated by vacuum. Each layer is colder than the one before, and the heat escapes sideways. The two Sun-facing layers carry a doped-silicon coating, hence their pinkish tint.", facts:["21.197 × 14.162 m", "5 layers of aluminised Kapton", "Layer 1: 0.05 mm; others: 0.025 mm"] },
      flap:{ name:'Momentum flap', desc:"Sunlight pressing on the large sunshield slowly turns the observatory. This flap at the back balances that push, which saves the propellant needed to unload the reaction wheels.", facts:["Offsets solar radiation pressure"] },
      tower:{ name:'Deployable tower', desc:"A telescoping mast that lifted the telescope a little over a metre above the spacecraft bus after launch. The gap leaves room for the sunshield to unfold and isolates the cold side from the warm equipment.", facts:["1.2 m extension"] },
      bus:{ name:'Spacecraft bus', desc:"The hot side. This carbon-composite box, always in sunlight, holds the flight computer, the reaction wheels, the tanks and thrusters, the power system and the compressor of MIRI's refrigerator.", facts:["Close to room temperature", "Propulsion, pointing, computing, power"] },
      solar:{ name:'Solar array', desc:"Five hinged panels, unfolded half an hour after launch. Because Webb always keeps its back to the Sun, the array is fixed: it is lit all the time.", facts:["5 panels, 6 m long", "≈ 2 kW, for ≈ 1 kW used"] },
      hga:{ name:'High-gain antenna', desc:"Under the bus, facing the Earth. The small Ka-band dish sends the science data to the Deep Space Network during two daily contacts; a smaller S-band antenna handles commanding.", facts:["Ka band, up to 28 Mbit/s", "Up to 57 GB per day"] }
    }
  },
  euclid:{
    agency:'ESA (with NASA)', launch:'Launched 1 July 2023, Falcon 9, Cape Canaveral',
    sub:'Lagrange point L2, visible and near infrared', src:'Model: ESA SciFleet, via Gaia Sky; redistribution permission requested from ESA',
    cmp:{ tag:'4.8 m', dim:'4.8 m tall, Ø 3.74 m' },
    desc:"Euclid is mapping a third of the sky to understand dark energy and dark matter. In a single exposure its telescope sees a field more than twice the size of the full Moon, almost as sharply as Hubble. It measures the shapes and distances of billions of galaxies.",
    sourceNote:"Model by ESA's SciFleet team, distributed with Gaia Sky. The original file is a single block: it has been re-cut here into six assemblies from their geometry.",
refs:{ hz:'JPL Horizons ephemerides (object -680), measured on this site' },
    sections:[
      { title:'Spacecraft', rows:[['Height','≈ 4.8 m'],['Diameter','≈ 3.74 m'],['Launch mass','1,988 kg'],['Nominal mission','≈ 6 years'],['Prime contractor','Thales Alenia Space; payload by Airbus']] },
      { title:'Optics', rows:[['Design','three-mirror Korsch'],['Primary mirror','1.2 m · silicon carbide'],['Focal length','24.5 m · f/20.4'],['Common field','≈ 0.54 deg²'],['Temperature','≈ 126 K (primary mirror) · 130 to 135 K (baseplate)']] },
      { title:'VIS (visible)', rows:[['Detectors','36 CCDs of 4132 × 4096 px (6 × 6) · ≈ 609 Mpx'],['Band','530–920 nm'],['Sampling','0.1″ per pixel'],['CCD temperature','153 K']] },
      { title:'NISP (near infrared)', rows:[['Detectors','16 H2RG arrays of 2048 × 2048 px (4 × 4)'],['Photometry','Y 950–1212 nm · J 1168–1567 nm · H 1522–2021 nm'],['Spectroscopy','blue grism 926–1366 nm (R ≳ 400) · red grism 1206–1892 nm (R ≳ 480)'],['Sampling','0.298″ per pixel'],['Detector temperature','≈ 95 K']] },
      { title:'Orbit and data', rows:[['Location','halo orbit around L2, amplitude ≈ 1 million km'],['Halo period','≈ 170 days'],['Survey','≈ 14,000 deg² in ≈ 6 years · deep fields 53 deg²'],['Science link','K band, 55 Mbit/s, 4 h per day'],['Volume','≈ 826 Gbit compressed per day'],['DR1, first part','12 November 2026 · ≈ 1,900 deg² · more than a billion objects']] }
    ],
    parts:{
      sunshield:{ name:'Sunshield and solar panels', desc:"The large panel that always faces the Sun. It carries the solar cells on its lit side and keeps the whole telescope in shadow, which the thermal stability of the images depends on.", facts:["Carries the photovoltaic panels", "Keeps the telescope in shadow"] },
      baffle:{ name:'Telescope and external baffle', desc:"The insulated cylinder around the telescope. Inside, the mirrors and their structure are made entirely of silicon carbide, a ceramic that hardly changes shape when the temperature varies.", facts:["1.2 m primary mirror", "Mirrors and structure in silicon carbide", "≈ 126 K at the primary mirror"] },
      instr:{ name:'Instrument bay (VIS and NISP)', desc:"Under the telescope, the baseplate that carries the two instruments. A dichroic plate splits the light: the visible goes to VIS, the infrared passes through to NISP. Both therefore observe exactly the same field at the same time. The radiators shed heat to space.", facts:["VIS: 36 CCDs, ≈ 609 Mpx", "NISP: 16 infrared detectors", "Dichroic plate at the exit pupil"] },
      svm:{ name:'Service module', desc:"The platform: computers, tanks, the instruments' warm electronics and the pointing system. Cold-nitrogen micro-thrusters hold the line of sight steady to a few hundredths of an arcsecond during exposures.", facts:["Cold-gas micro-thrusters (nitrogen)", "Fine guidance sensor in the focal plane, beside VIS"] },
      hga:{ name:'High-gain antenna', desc:"The steerable K-band dish, which sends the compressed images to ESA's 35 m ground stations for about four hours every day.", facts:["Steerable 0.7 m antenna, K band (25.5 to 27 GHz)", "55 Mbit/s, 4 h of contact per day", "≈ 826 Gbit compressed per day"] },
      adapter:{ name:'Launch vehicle adapter ring', desc:"The ring by which the spacecraft was attached to the top of the Falcon 9 rocket. It has no use after separation.", facts:["Interface with Falcon 9"] }
    }
  },
  roman:{
    agency:'NASA (with ESA, JAXA and CNES)', launch:'Launched 30 August 2026, Falcon Heavy, Kennedy',
    sub:'Lagrange point L2, wide-field near infrared', src:'Model: NASA 3D Resources (2015 design)',
    cmp:{ tag:'12.7 m', dim:'12.7 m long, 4.4 m wide, deployed' },
    desc:"Roman has the same 2.4 m mirror as Hubble, but a field of view at least a hundred times larger. Launched to L2 on 30 August 2026, it is to map dark matter, measure the expansion of the Universe with thousands of supernovae and find thousands of exoplanets by microlensing towards the centre of the Galaxy. Its first images were released on 7 December 2026.",
    sourceNote:"NASA model (NASA 3D Resources repository) showing the 2015 design ('AFTA'): the telescope that flew differs in several details, notably its soft aperture cover and hexagonal barrel. It is scaled to the 2.4 m primary mirror and has been re-cut here into seven assemblies from its geometry and materials.",
    refs:{ data:'Roman: Delivering Data That Unlocks Discovery (newsletter, 2026)', wfi:'Roman WFI Technical (performance, v1.4, March 2026)', ero:'NASA Releases First Images from Nancy Grace Roman Space Telescope (2026)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions, deployed','12.7 m long · 4.4 m wide'],['Mass','≈ 8,000 kg dry (NASA, 2026) · ≈ 10,500 kg with propellant (2021 estimate)'],['Spacecraft bus','≈ 4 m × 2 m · 3,800 kg'],['Mission','5 years, 10-year goal'],['Launch','30 August 2026, Falcon Heavy, Kennedy (pad 39A)']] },
      { title:'Optics', rows:[['Design','three-mirror anastigmat'],['Primary mirror','2.4 m · effective aperture 2.36 m · donated by another federal agency'],['Central obscuration','30.3% of the diameter'],['Beam to the WFI','f/7.9'],['Mirror temperature','≈ 265 K']] },
      { title:'WFI (wide field)', rows:[['Detectors','18 HgCdTe H4RG-10 of 4096 × 4096 px · 10 µm pixels · ≈ 300 Mpx'],['Sampling','0.11″ per pixel'],['Field','0.8° × 0.4° · 0.281 deg² excluding gaps'],['Range','0.48–2.3 µm, 8 filters'],['Spectroscopy','grism 1.00–1.93 µm (R ≈ 461 λ/µm) · prism 0.75–1.80 µm (R 80 to 180)'],['Detector temperature','89.5 K']] },
      { title:'Coronagraph', rows:[['Role','technology demonstration: seeing planets next to bright stars'],['Range','0.4–1.0 µm'],['Masks','hybrid Lyot and shaped pupil'],['Detectors','EMCCDs supplied by ESA']] },
      { title:'Orbit and data', rows:[['Location','halo orbit around L2, period ≈ 6 months'],['Pointing','between 54° and 126° from the Sun'],['Science link','Ka band, up to 500 Mbit/s'],['Volume','≈ 1.4 TB per day'],['Stations','White Sands (NASA), New Norcia (ESA), JAXA'],['Data','public as soon as processed, no proprietary period'],['First images','7 December 2026: six WFI views and a coronagraph demonstration']] }
    ],
    parts:{
      sass:{ name:'Solar array sunshield', desc:"The large panel facing the Sun. It carries the solar cells and, at the same time, keeps the telescope and instruments in shadow, which limits stray light and stabilises their temperature.", facts:["Six panels: two fixed, four deployable", "≈ 4,500 W at end of life"] },
      barrel:{ name:'Barrel and light shade', desc:"The long enclosure around the telescope, cut at an angle at the front. It protects the optics from stray light and heat; on the real telescope it is a hexagonal composite structure holding ten baffles.", facts:["Ten internal baffles", "Carries the sunshield and the aperture cover"] },
      cover:{ name:'Aperture cover', desc:"The cover that shielded the telescope from the Sun just after launch. Deployed once, it then blocks stray light at extreme pointing angles. On the 2015 model it is a rigid disc; the cover that flew is a soft structure.", facts:["One-time deployment", "Carries coarse Sun sensors"] },
      ota:{ name:'Telescope (primary and secondary mirrors)', desc:"A 2.4 m telescope, the size of Hubble's, transferred to NASA by another federal agency and adapted for Roman. The first two mirrors are at the front; the third, in the aft optics, sends the light to the wide-field camera.", facts:["2.4 m primary mirror", "Mirrors near 265 K", "Existing telescope, transferred to NASA"] },
      instr:{ name:'Instruments and carrier', desc:"The composite structure that holds the telescope and the two instruments: the wide-field camera (WFI) and the coronagraph. It reuses the technology of Webb's structure and runs near 213 K.", facts:["WFI: 18 detectors, ≈ 300 Mpx", "Coronagraph: technology demonstration", "Structure derived from Webb's, ≈ 213 K"] },
      bus:{ name:'Spacecraft bus', desc:"The hexagonal platform at the back: power, pointing, computers, memory and propulsion. Its six electronics bays also act as radiators.", facts:["≈ 4 m × 2 m, 3,800 kg", "Six reaction wheels", "Hydrazine: four tanks, 24 thrusters", "9 TB of memory"] },
      hga:{ name:'High-gain antenna', desc:"The steerable dish that sends the data every day to NASA, ESA and JAXA stations. Roman produces far more data than Hubble and Webb combined.", facts:["1.7 m dish, Ka and S bands", "Up to 500 Mbit/s", "≈ 1.4 TB per day"] }
    }
  },
  swift:{
    agency:'NASA, with Italy and the United Kingdom; operations at Penn State', launch:'Launched 20 November 2004, Delta II, Cape Canaveral',
    sub:'Low Earth orbit, gamma-ray bursts, X-rays and ultraviolet (2004–2026)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'5.6 m', dim:'5.6 × 5.4 m' },
    desc:"A gamma-ray burst lasts only a few seconds. Swift was built to catch them: its coded-mask telescope, BAT, watched a sixth of the sky; as soon as it saw a burst, the spacecraft swung round on its own, in about a minute, to point its two other telescopes, in X-rays and ultraviolet, at the fading afterglow. Designed for two years, it observed for almost 22 years and over 2,000 bursts, before falling back into the atmosphere on 4 November 2026.",
    sourceNote:"NASA model (NASA 3D Resources repository). It is not in metres: it is scaled to the published length of 5.6 m. Its proportions are approximate: the solar arrays look wider in it than the published 5.4 m. It has been re-segmented here into six assemblies from its geometry and materials.",
    refs:{ bat:'BAT Instrument Description', xrt:'XRT Instrument Description', uvot:'The Swift Technical Handbook, Overview of UVOT', end:'NASA\'s Swift Mission Ends (23 October 2026)', reent:'NASA\'s Swift Observatory Re-Entered Atmosphere (4 November 2026)', wiki:'Neil Gehrels Swift Observatory (Wikipedia)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','5.6 × 5.4 m'],['Mass','≈ 1,450 kg (planned) · 1,470 kg at launch'],['Power','1,040 W'],['Construction','Spectrum Astro bus'],['Launch','20 November 2004, Delta II 7320, Cape Canaveral']] },
      { title:'Instruments', rows:[['BAT','2.7 m² coded mask, 1 m above 32,768 CZT detectors · 15 to 150 keV · 1.4 sr'],['XRT','Wolter I telescope of 3.5 m focal length · 0.2 to 10 keV · 23.6′ field'],['UVOT','30 cm Ritchey-Chrétien, f/12.7 · 170 to 600 nm · 17′ field'],['Response','autonomous slew to the burst in about a minute']] },
      { title:'Orbit and end', rows:[['Orbit','585 × 604 km at the start · 20.6° inclination · 96.6 min'],['Pointing','up to 75 independent targets a day'],['Gyroscopes','two of four lost; pointing on two gyroscopes since April 2024'],['End','last observation on 20 October 2026; re-entered the atmosphere on 4 November 2026, over Sumatra']] }
    ],
    parts:{
      bat:{ name:'Burst Alert Telescope (BAT)', desc:"A telescope without a mirror: a mask of about 54,000 small lead tiles, set 1 m above a plane of detectors. A source casts the mask's shadow, shifted according to its direction; by comparing that shadow with the mask pattern, BAT finds the position of a burst to within a few arcminutes, in about twenty seconds.", facts:["2.7 m² mask, ≈ 54,000 lead tiles","32,768 CZT detectors of 4 × 4 × 2 mm","1.4 sr field, 100° × 60°","15 to 150 keV"] },
      xrt:{ name:'X-Ray Telescope (XRT)', desc:"A grazing-incidence telescope, with spare mirrors from the JET-X mission, and a CCD camera at the focus, 3.5 m away. It refines the burst position to a few arcseconds and follows the decline of its X-ray glow.", facts:["Wolter I, 3.5 m focal length","110 cm² at 1.5 keV","600 × 600 px CCD, 2.36″","0.2 to 10 keV"] },
      uvot:{ name:'Ultraviolet/Optical Telescope (UVOT)', desc:"A 30 cm telescope, co-aligned with the XRT, that counts photons one by one with an intensified detector. It gives the burst position to better than an arcsecond, and its colours, through a filter wheel and two grisms.", facts:["30 cm, f/12.7","170 to 600 nm","17′ × 17′ field","Over 1.5 million images"] },
      shade:{ name:'Telescope shields', desc:"The panels around the apertures of the XRT and UVOT, above the instrument platform.", facts:["XRT and UVOT apertures, side by side"] },
      bus:{ name:'Spacecraft bus', desc:"The Spectrum Astro platform: power, computer, reaction wheels and gyroscopes. It can swing the whole observatory by 50° in under 75 s, without waiting for a command from the ground.", facts:["50° in under 75 s","1,040 W"] },
      solar:{ name:'Solar arrays', desc:"Two wings, on either side of the spacecraft bus.", facts:["Published span: 5.4 m"] }
    }
  },
  integral:{
    agency:'ESA, with Russia and the United States; SPI spectrometer with CNES as prime contractor', launch:'Launched 17 October 2002, Proton, Baikonur',
    sub:'Highly elliptical Earth orbit, gamma rays and X-rays (2002–2025)', src:'Model: ESA, SCIFLEET; redistribution permission requested from ESA',
    cmp:{ tag:'16 m', dim:'5 m tall, 16 m span' },
    desc:"INTEGRAL observed the sky in gamma rays and hard X-rays with four instruments pointing in the same direction. No mirror or lens works at these energies: SPI and IBIS, like the two JEM-X units, rebuild the sky image from the shadow of a coded mask. SPI, built with CNES as prime contractor, measured the energy of gamma-ray lines very finely; IBIS located sources to a few arcminutes. It observed for 22 years, until 28 February 2025.",
    sourceNote:"ESA model (SCIFLEET), free to use under ESA's terms. Its units are inches: it is scaled to the published 16 m span. It has been re-segmented here into six assemblies from its geometry; the payload module structure is grouped with the service module.",
    refs:{ fs:'INTEGRAL fact sheet', end:'Mission accomplished for Integral, ESA\'s gamma-ray telescope (28 February 2025)', cnes:'INTEGRAL in detail (CNES)', isdc:'Introduction to the INTEGRAL Off-line Scientific Analysis, instrument characteristics', sf:'SCIFLEET, models of the science missions' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','5 m tall · Ø 3.7 m · 16 m span, arrays deployed'],['Launch mass','≈ 4 t'],['Launch','17 October 2002, Proton, Baikonur'],['French contribution','SPI, with CNES as prime contractor']] },
      { title:'Instruments', rows:[['SPI','spectrometer · 20 keV to 8 MeV · 19 germanium detectors at 85 K'],['IBIS','imager · 15 keV to 10 MeV · 16,384 CdTe and 4,096 CsI detectors · 12′'],['JEM-X','two X-ray monitors · 3 to 35 keV · 3′'],['OMC','optical camera, V filter · 5° × 5° field']] },
      { title:'Orbit and end', rows:[['Orbit','72 h · 9,000 × 153,000 km at the start · 51.6° inclination'],['Operations','control at ESOC (Darmstadt); science operations at ESAC; data at the ISDC (Geneva)'],['End','observations stopped on 28 February 2025, after 2,886 orbits; re-entry expected in early 2029']] }
    ],
    parts:{
      spi:{ name:'Spectrometer (SPI)', desc:"A coded mask at the top of the cylinder, and at the bottom a camera of 19 germanium detectors cooled to 85 K, surrounded by an active shield that rejects particles. SPI measures the energy of gamma-ray photons very finely: enough to separate the lines emitted by radioactive nuclei, or the line from positron annihilation.", facts:["20 keV to 8 MeV","19 germanium detectors, 85 K","2.3 keV resolution at 1.3 MeV","CNES as prime contractor"] },
      ibis:{ name:'Imager (IBIS)', desc:"The large box: a coded mask at the top, two detector planes at the bottom. ISGRI, made of cadmium telluride, sees the low energies; PICsIT, of caesium iodide, the highest. It locates sources to a few arcminutes.", facts:["15 keV to 10 MeV","16,384 CdTe and 4,096 CsI","12′ resolution","9° fully coded field"] },
      jemx:{ name:'X-ray monitors (JEM-X)', desc:"Two small coded-mask telescopes, whose round masks can be seen at the top. They see the same sources in softer X-rays, from 3 to 35 keV, at energies IBIS cannot reach.", facts:["3 to 35 keV","3′ resolution"] },
      omc:{ name:'Optical camera (OMC)', desc:"A small CCD camera behind lens optics and a V filter: it follows the visible brightness of the sources the gamma-ray instruments are watching.", facts:["5° × 5° field","V filter"] },
      svm:{ name:'Service module and structure', desc:"The lower module carries the tanks, power and communications. Above it, the payload module structure holds the four instruments together.", facts:["≈ 4 t at launch"] },
      solar:{ name:'Solar arrays', desc:"Two wings of panels, on either side of the service module.", facts:["16 m span"] }
    }
  },
  cheops:{
    agency:'ESA and Switzerland, with ten other European countries including France', launch:'Launched 18 December 2019, Soyuz-Fregat, Kourou',
    sub:'Sun-synchronous low Earth orbit, photometry of planet-hosting stars (since 2019)', src:'Model: ESA, SCIFLEET; redistribution permission requested from ESA',
    cmp:{ tag:'1.5 m', dim:'just over 1.5 m tall' },
    desc:"CHEOPS does not look for new planets: it measures with extreme precision the brightness of bright stars already known to host some, to see the planet pass in front and deduce its size. Its small 32 cm telescope deliberately forms a blurred image of the star, spread over hundreds of pixels, so that the measurement is stable. It is ESA's first 'small' mission, run with Switzerland.",
    sourceNote:"ESA model (SCIFLEET), free to use under ESA's terms, in millimetres. The materials file is not distributed: the textures were matched to the materials from their coordinates. It has been re-segmented here into three assemblies.",
    refs:{ nut:'CHEOPS in a nutshell', ext:'CHEOPS Space Mission extended (11 June 2026)', sf:'SCIFLEET, models of the science missions' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','just over 1.5 m tall'],['Launch mass','≈ 275 kg (≈ 280 according to ESA)'],['Power','≈ 2.5 m² arrays, just under 200 W on average'],['Launch','18 December 2019, Soyuz-Fregat, Kourou']] },
      { title:'Telescope', rows:[['Optics','on-axis Ritchey-Chrétien · 320 mm primary'],['Focal length','2,681 mm at 750 nm · f/8.4'],['Detector','one CCD of 1024 × 1024 px of 13 µm · 1″ per pixel'],['Range','0.4 to 1.1 µm'],['Precision','15.5 ppm in 6 h for 6 ≤ V ≤ 9 (measured in flight)']] },
      { title:'Orbit and operations', rows:[['Orbit','Sun-synchronous dawn–dusk · 700 km · 98.7 min'],['Pointing','within a 60° cone around the anti-Sun direction'],['Operations','control at INTA (Torrejón, Spain); science centre at the University of Geneva'],['Mission','extended to the end of 2029']] }
    ],
    parts:{
      tele:{ name:'Telescope', desc:"A 32 cm Ritchey-Chrétien, lying inside the platform, with a long baffle that stops stray light from the Earth. In the model, its cover is open and folded to the side. The star's image is deliberately defocused over a radius of about 16 pixels.", facts:["320 mm primary","2,681 mm focal length, f/8.4","1024 × 1024 px CCD, at 233 K then 228 K","Defocused spot: 90% of the energy within a 16 px radius"] },
      solar:{ name:'Solar arrays', desc:"Panels on three sides, which also act as a shield: CHEOPS keeps the Sun behind it and points within a 60° cone around the opposite direction.", facts:["≈ 2.5 m²","Just under 200 W on average"] },
      bus:{ name:'Platform', desc:"The Airbus Defence and Space platform carries the electronics, pointing and propulsion. It holds the pointing to about 1″.", facts:["Pointing ≈ 1″ rms in commissioning","30 L hydrazine tank"] }
    }
  },
  herschel:{
    agency:'ESA, with NASA; instruments from European consortia', launch:'Launched 14 May 2009, Ariane 5, Kourou, with Planck',
    sub:'Lagrange point L2, far infrared and submillimetre (2009–2013)', src:'Model: ESA, SCIFLEET; redistribution permission requested from ESA',
    cmp:{ tag:'7.5 m', dim:'7.5 m tall, 4 m wide' },
    desc:"Herschel observed the far infrared and submillimetre range, from 55 to 672 µm: the light of the cold dust where stars are born, and of distant galaxies forming many of them. With its 3.5 m silicon carbide mirror, it was the largest space infrared telescope ever built, until Webb. Its three instruments sat in the liquid helium of a cryostat; when it ran out, in April 2013, the mission ended.",
    sourceNote:"ESA model (SCIFLEET), free to use under ESA's terms. It is scaled to the published height of 7.5 m; its mirror then measures 3.5 m, as it should. It has been re-segmented here into four assemblies from its geometry.",
    refs:{ fs:'Herschel fact sheet', vs:'Herschel, vital stats', sf:'SCIFLEET, models of the science missions' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','7.5 m tall · 4 × 4 m cross-section'],['Mass','3.4 t at launch, including 335 kg of helium'],['Power','1,200 W, 506 W of it for the instruments'],['Launch','14 May 2009, Ariane 5 ECA, Kourou, with Planck']] },
      { title:'Telescope and instruments', rows:[['Telescope','Cassegrain · 3.5 m primary in 12 silicon carbide segments · ≈ 85 K'],['Cryostat','2,367 L of superfluid helium'],['HIFI','heterodyne spectrometer · 157–212 and 240–625 µm · R ≈ 10⁶'],['PACS','photometer 60–210 µm · spectrometer 55–210 µm'],['SPIRE','photometer at 250, 350 and 500 µm · spectrometer 194–671 µm']] },
      { title:'Orbit and end', rows:[['Orbit','around L2, ≈ 1.5 million km away · period ≈ 178 days'],['Operations','ESOC (Darmstadt); science centre at ESAC; NASA centre at IPAC (Caltech)'],['End','last observation on 29 April 2013, helium exhausted']] }
    ],
    parts:{
      tele:{ name:'Telescope', desc:"A Cassegrain: the 3.5 m primary, made of 12 brazed silicon carbide segments, and a small secondary at the end of a tripod. It was not cooled by the helium: in the shade of the sunshield, it cooled by radiation to about 85 K.", facts:["3.5 m primary, 12 segments","315 kg telescope","≈ 85 K","f/8.7 system"] },
      cryo:{ name:'Cryostat and instruments', desc:"A large tank of superfluid helium, below the telescope. On top, on a cooled optical bench, the cold parts of the three instruments: HIFI, PACS and SPIRE.", facts:["2,367 L of helium","Three instruments: HIFI, PACS, SPIRE"] },
      shade:{ name:'Sunshield and solar arrays', desc:"A screen facing the Sun, which keeps the telescope and the cryostat in shade; its lower part carries the solar cells.", facts:["≈ 12 m² of arrays"] },
      svm:{ name:'Service module', desc:"The octagonal lower module carries the warm electronics of the instruments, on four of its eight panels, as well as power, pointing and communications.", facts:["Warm electronics on 4 of the 8 panels","130 kbit/s of science data at most"] }
    }
  },
  planck:{
    agency:'ESA; HFI led by the IAS (Orsay, France), LFI by Italy', launch:'Launched 14 May 2009, Ariane 5, Kourou, with Herschel',
    sub:'Lagrange point L2, cosmic microwave background (2009–2013)', src:'Model: ESA, SCIFLEET; redistribution permission requested from ESA',
    cmp:{ tag:'4.2 m', dim:'4.2 m tall, Ø 4.2 m' },
    desc:"Planck mapped the whole sky in microwaves, in nine bands from 30 to 857 GHz, to measure the tiny temperature variations of the cosmic microwave background, the light emitted 380,000 years after the Big Bang. Its most sensitive detectors, the bolometers of the HFI instrument, designed under the lead of the Institut d'astrophysique spatiale in Orsay, were cooled to 0.1 K. Its maps pinned down the age, composition and geometry of the Universe.",
    sourceNote:"ESA model (SCIFLEET), free to use under ESA's terms. It is scaled to the published height of 4.2 m. It has been re-segmented here into four assemblies from its geometry.",
    refs:{ fs:'Planck fact sheet', vs:'Planck, vital stats', pla:'The Planck mission (Planck Legacy Archive)', p18:'Planck Collaboration 2020, Planck 2018 results. I. Overview, A&A 641, A1, table 4', cool:'Planck, cooling system', sf:'SCIFLEET, models of the science missions' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','4.2 m tall · Ø 4.2 m'],['Mass','≈ 1.9 t at launch'],['Solar arrays','13 m²'],['Launch','14 May 2009, Ariane 5 ECA, Kourou, with Herschel']] },
      { title:'Telescope and instruments', rows:[['Telescope','1.9 × 1.5 m primary, 1.5 m projected aperture'],['LFI','22 radio receivers at 20 K · 30, 44 and 70 GHz'],['HFI','52 bolometers at 0.1 K · 100 to 857 GHz'],['Resolution','from 32′ at 30 GHz to 4.2′ at 857 GHz']] },
      { title:'Orbit and end', rows:[['Orbit','around L2, mean amplitude ≈ 400,000 km'],['Scanning','one turn per minute; at least 95% of the sky in 15 months'],['End','HFI: survey completed on 14 January 2012; LFI: 3 October 2013; last command on 23 October 2013']] }
    ],
    parts:{
      tele:{ name:'Telescope and focal plane', desc:"An off-axis telescope: an elliptical 1.9 × 1.5 m primary and a secondary, inside a black baffle that stops stray light. At the focus, the horns of the two instruments collect the radiation.", facts:["1.9 × 1.5 m primary","Telescope and focal plane: 205 kg"] },
      vgroove:{ name:'V-grooves', desc:"Three reflective conical shields, 5° apart from one another, radiate heat to cold space: from 300 K at the service module, the temperature falls to about 45 K at the last shield. The telescope, above, stays at about 50 K.", facts:["Three shields, 5° opening between neighbours","≈ 45 K at the top","Telescope at about 50 K"] },
      svm:{ name:'Service module', desc:"The octagonal module carries the electronics, the communications and the compressors of the cooling chain: a hydrogen cooler (20 K), a 4 K stage, then a dilution of helium-3 in helium-4 that brings the HFI bolometers to 0.1 K.", facts:["LFI at 20 K, HFI at 4 K then 0.1 K","Three active cooling stages"] },
      solar:{ name:'Solar array', desc:"A disc facing the Sun, below the spacecraft: it provides power and keeps everything else in shade. Planck rotated about the axis of the disc, once a minute.", facts:["13 m²","One turn per minute"] }
    }
  },
  cgro:{
    agency:'NASA, with European partners for COMPTEL', launch:'Launched 5 April 1991, Space Shuttle Atlantis (STS-37)',
    sub:'Low Earth orbit, gamma rays (1991–2000)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'21 m', dim:'9 m long, 21 m span' },
    desc:"The second of NASA's Great Observatories, after Hubble, Compton covered the gamma-ray sky from 20 keV to 30 GeV with four complementary instruments. BATSE detected about 2,700 gamma-ray bursts, spread uniformly over the sky: they therefore came from very far away, beyond our Galaxy. EGRET found that the active galactic nuclei whose jet points at us, the blazars, shine in gamma rays. After a gyroscope failed, NASA brought it down into the atmosphere in June 2000, over the Pacific.",
    sourceNote:"NASA model (NASA 3D Resources repository). It is not in metres: it is scaled to the published span of the arrays, 21.3 m; its proportions are approximate. It has been re-segmented here into seven assemblies from its materials, whose names identify the instruments.",
    refs:{ msl:'Mission and Spacecraft Library, GRO', ins:'CGRO, mission overview (instrument characteristics)', epo:'The Compton Gamma Ray Observatory instruments', wiki:'Compton Gamma Ray Observatory (Wikipedia)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','4.6 × 9.1 m · arrays spanning 21.3 m'],['Mass','≈ 16 t: 15.6 t, 16.3 t or 17 t depending on the source'],['Power','4,500 W at beginning of life'],['Launch','5 April 1991, Space Shuttle Atlantis (STS-37); released on 7 April']] },
      { title:'Instruments', rows:[['BATSE','8 modules at the corners · 20 keV to 1 MeV · whole sky'],['OSSE','4 steerable detectors · 0.05 to 10 MeV · 3.8° × 11.4° field'],['COMPTEL','Compton telescope · 0.8 to 30 MeV · ≈ 1 sr'],['EGRET','spark chamber · 30 MeV to 10 GeV · ≈ 0.6 sr']] },
      { title:'Orbit and end', rows:[['Orbit','≈ 450 km, circular · 28.5° inclination'],['Reboosts','1993 and 1997, with its own engines'],['End','gyroscope failure in December 1999; controlled re-entry on 4 June 2000, over the Pacific']] }
    ],
    parts:{
      batse:{ name:'Burst detectors (BATSE)', desc:"Eight modules, one at each corner of the spacecraft, facing different directions. Each combines a large detector and a spectroscopy detector; by comparing their signals, BATSE locates a burst to within a few degrees, over the whole sky not hidden by the Earth.", facts:["20 keV to 1 MeV","Whole sky not hidden by the Earth","≈ 3° for a strong burst","≈ 2,700 bursts detected"] },
      osse:{ name:'OSSE spectrometer', desc:"Four large scintillators, each in a collimator and mounted on a pivot, which point at a small region of the sky. OSSE made the most complete survey of the Galactic Centre region.", facts:["0.05 to 10 MeV","3.8° × 11.4° field","2,013 cm² at 0.2 MeV"] },
      comptel:{ name:'Compton telescope (COMPTEL)', desc:"Two stages of detectors, one above the other: the gamma-ray photon bounces off an electron in the first (Compton effect) and stops in the second. The two measurements give a circle of possible directions on the sky. COMPTEL mapped radioactive aluminium-26 in the Galaxy.", facts:["0.8 to 30 MeV","≈ 1 sr field","Sky map of aluminium-26"] },
      egret:{ name:'EGRET telescope', desc:"A spark chamber: the gamma-ray photon turns into an electron–positron pair there, whose tracks reveal the direction. A calorimeter below measures the energy. Fermi's LAT uses the same principle.", facts:["30 MeV to 10 GeV","1,200 cm² at 100 MeV","271 sources in its first survey"] },
      bus:{ name:'Spacecraft bus', desc:"The elongated structure that carries the four instruments, power, pointing and propulsion.", facts:["9.1 m long","Designed for 2.25 years, with 8 years of propellant"] },
      solar:{ name:'Solar arrays', desc:"Two wings, on either side of the bus.", facts:["21.3 m span","4,500 W at beginning of life"] },
      hga:{ name:'High-gain antenna', desc:"At the end of a long boom, below the bus, the antenna that sent down the data.", facts:[] }
    }
  },
  wmap:{
    agency:'NASA (Goddard), with Princeton University', launch:'Launched 30 June 2001, Delta II, Cape Canaveral',
    sub:'Lagrange point L2, cosmic microwave background (2001–2010)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'5.1 m', dim:'3.6 m tall, Ø 5.1 m' },
    desc:"WMAP mapped the whole sky in five microwave bands, from 23 to 94 GHz, to measure the temperature variations of the cosmic microwave background, of the order of a millionth of a degree. Its two telescopes, back to back, looked at two widely separated points of the sky at the same time and measured only their difference. In nine years, it pinned the age of the Universe at 13.77 billion years and its composition: about 5% ordinary matter, 25% dark matter and 70% dark energy.",
    sourceNote:"NASA model (NASA 3D Resources repository), lightened here. It is not in metres: it is scaled to the published height of 3.6 m, and its sunshield then measures ≈ 4.8 m against a published 5.1 m. It has been re-segmented into five assemblies from its materials.",
    refs:{ nasa:'WMAP overview', wiki:'Wilkinson Microwave Anisotropy Probe (Wikipedia)', lambda:'WMAP, Data Release 5 (nine years)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','3.6 m tall · Ø 5.1 m'],['Mass','840 kg at launch · ≈ 830 kg according to NASA'],['Power','419 W'],['Launch','30 June 2001, Delta II 7425, Cape Canaveral']] },
      { title:'Instrument', rows:[['Telescopes','two back-to-back Gregorians · 1.4 × 1.6 m primaries'],['Receivers','20 horns, 10 on each side, and as many differential radiometers'],['Bands','K 23 · Ka 33 · Q 41 · V 61 · W 94 GHz'],['Resolution','from 52.8′ (K) to 13.2′ (W)']] },
      { title:'Orbit and end', rows:[['Orbit','around L2, reached on 1 October 2001'],['End','data until 19 August 2010; switched off on 20 October 2010, on an orbit around the Sun'],['Mission','planned for 27 months, flown for 9 years']] }
    ],
    parts:{
      optics:{ name:'Telescopes', desc:"Two Gregorian telescopes back to back: each has a large 1.4 × 1.6 m primary mirror and a secondary, which send the radiation to the horns in the centre. They see two sky directions at once; only the difference between them is measured, which cancels most instrumental effects.", facts:["1.4 × 1.6 m primaries","Two back-to-back Gregorian telescopes"] },
      fpa:{ name:'Horns and radiometers', desc:"Between the two telescopes, the 20 horns, 10 per side, guide the radiation to the radiometers. Their number grows with frequency: 2 in K band, 8 in W band, the sharpest.", facts:["20 horns","W band: 8 radiometers, 13.2′"] },
      rad:{ name:'Passive radiators and structure', desc:"The large white panels radiate the instrument's heat to space, with no cryogenic liquid at all, and the tubular structure links the instrument to the service module.", facts:[] },
      bus:{ name:'Service module', desc:"The hexagonal module carries the electronics, reaction wheels, propulsion and communications.", facts:["419 W"] },
      solar:{ name:'Sunshield and arrays', desc:"The large disc facing the Sun carries the solar arrays and keeps the instrument in shade. WMAP spun while keeping the shield towards the Sun, to sweep the sky.", facts:["Ø 5.1 m"] }
    }
  },
  kepler:{
    agency:'NASA (Ames, JPL), built by Ball Aerospace', launch:'Launched 7 March 2009, Delta II, Cape Canaveral',
    sub:'Orbit around the Sun, trailing the Earth, exoplanet search (2009–2018)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'4.7 m', dim:'4.7 m tall, Ø 2.7 m' },
    desc:"For four years Kepler stared at the same patch of sky, between Cygnus and Lyra, measuring the brightness of more than 100,000 stars every half hour. When a planet passes in front of its star, the brightness drops slightly: that is how it discovered more than 2,600 planets and showed that most stars have them. Its 0.95 m Schmidt telescope projected a 115 deg² field onto 42 CCDs.",
    sourceNote:"NASA model (NASA 3D Resources repository, version A), in metres: 4.7 m tall without the antenna, as in the press kit. It has been re-segmented here into four assemblies from its geometry and materials.",
    refs:{ pk:'Kepler, launch press kit (February 2009)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','4.7 m tall · Ø ≈ 2.7 m'],['Launch mass','1,052.4 kg'],['Power','fixed panels of 10.2 m², 2,860 cells, more than 1,100 W'],['Pointing','four reaction wheels; two failed (July 2012, May 2013)'],['Launch','7 March 2009 (UT), Delta II 7925-10L, Cape Canaveral']] },
      { title:'Photometer', rows:[['Optics','Schmidt telescope · 0.95 m corrector · 1.4 m primary mirror'],['Focal length','1,399 mm · f/1.47'],['Detectors','42 CCDs of 1044 × 2200 px, 27 µm pixels, i.e. 3.98″'],['Field','115.6 deg² covered by active pixels · Ø 16.1°'],['Range','420 to 900 nm']] },
      { title:'Orbit and data', rows:[['Orbit','around the Sun, 0.97 × 1.041 AU, trailing the Earth'],['Period','371 days'],['Downlink','Ka band, up to 4.3 Mbit/s · one day a month, observations paused to transmit'],['End','30 October 2018, propellant exhausted']] }
    ],
    parts:{
      phot:{ name:'Photometer', desc:"A Schmidt telescope: a 0.95 m corrector plate at the entrance, a 1.4 m spherical mirror at the bottom, and the focal plane in the middle of the tube, facing the mirror. The sunshade, cut at an angle, protects the aperture from sunlight.", facts:["0.95 m corrector, 1.4 m primary","42 CCDs, 95 million pixels","115 deg² field"] },
      solar:{ name:'Solar arrays', desc:"Four fixed panels, on the Sun side, which also shade the photometer. To keep them facing the Sun, Kepler rolled 90° every three months.", facts:["10.2 m², 2,860 cells","More than 1,100 W","90° roll every three months"] },
      bus:{ name:'Spacecraft bus', desc:"Ball Aerospace's hexagonal bus carries the electronics, the four reaction wheels and the thrusters. After two wheels failed, the K2 mission held its pointing by leaning on the pressure of sunlight.", facts:["Four reaction wheels","K2 mission from 2014 to 2018"] },
      hga:{ name:'High-gain antenna', desc:"A fixed Ka-band dish. Once a month, Kepler stopped observing for a day and turned its whole body towards the Earth to send down its data.", facts:["Ka band, up to 4.3 Mbit/s","One day of downlink a month"] }
    }
  },
  tess:{
    agency:'NASA, mission led by MIT', launch:'Launched 18 April 2018, Falcon 9, Cape Canaveral',
    sub:'Highly elliptical orbit in resonance with the Moon, exoplanet search (since 2018)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'3.9 m', dim:'3.9 × 1.2 × 1.5 m, deployed' },
    desc:"TESS looks for planets around nearby, bright stars, watching for the small dip in brightness that happens when a planet passes in front of its star. Its four cameras, small 10.5 cm lenses, together cover a 24° by 96° strip of sky, which they stare at for 27 days before moving to the next. Its very elongated orbit, tuned to the Moon's, takes it almost as far as the Moon.",
    sourceNote:"NASA model (NASA 3D Resources repository, version B), re-segmented here into five assemblies from its geometry and materials. It is not in metres: it is scaled to the published deployed length of 3.9 m. The large conical screen around the cameras comes from the model; the mission documents mainly describe a hood on each lens.",
    refs:{ fs:'TESS, mission fact sheet (2015)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions, deployed','3.9 × 1.2 × 1.5 m'],['Launch mass','325 kg'],['Power','two wings, 415 W available for a need of ≈ 290 W'],['Bus','Orbital ATK LEOStar-2 · four reaction wheels · pointing to within 3″'],['Launch','18 April 2018, Falcon 9, Cape Canaveral']] },
      { title:'Cameras', rows:[['Optics','4 identical cameras · 7 lenses · 10.5 cm entrance pupil · f/1.4'],['Field','24° × 24° each · 24° × 96° together'],['Detectors','16 CCID-80 CCDs of 2048 × 2048 px · 15 µm pixels, i.e. 21″'],['Range','600 to 1,000 nm'],['Full-frame images','every 30 min at first, then 10 min, then 200 s']] },
      { title:'Orbit and data', rows:[['Orbit','≈ 17 × 59 Earth radii (≈ 108,000 × 373,000 km) · 13.7 days · 2:1 resonance with the Moon'],['Sectors','24° × 96°, observed for 27.4 days, two orbits'],['Downlink','Ka band, 100 Mbit/s · 0.7 m antenna · at perigee, ≈ 4 h per orbit'],['Data','public without delay, at the MAST archive']] }
    ],
    parts:{
      cams:{ name:'Cameras', desc:"Four identical cameras, lined up to cover together a 24° by 96° strip. Each is a seven-lens f/1.4 objective in front of four CCDs: enough to photograph a 24° square of sky every two seconds.", facts:["10.5 cm entrance pupil, f/1.4","24° × 24° field each","4 CCDs of 2048 × 2048 px per camera","2 s exposures, summed on board"] },
      shade:{ name:'Conical screen', desc:"In the model, a large conical screen surrounds the cameras. The mission documents describe a hood on each lens, which reduces the light from the Earth and the Moon scattered into the cameras.", facts:["Hoods against scattered light from the Earth and the Moon"] },
      bus:{ name:'Spacecraft bus', desc:"A LEOStar-2 bus built by Orbital ATK. Four reaction wheels hold the pointing to within a few arcseconds; hydrazine thrusters now and then dump the momentum built up by the pressure of sunlight.", facts:["LEOStar-2, Orbital ATK","Pointing to within 3″","Four reaction wheels, hydrazine thrusters"] },
      hga:{ name:'High-gain antenna', desc:"A 0.7 m Ka-band antenna. Data only come down at perigee, once per orbit: for a few hours, TESS pauses its observations and turns towards the Earth.", facts:["0.7 m, Ka band, 100 Mbit/s","≈ 4 h of downlink at each perigee"] },
      solar:{ name:'Solar arrays', desc:"Two wings that follow the Sun by turning about one axis.", facts:["415 W available","Steerable about one axis"] }
    }
  },
  fermi:{
    agency:'NASA and the U.S. Department of Energy, with France, Germany, Italy, Japan and Sweden', launch:'Launched 11 June 2008, Delta II, Cape Canaveral',
    sub:'Low Earth orbit, gamma rays (since 2008)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'15 m', dim:'2.9 m tall, 15 m span' },
    desc:"Gamma rays are too energetic to be reflected by a mirror. The LAT, Fermi's main instrument, catches them another way: each photon turns, in a tungsten foil, into an electron–positron pair, whose track is followed by silicon planes and whose energy is measured by a calorimeter. It sees a fifth of the sky at once and sweeps the whole sky every three hours. Its second instrument, the GBM, watches for gamma-ray bursts in every direction.",
    sourceNote:"NASA model (NASA 3D Resources repository), lightened and re-segmented here into five assemblies from its geometry and materials. It is not in metres: it is scaled to the published 15 m span; its proportions are approximate (the LAT is ≈ 1.6 m across in it, against 1.8 m in reality).",
    refs:{ fs:'Fermi Gamma-ray Space Telescope, mission fact sheet', gbm:'Fermi GBM, instrument description' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','2.9 m tall · 15 m span, arrays deployed'],['Mass','4,303 kg'],['Power','1,500 W'],['Launch','11 June 2008, Delta II Heavy, Cape Canaveral'],['Planned lifetime','5 to 10 years']] },
      { title:'Instruments', rows:[['LAT','pair-conversion telescope · 20 MeV to over 300 GeV · 16 towers in 4 × 4'],['LAT field','2.4 sr at 1 GeV, ≈ 20% of the sky'],['GBM','12 NaI and 2 BGO scintillators · ≈ 8 keV to 40 MeV'],['GBM field','more than 8 sr, the whole sky not hidden by the Earth']] },
      { title:'Orbit and data', rows:[['Orbit','≈ 565 km at launch · 25.6° inclination · 96.5 min'],['Sky survey','axis tilted about 50° north then south, on alternate orbits; sky covered almost uniformly in two orbits, ≈ 3 h'],['Downlink','Ku band, 40 Mbit/s · 10 to 11 contacts a day of 7 to 8 min'],['South Atlantic Anomaly','≈ 15% of observing time lost'],['Public data','GBM from the start; LAT since August 2009, about 14 months after launch']] }
    ],
    parts:{
      lat:{ name:'Large Area Telescope (LAT)', desc:"A particle detector rather than a telescope: 16 towers arranged in a 4 × 4 square. In the tracker, a gamma-ray photon converts in a tungsten foil into an electron and a positron, whose tracks are followed by silicon planes to recover its direction. The calorimeter below measures their energy; a shield of scintillators rejects charged particles.", facts:["20 MeV to over 300 GeV","2.4 sr field at 1 GeV","18 silicon planes per tower, tungsten in the first 16","Calorimeter: 96 CsI crystals per tower, ≈ 1,800 kg","Shield: 89 tiles and 8 ribbons of scintillator"] },
      gbm:{ name:'Burst detectors (GBM)', desc:"Fourteen detectors spread around the spacecraft, facing different directions: twelve sodium iodide crystals for low energies, two bismuth germanate ones, on opposite sides, for high energies. By comparing what each one receives, the GBM locates a gamma-ray burst and can swing Fermi towards it.", facts:["12 NaI: Ø 12.7 cm, 1.27 cm thick","2 BGO: Ø 12.7 cm, 12.7 cm thick","≈ 8 keV to 40 MeV","≈ 250 triggered bursts a year"] },
      bus:{ name:'Spacecraft bus', desc:"The module that carries the LAT and the GBM detectors, and provides power, pointing and communications.", facts:["1,500 W","Total observatory mass: 4,303 kg"] },
      ku:{ name:'Ku-band antenna', desc:"The antenna that sends down the data, mounted on a boom below the spacecraft bus.", facts:["40 Mbit/s","10 to 11 contacts a day, of 7 to 8 min"] },
      solar:{ name:'Solar arrays', desc:"Two wings deployed after launch. Since an anomaly in one array's drive mechanism in 2018, Fermi can hardly swing towards a burst on its own any more.", facts:["15 m span","Drive mechanism anomaly in 2018"] }
    }
  },
  xmm:{
    agency:'ESA', launch:'Launched 10 December 1999, Ariane 5, Kourou',
    sub:'Highly elliptical 48-hour Earth orbit, X-rays (since 1999)', src:'Model: ESA, SPICE Service (for Cosmographia); redistribution permission requested from ESA',
    cmp:{ tag:'10 m', dim:'10 m long, 16 m span' },
    desc:"XMM-Newton has three X-ray telescopes side by side, each made of 58 nested tube-shaped mirrors that the X-rays graze. They collect a lot of light: it is the X-ray observatory of choice for spectra and faint objects, while Chandra is the one for the sharpest images. A small optical and ultraviolet telescope watches the same field at the same time.",
    sourceNote:"ESA model, distributed by ESA's SPICE Service for the Cosmographia software (no licence is stated; credited here to ESA). It has been re-segmented into six assemblies from its geometry, and scaled to the published 16 m span. The mirrors are only visible through their apertures.",
    refs:{ uhb:'XMM-Newton Users Handbook, basic characteristics', model:'XMM model for Cosmographia' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','10 m long · 16 m span, arrays deployed'],['Launch mass','3.8 t'],['Construction','Dornier Satellitensysteme, prime contractor; mirrors by Media Lario'],['Launch','10 December 1999, Ariane 5, Kourou']] },
      { title:'Telescopes', rows:[['Mirrors','3 modules of 58 nested Wolter I shells, gold-coated nickel'],['Diameters','70 cm (outer shell) to 30.6 cm (inner) · 60 cm long'],['Focal length','7.5 m'],['Effective area','≈ 1,550 cm² per telescope at 1.5 keV'],['Instruments','EPIC (one pn camera, two MOS), two RGS, OM optical monitor']] },
      { title:'Orbit and operations', rows:[['Orbit','48 h · at launch ≈ 7,000 × 114,000 km altitude, inclined at 40°'],['Observing','above 46,000 km, up to ≈ 40 h at a stretch per orbit'],['Control','ESOC (Darmstadt); Perth, Kourou and Santiago stations'],['Mission','designed for 10 years; operations approved until the end of 2026']] }
    ],
    parts:{
      mirrors:{ name:'Mirror modules', desc:"Three X-ray telescopes, each made of 58 nested gold-coated nickel shells. X-rays graze them at half a degree and converge 7.5 m further on. Behind two of the three modules, gratings divert almost half of them to the RGS spectrometers.", facts:["58 shells per module, Wolter I","7.5 m focal length","≈ 1,550 cm² per telescope at 1.5 keV"] },
      om:{ name:'Optical Monitor (OM)', desc:"A small 30 cm telescope, mounted next to the X-ray mirrors. It watches the same field at the same time, in visible and ultraviolet light, from 180 to 600 nm.", facts:["30 cm","180 to 600 nm","17′ field"] },
      svm:{ name:'Service module', desc:"It carries the mirrors, power, propulsion and communications; its sunshield protects the telescopes.", facts:["3.8 t at launch, all included"] },
      solar:{ name:'Solar arrays', desc:"Two wings of three panels, which give the spacecraft its 16 m span.", facts:["16 m span"] },
      tube:{ name:'Telescope tube', desc:"A long carbon-fibre tube links the mirrors to the focal plane, 7.5 m away, and keeps them aligned.", facts:["7.5 m focal length"] },
      fpa:{ name:'Focal plane', desc:"At the end of the tube, the three EPIC cameras, one behind each telescope, and the two cameras of the RGS spectrometers. Radiators cool their CCDs.", facts:["EPIC: one pn camera, two MOS","RGS: two spectrometers"] }
    }
  },
  spitzer:{
    agency:'NASA (JPL, Caltech)', launch:'Launched 25 August 2003, Delta II, Cape Canaveral',
    sub:'Orbit around the Sun, trailing the Earth, infrared (2003–2020)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'4.5 m', dim:'4.5 m tall, Ø 2.1 m' },
    desc:"To see in the infrared, a telescope must be colder than what it looks at. Spitzer carried liquid helium that held its 85 cm telescope at 5.6 K for almost six years. Instead of circling the Earth, it followed the Earth around the Sun, slowly drifting away: far from the Earth's heat, it also cooled by radiating into space. After the helium ran out in 2009, two of its cameras kept working until 2020.",
    sourceNote:"NASA model (NASA 3D Resources repository), in metres. It has been re-segmented here into five assemblies from its geometry and materials; the primary mirror and the secondary support can be seen through the tube opening.",
    refs:{ hb:'Spitzer Telescope Handbook, chapter 3 (instruments)', thb:'Spitzer Telescope Handbook (PDF, final version)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','4.5 m tall · Ø 2.1 m'],['Launch mass','861 kg (950 kg according to the JPL fact sheet)'],['Power','500 W solar array at launch · average consumption 375 W'],['Pointing','four reaction wheels in a pyramid, gyroscopes, star trackers · 0.03″ stability'],['Launch','25 August 2003, Delta II 7920H, Cape Canaveral'],['Builders','Lockheed Martin (spacecraft, solar array) · Ball Aerospace (cryogenic telescope assembly)']] },
      { title:'Optics', rows:[['Design','Ritchey-Chrétien, two hyperbolic mirrors'],['Primary mirror','Ø 0.85 m · f/1.2 · central hole 0.32 m (14.2% of the area)'],['Focal length','10.2 m · f/12'],['Secondary','Ø 0.12 m, 0.888 m from the primary'],['Material','beryllium, mirrors and structure'],['Temperature','≈ 5.6 K (cold mission) · 27.5 K (warm mission)'],['Diffraction limit','5.5 µm']] },
      { title:'Instruments', rows:[['IRAC','four-channel camera, 3.6 to 8 µm · 5.2′ field'],['IRS','spectrograph, 5.2 to 38 µm · R ≈ 64 to 600'],['MIPS','photometer at 24, 70 and 160 µm · spectra from 55 to 95 µm'],['Warm mission','IRAC at 3.6 and 4.5 µm only, from 2009 to 2020']] },
      { title:'Orbit and data', rows:[['Orbit','around the Sun, trailing the Earth · drifts away by about 0.12 AU a year'],['Allowed pointing','between 82.5° and 120° from the Sun · ≈ 35% of the sky accessible at any one time'],['Downlink','X band, 2.2 Mbit/s · two contacts of about 45 min a day · 2 GB memory'],['Helium','ran out on 15 May 2009, after 5.75 years of cold mission'],['End of mission','30 January 2020']] }
    ],
    parts:{
      cta:{ name:'Cryogenic telescope assembly (CTA)', desc:"The cryostat and the telescope. Spitzer was launched “warm”: only the instruments and the superfluid helium tank were cold at launch. The rest cooled down in space, by radiating to the sky and with the helium vapour. The outer shell gets down to 34 K by radiation alone.", facts:["≈ 350 L of superfluid helium at launch, at ≈ 1.2 K","“Warm” launch: a smaller cryostat than those of IRAS and ISO","Outer shell at ≈ 34 K by radiation","Helium boil-off: ≈ 22 g a day","Helium ran out on 15 May 2009"] },
      tele:{ name:'Telescope', desc:"An 85 cm telescope made entirely of beryllium, mirrors and structure, so that it does not warp as it cools. A mechanism moves the secondary mirror to focus. The three instruments share the focal plane, in a chamber behind the primary mirror.", facts:["Ø 0.85 m, 10.2 m focal length (f/12)","12 cm secondary, 0.89 m from the primary","Beryllium","≈ 5.6 K during the cold mission"] },
      bus:{ name:'Spacecraft bus', desc:"The octagonal module below the telescope, warm, built by Lockheed Martin. It carries the electronics, the four reaction wheels and the star trackers. Blankets and thermal shields limit the heat rising towards the cryostat.", facts:["Four reaction wheels in a pyramid","Attitude control gas: 15.59 kg of nitrogen at launch","2 GB memory"] },
      hga:{ name:'High-gain antenna', desc:"A fixed X-band antenna under the spacecraft bus. The recorded data were sent down once or twice a day, through NASA's Deep Space Network.", facts:["2.2 Mbit/s","Two contacts of about 45 min a day","≈ 1.1 GB of data a day"] },
      solar:{ name:'Solar array and sunshield', desc:"Always turned towards the Sun, it provides power and keeps the telescope in shade. It is cantilevered from the spacecraft bus, with no contact with the cold cryostat.", facts:["500 W at launch","Attached to the spacecraft bus only"] }
    }
  },
  chandra:{
    agency:'NASA, operated by the Smithsonian Astrophysical Observatory', launch:'Launched 23 July 1999, Space Shuttle Columbia',
    sub:'Highly elliptical Earth orbit, X-rays (since 1999)', src:'Model: NASA 3D Resources (public domain)',
    cmp:{ tag:'13.8 m', dim:'13.8 m long, 19.5 m span' },
    desc:"X-rays only reflect when they graze a surface. Chandra therefore focuses them with four pairs of nested, tube-shaped mirrors that they skim at a very shallow angle, then sends them 10 m further on to its detectors. Since 1999 it has observed gas at millions of degrees: supernova remnants, galaxy clusters, matter around black holes. Its very elongated orbit takes it more than a third of the way to the Moon, far from the radiation belts.",
    sourceNote:"NASA model (NASA 3D Resources repository), in metres. It has been re-segmented here into six assemblies from its geometry and materials; it contains the four mirror shells.",
    refs:{ cspecs:'Chandra Specifications (press kit)', pog:'Proposers\' Observatory Guide, introduction', tvis:'Proposers\' Observatory Guide, visibility constraints', about:'About Chandra (instrument characteristics)', cuc:'Chandra Users\' Committee, May 2026 (mission status)' },
    sections:[
      { title:'Spacecraft', rows:[['Dimensions','13.8 m long · 19.5 m span, arrays deployed'],['Mass','4,800 kg'],['Power','two wings of three panels, 2,350 W · three nickel-hydrogen batteries'],['Pointing','six reaction wheels · 0.25″ stability'],['Launch','23 July 1999, Space Shuttle Columbia'],['Builder','TRW; programme managed by NASA Marshall']] },
      { title:'Optics', rows:[['Design','Wolter type I, grazing incidence'],['Mirrors','four nested paraboloid–hyperboloid pairs · each 83.3 cm long'],['Largest diameter','1.2 m'],['Focal length','10 m'],['Mirror mass','956.4 kg'],['Sharpness','0.5″ full width at half maximum'],['Effective area','800 cm² at 0.25 keV · 400 cm² at 5 keV']] },
      { title:'Instruments', rows:[['ACIS','10 CCDs in two arrays · imaging and spectroscopy'],['HRC','microchannel plates, wide field, high resolution'],['HETG','transmission grating, resolving power 60 to 1,000'],['LETG','low-energy grating, resolving power 40 to 2,000'],['Status in 2026','nominal, except HRC-S (halted since October 2025)']] },
      { title:'Orbit and data', rows:[['Original orbit','10,000 × 140,161 km · 28.5° inclination'],['Orbit in 2025','perigee ≈ 6,680 km · apogee ≈ 142,000 km'],['Period','63.5 h'],['Above the radiation belts','≈ 70% of the time'],['Forbidden pointing','within 46.2° of the Sun'],['Recorder','1.8 Gbit · emptied about every 8 h'],['Exclusive access','six months for the observer, then public']] }
    ],
    parts:{
      door:{ name:'Sunshade door', desc:"The lid that protected the mirrors during launch. It opened once and for all on 12 August 1999; open, it also screens out sunlight.", facts:["Opened 12 August 1999","≈ 2.7 m, 54 kg (9 feet, 120 pounds)"] },
      bus:{ name:'Spacecraft bus', desc:"The octagonal module around the mirrors. It provides power, pointing, communications and propulsion. Its engines took Chandra to its very elongated orbit after release from the Shuttle.", facts:["Six reaction wheels, two inertial reference units","Aspect camera: 1.4° × 1.4° field","Two low-gain antennas","1.8 Gbit recorder"] },
      hrma:{ name:'Mirrors (HRMA)', desc:"Chandra's heart: four pairs of nested, tube-shaped mirrors. X-rays first graze a paraboloid, then a hyperboloid, at a very shallow angle, and converge 10 m further on. Just behind, two gratings can be moved into the beam to turn it into a spectrum.", facts:["Four nested pairs, 1.2 m across for the largest","10 m focal length","956.4 kg"] },
      oba:{ name:'Optical bench', desc:"The long tube that holds the detectors 10 m behind the mirrors, very stably. X-rays travel through it without meeting any other optics.", facts:["Keeps mirrors and focus 10 m apart"] },
      isim:{ name:'Science instrument module', desc:"At the end of the tube, a moving table puts one of the two cameras at the focus: ACIS (CCDs) or HRC (microchannel plates).", facts:["ACIS: 10 CCDs","HRC: very high resolution imaging"] },
      solar:{ name:'Solar arrays', desc:"Two wings of three silicon panels, deployed after release, and three batteries to store the energy.", facts:["2,350 W","Three 40 Ah nickel-hydrogen batteries"] }
    }
  },
  gaia:{
    agency:'ESA', launch:'Launched 19 December 2013, Soyuz-Fregat, Kourou',
    sub:'Lagrange point L2 (2014–2025), astrometry in visible light', src:'Model: Toni Sagristà, Gaia Sky (CC BY)',
    cmp:{ tag:'Ø ≈ 10 m', dim:'Ø ≈ 10 m (sunshield)' },
    desc:"Gaia measured the position, distance and motion of nearly two billion stars. The spacecraft spun once every six hours: its two telescopes, looking in directions 106.5° apart, swept the whole sky as it turned. Observations ended in January 2025.",
    sourceNote:"Model created by Toni Sagristà for Gaia Sky, the mission's visualisation software. The parts correspond to the named objects in the original file.",
refs:{ end:'Gaia passivation (27 March 2025)' },
    sections:[
      { title:'Spacecraft', rows:[['Deployed sunshield','Ø 10.2 m'],['Launch mass','2,030 kg, including 710 kg of payload and 400 kg of propellant'],['End of observations','15 January 2025'],['Retired','27 March 2025, on an orbit around the Sun']] },
      { title:'Optics', rows:[['Telescopes','2 three-mirror anastigmats, 10 mirrors in all'],['Primary mirrors','1.45 × 0.50 m each'],['Focal length','35 m'],['Basic angle','106.5°'],['Material','silicon carbide']] },
      { title:'Focal plane', rows:[['Detectors','106 CCDs · nearly a billion pixels'],['Size','0.42 × 0.92 m'],['Temperature','170 K, passively cooled'],['Breakdown','62 astrometry · 14 sky mapper · 14 BP/RP · 12 RVS · 4 monitoring'],['Plate scale','58.9 × 176.8 mas per pixel']] },
      { title:'Scanning law', rows:[['Spin','1 turn in 6 h'],['Spin axis','45° from the Sun'],['Precession','≈ 63 days'],['Orbit','Lissajous around L2, period ≈ 180 days']] },
      { title:'Power and catalogues', rows:[['Solar arrays','12.8 m², up to 1,910 W at end of life'],['Clock','rubidium, 10 MHz'],['Target precision','down to 24 µas'],['Gaia DR3 (2022)','≈ 1.8 billion sources'],['Gaia DR4','planned for 2 December 2026']] }
    ],
    parts:{
      sunshield:{ name:'Deployable sunshield', desc:"A skirt of twelve panels that opened like a parasol after launch. It keeps the telescopes in permanent shadow at a constant temperature: the slightest expansion would spoil angle measurements good to a millionth of a degree.", facts:["Ø 10.2 m when deployed", "12 rigid carbon-composite frames", "Two insulating blankets, of 2 and 5 layers"] },
      solar:{ name:'Solar panels', desc:"The cells are on the sunlit face, underneath the spacecraft in this view. Because Gaia's axis keeps a fixed 45° angle to the Sun, the illumination never changes.", facts:["Triple-junction cells, 12.8 m²", "Up to 1,910 W at end of life", "Panels on 8 of the 12 sunshield frames"] },
      svmbase:{ name:'Phased-array antenna', desc:"Under the spacecraft, facing the Earth. A steerable dish would have shaken Gaia, so the beam is steered electronically, with no moving parts, while the spacecraft spins.", facts:["X band, 8.7 Mbit/s", "No moving parts"] },
      svm:{ name:'Service module', desc:"The ring that carries the electronics, the tanks and a rubidium atomic clock to time-stamp every measurement. Cold-nitrogen micro-thrusters keep the spin extremely regular.", facts:["Rubidium atomic clock (10 MHz)", "2 × 6 cold-gas micro-thrusters"] },
      tent:{ name:'Thermal tent', desc:"The shell around the payload. It protects it from micrometeoroids and radiation, and leaves only two openings for the two telescopes to look through.", facts:["Openings for the 2 telescopes and the focal plane", "Carbon composite and aluminium sandwich"] },
      torus:{ name:'Optical bench (torus)', desc:"A silicon-carbide ring about 3 m across, assembled from 17 brazed segments. It carries the ten mirrors of the two telescopes and the focal plane, and keeps the angle between the two lines of sight fixed.", facts:["Ø ≈ 3 m, quasi-octagonal", "17 silicon-carbide segments", "Carries both telescopes and the focal plane"] },
      focal:{ name:'Focal plane and instruments', desc:"The largest camera sent into space at the time of its launch. The images from both telescopes land on the same CCD mosaic; stars cross it in a line as the spacecraft turns.", facts:["106 CCDs, 938 million pixels", "0.42 × 0.92 m"] }
    }
  }
};
