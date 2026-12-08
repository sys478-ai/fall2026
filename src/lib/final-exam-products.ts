export const PRODUCT_IMAGE_WIDTH = 1122;
export const PRODUCT_IMAGE_HEIGHT = 1402;

export const PRODUCT_DISCLAIMER =
  'Fictional concept product. Described capabilities are hypothetical design assumptions, not validated performance claims.';

export interface FinalExamProfileField {
  label: string;
  text: string;
}

export interface FinalExamProduct {
  id: string;
  name: string;
  image: string;
  fields: FinalExamProfileField[];
}

export interface FinalExamPair {
  id: string;
  domain: string;
  products: [FinalExamProduct, FinalExamProduct];
}

export interface FinalExamTeam {
  id: string;
  label: string;
  title: string;
  question: string;
  pairs: FinalExamPair[];
}

const PROFILE_LABELS = [
  'Purpose',
  'Purchasers and users',
  'What it senses',
  'What it learns',
  'How it responds',
  'Power and connectivity',
  'Data and records',
] as const;

function product(
  id: string,
  name: string,
  image: string,
  texts: [string, string, string, string, string, string, string]
): FinalExamProduct {
  return {
    id,
    name,
    image: `/fall2026/images/final-exam/${image}`,
    fields: PROFILE_LABELS.map((label, index) => ({ label, text: texts[index] })),
  };
}

function pair(domain: string, left: FinalExamProduct, right: FinalExamProduct): FinalExamPair {
  return { id: `${left.id}-${right.id}`, domain, products: [left, right] };
}

export const FINAL_EXAM_TEAMS: FinalExamTeam[] = [
  {
    id: 'autonomous-action',
    label: 'Team 1',
    title: 'Autonomous action',
    question: 'What should a device be empowered to do autonomously?',
    pairs: [
      pair(
        'Exoskeleton support',
        product('assist-walk', 'AssistWalk', 'assist-walk.png', [
          'A wearable exoskeleton intended to support people walking during rehabilitation or everyday mobility.',
          'Individuals, families or rehabilitation clinics; the wearer and relevant clinicians use the device.',
          'Joint position, movement, force and potentially muscle activity.',
          '**Learns the wearer\'s movement patterns** and **adapts support in response to deviations or physical disturbances**.',
          'Adjusts the timing, direction or amount of **physical support in real time**.',
          'Battery-powered; **local control does not depend on the internet**. Motors also require energy.',
          '**Learned adjustments are retained on the device**; the amount of movement and event history stored is a design choice.',
        ]),
        product('lift-assist', 'LiftAssist', 'assist-walk-company.png', [
          'A wearable exoskeleton intended to support workers performing repetitive lifting and carrying tasks.',
          'Warehouse operators and other employers purchase and configure the devices; employees wear them.',
          'Body movement, joint position, load and force.',
          '**Learns worker-specific movement patterns** and **adapts assistance** as tasks and physical conditions change.',
          '**Adjusts physical support** during lifting, carrying and other movements.',
          'Battery-powered; **movement control and adaptation operate locally without internet access**.',
          '**Learned settings may be retained**. Whether performance or intervention histories can be reviewed by employers is a design choice.',
        ])
      ),
      pair(
        'Assistance robots',
        product('carebot', 'CareBot', 'carebot.png', [
          'A home assistance robot intended to support everyday household activities and independent living.',
          'Individuals or families purchase the robot; household members and visitors interact with it.',
          'Joint position, motor feedback, contact force and nearby obstacles.',
          '**Adapts corrective movements** when it encounters **unexpected resistance, environmental changes or mechanical disturbances**.',
          'Slows down, **adjusts its grip, changes its path or modifies the force** it applies within its configured limits.',
          'Battery-powered or rechargeable; **corrective control operates locally without an internet connection**.',
          '**Stores learned adjustments**. The amount of sensor history and intervention records available for review is unspecified.',
        ]),
        product('factory-shield', 'FactoryShield', 'carebot-factory.png', [
          'An adaptive industrial robot controller intended to reduce production interruptions caused by unexpected disturbances or mechanical faults.',
          'Manufacturers purchase and configure the system; production workers, technicians and supervisors interact with it.',
          'Motor feedback, joint position, contact force and equipment movement.',
          '**Learns corrective movements during operation** when **physical behavior differs from expectations**.',
          '**Adjusts motion, timing or force** within configured limits; may pause or stop if required by separate safety controls.',
          'Powered by industrial equipment; **fast local control can operate independently of cloud services**.',
          '**Learned corrections and selected event records** may be retained for maintenance; logging requirements are a design choice.',
        ])
      ),
      pair(
        'Wildlife and crops',
        product('trail-guard', 'TrailGuard', 'trail-guard-2.png', [
          'Solar-powered devices intended to reduce unexpected encounters between people and wildlife at campsites and trails.',
          'Campers, campsite operators or park managers; visitors and wildlife are affected by the devices.',
          'Movement and environmental sounds in the immediate surroundings.',
          '**Learns recurring patterns of local activity** and **detects departures** from those patterns.',
          'Activates a warning light or audible alert, or produces light or sound intended to deter approaching animals.',
          '**Solar-powered** with local energy storage; **operates independently without internet or a local network**.',
          '**Raw sensor streams need not be retained**. The device may keep event counts or brief records for inspection.',
        ]),
        product('agri-guard', 'AgriGuard', 'trail-guard-big-ag.png', [
          'Distributed autonomous devices intended to protect crops from wildlife and pests on commercial farms.',
          'Farm owners or agricultural businesses purchase and configure the devices; farm workers maintain them.',
          'Movement and sound near fields; sensing capabilities depend on the device configuration.',
          '**Learns recurring patterns of local animal activity** and **detects unusual changes**.',
          'Displays warnings or activates localized light or sound deterrents.',
          '**Solar-powered** devices can **operate independently in remote fields**; optional connectivity may support maintenance.',
          '**Raw signals need not be stored**. Event summaries may be retrieved by farm personnel.',
        ])
      ),
    ],
  },
  {
    id: 'privacy',
    label: 'Team 2',
    title: 'Privacy',
    question: 'What can others learn about people even when raw sensor data remains on the device?',
    pairs: [
      pair(
        'Sound and attention',
        product('focus-buds', 'FocusBuds', 'focus-buds.png', [
          'Adaptive earbuds intended to help a person manage background sounds while studying, working or traveling.',
          'Individuals or families purchase the earbuds; the wearer uses them.',
          'Ambient sound and head or body movement; these are indirect signals, not direct measurements of attention.',
          '**Learns recurring sound and movement patterns** associated with the wearer\'s activities.',
          '**Adjusts sound filtering**, amplifies selected sounds, or vibrates when a change is detected.',
          'Battery-powered; **local learning and sound processing do not require a phone or internet connection**.',
          '**Raw audio need not be retained**. The device may retain learned settings; other records are unspecified.',
        ]),
        product('classroom-focus', 'ClassroomFocus', 'focus-buds-classroom.png', [
          'Adaptive earbuds intended to help schools manage distractions and support student concentration during class.',
          'Schools purchase and configure the devices; students wear them and teachers use the monitoring interface.',
          'Ambient sound and head or body movement. The system uses these signals as indirect indicators of attention.',
          '**Learns individual activity patterns** and **adjusts sound filtering** based on configured classroom goals.',
          '**Filters selected sounds automatically** and can provide teachers with summaries of estimated attention patterns.',
          '**Processing occurs in the earbuds**; a local connection or later synchronization is needed for teacher dashboards.',
          '**Raw audio need not be stored**; attention estimates and summaries may be retained. Access and retention are configurable design choices.',
        ])
      ),
      pair(
        'Physiological monitoring',
        product('safety-band', 'SafetyBand', 'safety-band.png', [
          'A wearable intended to help warehouse employees notice unusual physiological activity during physically demanding shifts.',
          'Employers or individual workers purchase the device; workers wear it.',
          'Heart activity and movement. These signals alone do not establish fatigue or medical danger.',
          '**Learns an individual\'s typical physiological and movement patterns**.',
          'Vibrates, changes a visible indicator or sounds a local alert **when unusual activity is detected**.',
          '**Low-power battery operation**; **no network connection required**.',
          '**Raw signals are processed locally and discarded** in this concept. Whether limited event records are retained and who can inspect them are design choices.',
        ]),
        product('shift-sense', 'ShiftSense', 'safety-band-factory.png', [
          'An employer-managed monitoring system intended to support workplace safety across a workforce.',
          'Warehouse operators or other employers purchase and configure it; employees wear the devices and supervisors may review summaries.',
          'Heart activity and movement; these signals provide indirect indicators of physiological change.',
          '**Learns individual patterns** and **identifies departures from expected activity**.',
          'Provides local alerts and may make event summaries available to designated supervisors.',
          'Battery-powered **wearables process signals locally**; summaries can be transferred by docking or local synchronization.',
          '**Raw signals need not be retained**. Event histories, access permissions and retention periods are configurable design choices.',
        ])
      ),
      pair(
        'Activity monitoring',
        product('independent-living', 'IndependentLiving', 'independent-living.png', [
          'A household monitoring system intended to support older adults who want to continue living in their own homes.',
          'Older adults or their families purchase the sensors; residents, visitors and caregivers may be affected.',
          'Movement, vibration and potentially sound in individual rooms.',
          '**Learns recurring patterns of everyday activity** and **detects departures** from those routines.',
          'Displays local indicators or retains simple event records that can be reviewed during visits.',
          '**Small battery-powered sensors operate without internet access**.',
          '**No raw audio or video recordings are retained** in this concept. The type and detail of event records and who can access them are design choices.',
        ]),
        product('care-watch', 'CareWatch', 'independent-living-company.png', [
          'A distributed monitoring system intended to support staff caring for residents in assisted-living or nursing facilities.',
          'Care facility operators purchase and configure sensors; residents, visitors and care workers are affected.',
          'Movement and vibration in rooms and shared spaces, using non-camera sensors.',
          '**Learns local activity patterns** and **detects unexpected changes**.',
          'Provides local indicators or alerts to staff; facilities may review event summaries to support care decisions.',
          '**Low-power local processing**; staff-wide alerts require a local communication mechanism or physical inspection.',
          '**No raw sensor recordings are retained** in this concept. The detail, retention and availability of event summaries are design choices.',
        ])
      ),
    ],
  },
  {
    id: 'explainability',
    label: 'Team 3',
    title: 'Explainability and auditability',
    question: 'What information should be available to understand, investigate, or challenge a device\'s behavior?',
    pairs: [
      pair(
        'Network security',
        product('home-guard', 'HomeGuard', 'home-guard.png', [
          'Embedded security chips intended to help protect individual smart-home devices from unusual network activity.',
          'Device manufacturers or homeowners purchase the technology; residents use the protected devices.',
          'Patterns of network communication, such as message frequency, timing and device activity.',
          '**Learns typical communication patterns** and **identifies departures from them**, rather than relying only on known attack signatures.',
          'Displays alerts, **blocks selected communications**, or **temporarily disconnects a device** from the network.',
          '**Security processing runs on the device without a cloud service**; protected devices may still use a local or internet-connected network.',
          'May retain a **limited event log**. Whether communication details or **learned model changes** can be reviewed is a design choice.',
        ]),
        product('secure-chip', 'SecureChip', 'home-guard-industrial.png', [
          'Embedded security chips intended to protect industrial controllers, sensors and connected equipment from unusual network activity.',
          'Equipment manufacturers and industrial operators purchase and configure the system; technicians and security staff manage it.',
          'Device communication patterns, message timing and network activity.',
          '**Learns expected device-specific behavior** and **detects deviations**.',
          'Flags unusual events, **restricts selected communications**, or **isolates individual equipment** according to configured response rules.',
          '**Low-power local processing**; industrial devices may be networked, but **detection does not require cloud access**.',
          'May retain **event logs for investigation**. The detail, storage duration and access to these logs are design choices.',
        ])
      ),
      pair(
        'Infant sleep',
        product('safe-sleep', 'SafeSleep', 'safe-sleep.png', [
          'Infant clothing containing sensors intended to alert caregivers to unexpected physiological or movement patterns during sleep.',
          'Parents or caregivers purchase the clothing; infants wear it.',
          'Breathing-related movement, body movement and potentially cardiac activity.',
          '**Learns individual patterns** and **detects departures from those patterns**. An anomaly alone does not establish a medical emergency.',
          'Activates a local indicator or audible alarm for nearby caregivers.',
          '**Low-power battery operation**; **no internet or smartphone required for local alerts**.',
          'May store the time of alerts. Retaining brief **underlying signal samples or learned patterns** is a design choice.',
        ]),
        product('nursery-sense', 'NurserySense', 'safe-sleep-company.png', [
          'A monitoring system intended to support childcare staff caring for multiple infants during rest periods.',
          'Daycare operators purchase and configure the system; infants wear devices and childcare staff use their alerts.',
          'Breathing-related movement, body movement and potentially cardiac activity.',
          '**Learns each infant\'s typical patterns** and **detects unexpected changes**.',
          'Triggers local alerts and may display event summaries for caregivers.',
          '**Low-power local detection**; centralized displays require a local connection or later synchronization, not necessarily internet.',
          'May retain individual event histories. The **detail of retained signals**, access by staff or families, and retention periods are design choices.',
        ])
      ),
      pair(
        'Pregnancy monitoring',
        product('safe-birth', 'SafeBirth', 'pregnancy.png', [
          'A wearable monitoring belt intended to support pregnant people between healthcare visits, including those living far from a clinic.',
          'Pregnant people or their families; clinics may also lend the devices.',
          'Maternal cardiac activity and body movement.',
          'Learns the wearer\'s **typical signal patterns** and **detects unexpected changes**.',
          'Vibrates, changes an indicator light, or sounds a local alert. The wearer or someone nearby decides how to respond.',
          'Battery-powered; **detection and alerts operate without internet access**.',
          '**Raw signals are processed locally**. Whether brief signal excerpts or event records are saved is a design choice.',
        ]),
        product('maternal-care', 'MaternalCare', 'pregnancy-ngo.png', [
          'A monitoring system intended to help healthcare organizations support pregnant patients between clinic visits.',
          'Clinics, health systems and NGOs purchase or distribute devices; patients wear them and healthcare staff review available information.',
          'Maternal cardiac activity and body movement.',
          '**Learns individual patterns** and **detects deviations** during everyday use.',
          'Provides local alerts; healthcare staff can review event summaries and determine whether follow-up is needed.',
          '**Low-power wearable**; **detection works offline**. Records can be reviewed at a clinic or shared when connectivity is available.',
          'The system may retain event summaries for clinical review. **Raw-signal retention** and access permissions are design choices.',
        ])
      ),
    ],
  },
];
