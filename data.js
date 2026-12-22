/* NORTHTRACE — shared English content, adapted from the supplied PCB materials.
   NORTHTRACE is a neutral concept brand. No source logo, brand mark, certificate
   graphic or third-party logo file is used by the website. */
window.NORTHTRACE = {
  brand: 'NORTHTRACE',
  descriptor: 'PCB Fabrication & Assembly',
  origin: 'Fuyong, Shenzhen',
  certifications: [
    'ISO 9001:2015', 'IATF 16949', 'ISO 14001:2015', 'ISO 13485-aligned',
    'UL 796 recognized', 'IPC Class 2/3', 'RoHS & REACH'
  ],
  stats: {
    campus: '45,000 m²',
    people: '600+',
    smt: '9',
    dip: '4',
    cph: '80,000',
    placements: '8M',
    layers: '32',
    countries: '60+',
    customers: '150,000',
    delivered: '500,000+',
    otd: '99.2%',
    fpy: '98.7%'
  },
  navigation: [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Selected builds', href: '#builds' },
    { label: 'Industries', href: '#industries' },
    { label: 'Quality', href: '#quality' },
    { label: 'Factory', href: '#factory' }
  ],
  capabilities: {
    fabrication: {
      number: '01', title: 'Fabrication', kicker: 'Bare board to 32 layers',
      summary: 'From two-layer prototypes to 32-layer backplanes, with heavy copper up to 12 oz for industrial power designs and up to 20 oz for dedicated power applications.',
      items: [
        { label: 'Max layers', value: '32L', note: 'Multilayer, HDI and backplanes' },
        { label: 'Heavy copper', value: '12 oz', note: '20 oz for power applications' },
        { label: 'Min line / space', value: '2.5 mil', note: 'Advanced HDI capability' },
        { label: 'Laser microvia', value: '75 µm', note: 'Stacked and staggered HDI' },
        { label: 'Impedance control', value: '±5%', note: 'Up to 100 Ω differential' },
        { label: 'Surface finishes', value: '6+', note: 'ENIG, HASL, OSP, immersion Ag / Sn, hard / soft gold' }
      ]
    },
    assembly: {
      number: '02', title: 'SMT & Assembly', kicker: '8 million placements a day',
      summary: 'Nine SMT lines and four DIP lines, from 01005 passives and 0.4 mm BGA pitch to wave, selective and hand soldering.',
      items: [
        { label: 'Placement speed', value: '80k CPH', note: 'ASM SIPLACE X4iS & Yamaha YSM20R' },
        { label: 'Daily capacity', value: '8M', note: 'Placements per day across 9 SMT lines' },
        { label: 'Min passive', value: '01005', note: '0.3 mm BGA / 0.4 mm QFN routing' },
        { label: 'DIP lines', value: '4', note: 'Wave, selective and hand soldering' },
        { label: 'Conformal coating', value: 'Selective', note: 'Acrylic, silicone, urethane, parylene' },
        { label: 'Turnkey scope', value: 'BOM → box', note: '5,000+ verified supplier relationships' }
      ]
    },
    materials: {
      number: '03', title: 'Materials', kicker: 'The right laminate for the environment',
      summary: 'We specify for the application — not for the cheapest bill of materials. Thermal class, Dk stability, CTI and CAF resistance all enter the stack-up conversation.',
      items: [
        { label: 'FR-4', value: 'Standard', note: 'General-purpose rigid boards' },
        { label: 'High-Tg FR-4', value: '170–180°C', note: 'Lead-free reflow and industrial duty' },
        { label: 'Polyimide', value: '250°C+', note: 'Extreme temperatures and flex circuits' },
        { label: 'Rogers / PTFE', value: 'Low loss', note: 'RF, microwave and high-speed designs' },
        { label: 'Metal-core IMS', value: 'Al / Cu base', note: 'Thermal management for power electronics' },
        { label: 'Rigid-flex', value: 'up to 8L', note: '0.1 mm min bend radius, no-flow prepreg' }
      ]
    },
    inspection: {
      number: '04', title: 'Inspection & Test', kicker: 'Three independent gates before shipment',
      summary: 'Inline 3D SPI, 3D AOI, digital X-ray and electrical test work together so defects are found at the station where they happen — not at your dock.',
      items: [
        { label: 'Solder paste inspection', value: '100%', note: 'Koh Young 3D SPI on every pad' },
        { label: 'Optical inspection', value: '100%', note: 'Omron VT-RNS and SAKI BF-18D' },
        { label: 'X-ray', value: 'BGA / QFN', note: 'Nordson DAGE void and bridge analysis' },
        { label: 'Electrical test', value: 'ICT + FCT', note: 'Agilent i3070, flying probe, custom jigs' },
        { label: 'First-pass yield', value: '98.7%', note: 'Industrial builds, SPC-monitored' },
        { label: 'Traceability', value: 'Every board', note: 'Serialization, reports, photo archive, CoC' }
      ]
    }
  },
  capabilityOrder: ['fabrication', 'assembly', 'materials', 'inspection'],
  industries: [
    { id: 'industrial', name: 'Industrial Control', headline: '12 oz heavy copper. 32-layer backplanes.', copy: 'PLCs, servo drives, VFDs and gateways engineered for continuous duty across a −40°C to +125°C operating window.', tags: ['Heavy copper', 'High-Tg', 'IPC Class 2/3'] },
    { id: 'telecom', name: 'Telecom & 5G', headline: 'Signal integrity at GHz speeds.', copy: '5G AAUs, optical line cards, switches and routers on Rogers, Megtron 6 and Isola laminates with TDR-verified impedance.', tags: ['32L backplanes', 'Low-loss RF', '±5% impedance'] },
    { id: 'iot', name: 'IoT & Wireless', headline: 'Smaller. Smarter. Connected.', copy: 'Wearables, cellular gateways and sensor nodes built with rigid-flex, 75 µm microvias and Rogers + FR-4 hybrid stack-ups.', tags: ['Rigid-flex', '75 µm vias', '4G / 5G / LoRa / BLE'] },
    { id: 'consumer', name: 'Consumer Electronics', headline: 'NPI to volume, without the cliff.', copy: 'Smart devices, audio, wearables and accessories with any-layer HDI, 01005 placement and eight million placements per day.', tags: ['01005', 'HDI', '8M placements / day'] },
    { id: 'automotive', name: 'Automotive', headline: 'IATF 16949. PPAP & IMDS ready.', copy: 'Engine control units, ADAS, infotainment and power modules from a plant that has served tier-1 automotive suppliers.', tags: ['IATF 16949', 'PPAP', 'IMDS'] },
    { id: 'medical', name: 'Medical', headline: 'Traceable from first article to final pack.', copy: 'Patient monitors, diagnostic systems and serialized medical electronics produced under ISO 13485-aligned processes.', tags: ['Serialization', 'Traceability', 'ISO 13485-aligned'] }
  ],
  process: [
    { number: '01', title: 'Files & DFM', copy: 'Gerber, BOM and placement data reviewed for manufacturability and cost. Actionable DFM feedback in 24 hours.' },
    { number: '02', title: 'Fabrication', copy: 'Laser drilling, sequential lamination, copper-weight-specific etching and the finish your application requires.' },
    { number: '03', title: 'SMT & Through-hole', copy: '100% SPI, high-speed placement, reflow, wave or selective soldering and conformal coating when needed.' },
    { number: '04', title: 'Test', copy: 'AOI, digital X-ray, ICT, flying probe and custom functional test matched to your design and volumes.' },
    { number: '05', title: 'Finish & Ship', copy: 'Final inspection, CoC and test reports, global logistics. 99.2% on-time delivery.' }
  ],
  qualityGates: [
    { code: 'IQC', title: 'Incoming quality control', copy: 'Bare boards and components are checked on arrival: visual, dimensional, coupon and solderability verification.' },
    { code: 'SPI', title: '3D solder paste inspection', copy: 'Koh Young measures paste volume, height, area and alignment on every pad before reflow.' },
    { code: 'AOI', title: 'Automated optical inspection', copy: 'Omron and SAKI systems catch missing parts, polarity, offset and solder-joint defects on every board.' },
    { code: 'X-RAY', title: 'Hidden-joint inspection', copy: 'Nordson DAGE X-ray checks BGA and QFN voids, bridge detection and solder-ball shape.' },
    { code: 'ICT / FCT', title: 'Electrical & functional test', copy: 'Agilent i3070, Takaya flying probe and custom test jigs validate continuity, power and real operating conditions.' },
    { code: 'FVI / OQC', title: 'Final release', copy: 'IPC-A-610 Class 2/3 visual criteria, packaging, labeling, CoC and test reports before shipment.' }
  ],
  milestones: [
    { year: '01', title: 'Start in Bao’an', copy: 'Began as an electronic components distributor in Shenzhen with a team of 12 people.' },
    { year: '02', title: 'Enter PCB fabrication', copy: 'Installed the first fabrication line, producing double-sided and 4-layer boards.' },
    { year: '03', title: 'Add turnkey SMT', copy: 'Opened the first SMT line with Yamaha placers and grew from bare board to finished assembly.' },
    { year: '04', title: 'Fuyong campus', copy: 'Moved into a 45,000 m² facility, earned ISO 9001 certification and expanded to six SMT lines.' },
    { year: '05', title: 'Automotive & UL', copy: 'Received UL 796 recognition and IATF 16949 certification; began serving tier-1 automotive suppliers.' },
    { year: '06', title: 'Scale with traceability', copy: 'Reached 150,000 customers in 60+ countries; added 3D AOI and X-ray on every production line.' },
    { year: '07', title: '500,000+ delivered', copy: 'Today: 600+ employees, 9 SMT lines, 4 DIP lines and capacity for 13,000+ items per month.' }
  ],
  factory: {
    headline: 'A 45,000 m² plant. One floor between your design and the real world.',
    copy: 'The Fuyong campus in Shenzhen brings fabrication, SMT, DIP, inspection, conformal coating and box build under one roof. More than 600 people run nine SMT lines and four DIP lines here — with the same traceability discipline whether you order one panel or fifty thousand boards.',
    facts: [
      { value: '45,000 m²', label: 'Campus in Fuyong, Shenzhen' },
      { value: '600+', label: 'Engineers, technicians and staff' },
      { value: '60+', label: 'Export countries served' },
      { value: '500,000+', label: 'Products delivered worldwide' }
    ],
    photoTall: 'assets/images/factory/factory-line-tall.jpg',
    photoWide: 'assets/images/factory/factory-line-wide.jpg',
    photoOperator: 'assets/images/factory/factory-operator.jpg'
  },
  categories: [
    { id: 'all', label: 'All builds' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'telecom', label: 'Telecom & IoT' },
    { id: 'consumer', label: 'Audio & Consumer' },
    { id: 'fabrication', label: 'Fabrication' }
  ],
  products: [
    {
      id: 'industrial-controller', name: 'Industrial Control Board', category: 'industrial', categoryLabel: 'Industrial',
      tags: ['16-bit MCU', 'Mixed assembly', 'Factory automation'],
      summary: 'A compact embedded controller for factory automation, with a mixed-technology layout and clean I/O fan-out.',
      description: 'Designed around a 16-bit microcontroller core, this controller board combines SMD logic with through-hole connectors for embedded control, machine I/O and production equipment.',
      specs: [{ label: 'Application', value: 'PLC & embedded control' }, { label: 'Assembly', value: 'SMT + through-hole' }, { label: 'Finish', value: 'Green solder mask · ENIG' }, { label: 'Validation', value: 'AOI · X-ray · functional test' }]
    },
    {
      id: 'motor-driver', name: 'Motor Driver Power Stage', category: 'industrial', categoryLabel: 'Industrial',
      tags: ['Motion control', 'Power stage', 'Compact module'],
      summary: 'A dense motor-driver module pairing a multi-channel driver stage with a tightly packed power layout.',
      description: 'Built for small brushed DC drives and motion-control modules, this compact board places the driver ICs, bulk passives and protection devices on a narrow footprint with a clear high-current path.',
      specs: [{ label: 'Use', value: 'Robotics & motion control' }, { label: 'Layout', value: 'Compact power stage' }, { label: 'Assembly', value: 'SMT + through-hole' }, { label: 'Finish', value: 'Green solder mask' }]
    },
    {
      id: 'rs485-interface', name: 'RS-485 Interface Board', category: 'industrial', categoryLabel: 'Industrial',
      tags: ['RS-485', 'Differential bus', 'Industrial I/O'],
      summary: 'A rugged serial-interface board laid out for clean signal separation and long-run industrial communication.',
      description: 'A differential RS-485 bus interface with clearly routed signal paths, protection components and terminal connections — designed for reliable serial links in electrically noisy environments.',
      specs: [{ label: 'Interface', value: 'RS-485' }, { label: 'Use', value: 'Industrial networking' }, { label: 'Finish', value: 'Green solder mask' }, { label: 'Assembly', value: 'SMT + through-hole' }]
    },
    {
      id: 'arm-cellular-board', name: 'ARM Control & Cellular Board', category: 'telecom', categoryLabel: 'Telecom & IoT',
      tags: ['ARM host', 'GSM / GPRS', 'Edge gateway'],
      summary: 'An ARM host and cellular modem on one compact board for edge gateways, remote monitoring and field data links.',
      description: 'An ARM application processor meets a GSM/GPRS modem, microSD storage and USB/display expansion on one black-solder-mask board — a versatile platform for edge gateways and industrial telemetry.',
      specs: [{ label: 'Core', value: 'ARM host + GSM / GPRS' }, { label: 'Storage', value: 'microSD' }, { label: 'Ports', value: 'USB · display · UART · audio' }, { label: 'Use', value: 'Edge gateway & telemetry' }]
    },
    {
      id: 'cellular-iot-node', name: 'Cellular IoT Node', category: 'telecom', categoryLabel: 'Telecom & IoT',
      tags: ['STM32', 'GSM module', 'Antenna pigtail'],
      summary: 'A rapid-development cellular node with an STM32 host, GSM radio and antenna pigtail for connected sensors.',
      description: 'An STM32 host, cellular module and U.FL antenna assembly make this green board a ready platform for connected sensors, remote assets and low-volume IoT deployment.',
      specs: [{ label: 'MCU', value: 'STM32' }, { label: 'Radio', value: 'GSM / GPRS' }, { label: 'Antenna', value: 'U.FL coax pigtail' }, { label: 'Use', value: 'IoT prototypes' }]
    },
    {
      id: 'gps-telemetry', name: 'GPS & SD Telemetry Module', category: 'telecom', categoryLabel: 'Telecom & IoT',
      tags: ['GPS', 'SD logging', 'Serial UART'],
      summary: 'A compact positioning and logging module combining GPS reception with SD-card storage for field records.',
      description: 'GPS reception, SD-card data logging and serial connectivity share a small, angled board. It is suited to asset tracking, field instrumentation and remote data-acquisition prototypes.',
      specs: [{ label: 'Positioning', value: 'GPS' }, { label: 'Storage', value: 'SD card' }, { label: 'Interface', value: 'Serial UART' }, { label: 'Use', value: 'Tracking & data logging' }]
    },
    {
      id: 'antenna-array', name: 'Four-Element Microstrip Antenna Array', category: 'telecom', categoryLabel: 'Telecom & IoT',
      tags: ['4 patch elements', 'Microstrip feed', 'RF evaluation'],
      summary: 'A planar four-element antenna array on a low-loss substrate, fabricated for RF evaluation and beamforming research.',
      description: 'Four copper patch elements and a corporate microstrip feed network form a clean, planar array. It is a useful reference for RF front-end evaluation, beamforming experiments and microwave teaching.',
      specs: [{ label: 'Elements', value: '4 patch elements' }, { label: 'Feed', value: 'Microstrip corporate feed' }, { label: 'Application', value: 'RF & microwave' }, { label: 'Finish', value: 'ENIG' }]
    },
    {
      id: 'audio-amplifier', name: 'Stereo Audio Amplifier Board', category: 'consumer', categoryLabel: 'Audio & Consumer',
      tags: ['Stereo', 'Heatsinked output', 'Screw terminals'],
      summary: 'A mixed-technology audio amplifier board with bulk capacitors, heatsinked output devices and terminal-block connections.',
      description: 'Large bulk capacitors, a heatsinked output stage and spacious terminal-block I/O give this stereo amplifier board an approachable, service-friendly layout for audio prototyping and small-batch systems.',
      specs: [{ label: 'Channels', value: 'Stereo' }, { label: 'Output stage', value: 'Heatsinked' }, { label: 'Connections', value: 'Screw-terminal I/O' }, { label: 'Assembly', value: 'Mixed technology' }]
    },
    {
      id: 'octagonal-led-board', name: 'Octagonal LED Evaluation Board', category: 'consumer', categoryLabel: 'Audio & Consumer',
      tags: ['8-sided form', 'Decorative silkscreen', 'Evaluation board'],
      summary: 'An eight-sided black carrier board with a bold white silkscreen and multiple headers for lighting and display prototyping.',
      description: 'A custom octagonal outline, white decorative silkscreen and a ring of pin headers make this board a distinctive evaluation platform for LED, lighting and display-development experiments.',
      specs: [{ label: 'Form', value: 'Octagonal, 8 sides' }, { label: 'Headers', value: '5 × pin headers' }, { label: 'Finish', value: 'Black mask · white silkscreen' }, { label: 'Use', value: 'LED & display prototyping' }]
    },
    {
      id: 'optical-dac-board', name: 'Optical-to-Analog Converter Board', category: 'consumer', categoryLabel: 'Audio & Consumer',
      tags: ['Optical input', 'Analog output', 'Custom contour'],
      summary: 'A compact optical-to-analog converter laid out on a custom-contoured PCB with a clean signal chain.',
      description: 'A small converter board that takes an optical digital signal and delivers an analog output. Its irregular outline, accessible test points and well-grouped components make it easy to integrate into audio and signal-chain prototypes.',
      specs: [{ label: 'Function', value: 'Optical → analog' }, { label: 'Format', value: 'Compact daughterboard' }, { label: 'Finish', value: 'Green solder mask' }, { label: 'Use', value: 'Audio & signal chain' }]
    },
    {
      id: 'five-mask-set', name: 'Five-Color Solder Mask Set', category: 'fabrication', categoryLabel: 'Fabrication',
      tags: ['Solder-mask study', 'Bare PCB', 'Sample build'],
      summary: 'One bare-board design produced in five solder-mask colors — a direct way to compare finish, contrast and assembly visibility.',
      description: 'The same board layout repeated in green, red, black, white and blue solder masks. A useful reference for color selection, silkscreen contrast and solder-mask appearance before committing a production order.',
      specs: [{ label: 'Variants', value: 'Green · Red · Black · White · Blue' }, { label: 'Type', value: 'Bare PCB' }, { label: 'Delivery', value: 'Sample / low volume' }, { label: 'Finish', value: 'ENIG / HASL options' }]
    },
    {
      id: 'flex-interconnect', name: 'Flexible Printed Circuit', category: 'fabrication', categoryLabel: 'Fabrication',
      tags: ['Polyimide', 'Custom contour', 'Fine pitch'],
      summary: 'A custom-contoured orange polyimide flex circuit with fine-pitch traces for tight or dynamic interconnects.',
      description: 'A flexible polyimide board shaped around its enclosure, with gold-finished contact fingers and fine traces. It is designed to fold into tight assemblies where a rigid board and connector would waste space.',
      specs: [{ label: 'Type', value: 'Flexible printed circuit' }, { label: 'Base', value: 'Polyimide' }, { label: 'Profile', value: 'Custom contour' }, { label: 'Use', value: 'Compact interconnects' }]
    },
    {
      id: 'rigid-flex-board', name: 'Rigid-Flex Interconnect Board', category: 'fabrication', categoryLabel: 'Fabrication',
      tags: ['Rigid-flex', 'Connector-free', 'Space saving'],
      summary: 'A rigid-flex assembly that joins populated rigid sections to a flexible tail, removing a board-to-board connector.',
      description: 'Polyimide flex layers bridge rigid sections into one continuous circuit. The construction saves connectors and space while enabling folding, hinged or curved product architectures.',
      specs: [{ label: 'Construction', value: 'Rigid + polyimide flex' }, { label: 'Interconnect', value: 'Board-to-flex' }, { label: 'Finish', value: 'Green solder mask' }, { label: 'Use', value: 'Space-constrained devices' }]
    },
    {
      id: 'multilayer-stack', name: 'Multilayer Production Stack', category: 'fabrication', categoryLabel: 'Fabrication',
      tags: ['Multilayer', 'Bare boards', 'Batch production'],
      summary: 'A production stack of identical multilayer bare boards, ready for parallel assembly and electrical test.',
      description: 'Repeated multilayer boards straight from fabrication, showing uniform routing, solder mask and legend across a production batch. Designed for high-volume assembly and automated electrical test.',
      specs: [{ label: 'Type', value: 'Multilayer bare boards' }, { label: 'Finish', value: 'Green solder mask' }, { label: 'Format', value: 'Batch / multi-up' }, { label: 'Use', value: 'Volume production' }]
    }
  ],
  styleAProducts: ['industrial-controller', 'antenna-array', 'audio-amplifier', 'five-mask-set', 'arm-cellular-board', 'rigid-flex-board', 'cellular-iot-node', 'multilayer-stack', 'motor-driver'],
  styleBProducts: ['arm-cellular-board', 'antenna-array', 'audio-amplifier', 'five-mask-set', 'industrial-controller', 'cellular-iot-node', 'octagonal-led-board', 'rigid-flex-board', 'motor-driver', 'rs485-interface', 'gps-telemetry', 'optical-dac-board', 'flex-interconnect', 'multilayer-stack'],
  styleCProducts: ['industrial-controller', 'rs485-interface', 'cellular-iot-node', 'antenna-array', 'audio-amplifier', 'octagonal-led-board', 'five-mask-set', 'flex-interconnect', 'rigid-flex-board']
};
