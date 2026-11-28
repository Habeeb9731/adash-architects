// All project data and every site photo live in this file.
// `file` is a name inside /public/images/projects/.
// `placeholder: true` marks a stock photo; its alt text then says it is not Adash's work.

export interface SiteImage {
  file: string;
  alt: string;
  placeholder: boolean;
}

export interface Project {
  slug: string;
  name: string;
  /** Short category, shown as a tag. */
  type: string;
  /** The discipline line under the name. */
  subtitle: string;
  /** One or two short lines, used where the full description is too long. */
  summary: string;
  description: string;
  /** The first image is the cover; all of them make up the case study gallery. */
  images: [SiteImage, ...SiteImage[]];
  /** Shown in the homepage's featured grid, in this order. */
  featured?: number;
}

const real = (file: string, alt: string): SiteImage => ({ file, alt, placeholder: false });

export const projects: Project[] = [
  {
    slug: 'akarshan-villa',
    name: 'Akarshan Villa',
    type: 'Interior',
    subtitle: 'Traditional Contemporary Residential Interior Design',
    summary: 'Two bedrooms and a kitchen in warm timber, pairing traditional craftsmanship with modern comfort.',
    description:
      'Akarshan Villa is a residential interior project that celebrates the timeless beauty of traditional timber craftsmanship while embracing the functionality and elegance of contemporary design. The project involved the interior development of two bedrooms and a kitchen within a residence characterised by its traditional wooden architectural identity. Our design approach focused on maintaining continuity with the existing architectural language through the extensive use of timber wood, warm natural textures, and carefully coordinated finishes. The bedrooms were designed with customised wooden furniture, integrated storage solutions, and refined detailing that preserve the traditional character while introducing modern comfort. The kitchen was thoughtfully planned to incorporate contemporary functionality and efficient space utilisation without compromising the overall wooden theme. The result is a harmonious interior environment where traditional craftsmanship and modern aesthetics coexist, creating a warm, elegant, and timeless residential experience.',
    images: [
      real('akarshan-villa-01.jpg', 'bedroom with an upholstered bed beneath three framed artworks on a panelled wall'),
      real('akarshan-villa-02.jpg', 'timber dresser and display unit with rattan-panelled doors'),
      real('akarshan-villa-03.jpg', 'full-height timber wardrobe with rattan inlay doors and brass handles'),
      real('akarshan-villa-04.jpg', 'bedroom with a low timber bed, floor lamp and reading sofa'),
      real('akarshan-villa-05.jpg', 'bedroom seen from the foot of the bed, with timber wardrobes on the left'),
      real('akarshan-villa-06.jpg', 'second bedroom with a slatted timber bed and tufted headboard'),
      real('akarshan-villa-07.jpg', 'study desk in dark timber with fluted glass doors'),
      real('akarshan-villa-08.jpg', 'bedroom wall with a cove-lit ceiling and timber door'),
      real('akarshan-villa-09.jpg', 'second bedroom seen from the corner, with a timber ceiling'),
      real('akarshan-villa-10.jpg', 'dressing unit with shelving and a mirror'),
    ],
  },
  {
    slug: 'ashik-villa',
    name: 'Ashik Villa',
    type: 'Renovation',
    subtitle: 'Royal Luxury Interior Renovation',
    summary: 'A villa renovated with royal-inspired interiors, rich finishes and refined classical detailing.',
    description:
      'Ashik Villa is a luxury residential renovation project envisioned to transform an existing villa into an elegant and sophisticated living environment inspired by royal interior aesthetics. The design concept focused on introducing a refined sense of grandeur through carefully selected materials, luxurious finishes, balanced proportions, and contemporary decorative detailing. Our approach involved reinterpreting the existing interior spaces to establish a cohesive design language that combines classical elegance with modern residential comfort. Particular attention was given to interior compositions, surface treatments, furniture integration, and the visual relationship between different spaces. The renovation was developed to enhance the villa’s architectural character while maintaining functional efficiency and comfortable living conditions. Through a combination of sophisticated material palettes, elegant detailing, and thoughtfully developed interior elements, the project creates a distinguished residential atmosphere that reflects luxury, timelessness, and contemporary refinement.',
    images: [
      real('ashik-villa-01.jpg', 'bedroom with an arched, backlit headboard wall in cream and gold'),
      real('ashik-villa-02.jpg', 'formal sitting room with sage sofas, gilded wall panels and a crystal chandelier'),
      real('ashik-villa-03.jpg', 'dining room with a long table, cream drapes and a pendant chandelier'),
      real('ashik-villa-04.jpg', 'sitting room framed by an arched opening and gold-trimmed panels'),
      real('ashik-villa-05.jpg', 'walk-in wardrobe with glass doors beside a round mirror and dressing table'),
      real('ashik-villa-06.jpg', 'coffered ceiling with a carved medallion and crystal chandelier'),
      real('ashik-villa-07.jpg', 'entrance wall with calligraphy panel and gilded screen'),
      real('ashik-villa-08.jpg', 'family lounge with a curved cream sofa and tall windows'),
      real('ashik-villa-09.jpg', 'lounge with an L-shaped sofa seen through an arched opening'),
      real('ashik-villa-10.jpg', 'bedroom with a curved, lit wall and upholstered bed'),
      real('ashik-villa-11.jpg', 'second bedroom with pendant lights and a curved wall niche'),
      real('ashik-villa-12.jpg', 'sitting room with sage sofas between gilded wall panels'),
    ],
    featured: 4,
  },
  {
    slug: 'cherkala-car-wash-cafe',
    name: 'Cherkala Car Wash & Café',
    type: 'Commercial',
    subtitle: 'Integrated Commercial Architecture | Site-Responsive Design',
    summary: 'A café and car wash planned together on a steep site, turning the slope into an asset.',
    description:
      'The Cherkala Car Wash & Café is a conceptual commercial development proposed on an approximately 21–22 cent sloping site in Cherkala, Kasaragod. The project presented a distinctive architectural challenge due to the significant variation in natural ground levels, requiring a comprehensive understanding of site topography, accessibility, vehicular movement, and functional zoning. Our design approach began with detailed site analysis to identify opportunities for efficiently integrating two commercial activities within a single development. The café was strategically positioned towards the front of the property to establish an attractive and accessible commercial frontage, while the car wash facility was planned towards the rear to support efficient operational circulation. The proposed layout incorporates designated parking areas, vehicle washing zones, customer movement pathways, and anthropometrically considered functional spaces. By responding sensitively to the natural contours and establishing a clear relationship between the different activities, the design transforms a challenging terrain into a commercially efficient, functional, and architecturally engaging destination.',
    images: [
      real('cherkala-car-wash-cafe-01.jpg', 'roadside café with sculptural canopies in front of a row of car wash bays, at sunset'),
      real('cherkala-car-wash-cafe-02.jpg', 'landscaped steps rising to the café terrace from the parking area'),
      real('cherkala-car-wash-cafe-03.jpg', 'aerial view of the site at dusk, with lit parking bays leading to the wash sheds'),
      real('cherkala-car-wash-cafe-04.jpg', 'café kiosk with seating under sculptural canopies'),
      real('cherkala-car-wash-cafe-05.jpg', 'street-level view of the café and wash bays in the afternoon'),
      real('cherkala-car-wash-cafe-06.jpg', 'parking lane alongside the café terrace'),
      real('cherkala-car-wash-cafe-07.jpg', 'aerial view of the site from the road'),
      real('cherkala-car-wash-cafe-08.jpg', 'aerial view of the site with the café at the front and wash sheds at the rear'),
      real('cherkala-car-wash-cafe-09.jpg', 'café and wash bays seen from the road'),
      real('cherkala-car-wash-cafe-10.jpg', 'presentation sheet with the site plan, zoning and perspective views'),
      real('cherkala-car-wash-cafe-11.jpg', 'site study sheet with location, slope and access analysis'),
    ],
    featured: 2,
  },
  {
    slug: 'fayaz-bannur-residence',
    name: 'Fayaz Bannur Residence',
    type: 'Interior',
    subtitle: 'Minimalist Residential Interior Design & Turnkey Execution',
    summary: 'A minimalist home interior, designed and delivered turnkey, on time and within budget.',
    description:
      'The Fayaz Bannur Residence interior project reflects our commitment to creating thoughtfully designed living spaces that balance contemporary aesthetics, functional efficiency, and budget-conscious execution. The project began with a detailed understanding of the client’s specific requirements, design preferences, and financial expectations, with the primary objective of delivering a complete residential interior within an established budget. Our design philosophy centred on minimalism, efficient spatial organisation, and the intelligent selection of materials to achieve a refined appearance without unnecessary complexity. The kitchen was developed as a contemporary modular space with ergonomic planning, practical storage solutions, and efficient work zones, while bedroom wardrobes and other furniture elements were designed with clean lines, coordinated finishes, and maximum space utilisation. The project was carried through from conceptual design to complete on-site execution, with attention to material quality, workmanship, and timely delivery. Successfully completed within the agreed timeframe, the residence demonstrates how careful planning, practical design decisions, and professional execution can create an elegant and comfortable home while respecting the client’s budget.',
    images: [
      real('fayaz-bannur-residence-01.jpg', 'bedroom with a lit timber-slatted headboard wall and dark drapes'),
      real('fayaz-bannur-residence-02.jpg', 'living room with a beige sectional sofa and timber-framed openings to the dining area'),
      real('fayaz-bannur-residence-03.jpg', 'modular kitchen with grey cabinets and a cove-lit ceiling'),
      real('fayaz-bannur-residence-04.jpg', 'bedroom with a padded headboard and sculptural timber wall pieces'),
      real('fayaz-bannur-residence-05.jpg', 'bedroom with a lit feature wall and grey drapes'),
      real('fayaz-bannur-residence-06.jpg', 'wardrobe and study unit in white and grey'),
      real('fayaz-bannur-residence-07.jpg', 'living room seen through timber sliding doors'),
      real('fayaz-bannur-residence-08.jpg', 'living room with drapes and a stone feature wall'),
      real('fayaz-bannur-residence-09.jpg', 'TV wall with floating shelves and backlit panel'),
      real('fayaz-bannur-residence-10.jpg', 'bedroom with a timber-panelled corner and upholstered headboard'),
      real('fayaz-bannur-residence-11.jpg', 'refrigerator and tall storage unit beside the kitchen'),
      real('fayaz-bannur-residence-12.jpg', 'bedroom wardrobes with tinted glass doors and a timber ceiling'),
    ],
  },
  {
    slug: 'first-motors-showroom',
    name: 'First Motors Car Showroom',
    type: 'Commercial',
    subtitle: 'Cost-Effective Commercial Architecture & Automobile Showroom Planning',
    summary: 'A pre-owned car showroom that makes the most of a compact leased site on a tight budget.',
    description:
      'The First Motors Car Showroom project involved the architectural planning and conceptual development of a pre-owned automobile showroom within a compact leased commercial property. The client’s requirement was to establish a professionally organised vehicle sales environment while maintaining strict control over construction and development expenditure. Our architectural approach focused on maximising the available site area through efficient spatial planning, strategic functional zoning, and economical design interventions. The proposed layout incorporated a vehicle display area, administrative office, customer interaction space, dedicated vehicle delivery point, and a compact service area, all carefully arranged to support smooth vehicular circulation and operational convenience. Particular emphasis was placed on accessibility, vehicle manoeuvrability, display visibility, and the relationship between customer-facing and service-oriented spaces. Detailed three-dimensional visualisations were developed to communicate the design intent and assist the client in understanding the proposed development before execution. The project demonstrates how intelligent architectural planning can transform a limited commercial site into a practical, visually appealing, and economically viable automobile showroom.',
    images: [
      real('first-motors-showroom-01.jpg', 'white showroom with an angled glass display corner and a canopy over parked cars, at dusk'),
      real('first-motors-showroom-02.jpg', 'presentation sheet with the showroom render above an annotated front elevation'),
      real('first-motors-showroom-03.jpg', '3D model of the showroom and display yard seen from above'),
      real('first-motors-showroom-04.jpg', '3D model of the showroom frontage'),
      real('first-motors-showroom-05.jpg', '3D model of the showroom seen from the side'),
    ],
  },
  {
    slug: 'grillmass-party-hall',
    name: 'Grillmass Party Hall',
    type: 'Hospitality',
    subtitle: 'Hospitality Architecture & Contemporary Event Space Design',
    summary: 'A flexible venue for celebrations, with warm lighting and spaces that adapt to every event.',
    description:
      'Grillmass Party Hall is a hospitality-oriented architectural project conceptualised to create an inviting, functional, and visually distinctive venue for celebrations, private gatherings, and social events. The design approach focused on developing a flexible event environment that accommodates different gathering requirements while maintaining a cohesive architectural identity. Spatial planning was undertaken with consideration for guest circulation, seating arrangements, event activities, accessibility, and the relationship between primary gathering spaces and supporting facilities. The architectural and interior design concept emphasised balanced proportions, coordinated material finishes, and a welcoming atmosphere appropriate for contemporary celebrations. Particular attention was given to creating an environment that combines aesthetic appeal with practical functionality, allowing the space to adapt to different event arrangements. Through thoughtful planning and a refined design language, the project establishes a contemporary hospitality setting intended to enhance the overall experience of guests and event organisers.',
    images: [
      real('grillmass-party-hall-01.jpg', 'long event hall under a ceiling of hanging lights, with a lit stage at the far end'),
      real('grillmass-party-hall-02.jpg', 'outdoor walkway at dusk with a floral swing and photo walls along the lawn'),
      real('grillmass-party-hall-03.jpg', 'round banquet tables beneath domed chandeliers along an arched colonnade'),
      real('grillmass-party-hall-04.jpg', 'floral photo wall with a swing, at dusk'),
      real('grillmass-party-hall-05.jpg', 'floral arch with lounge chairs, at night'),
      real('grillmass-party-hall-06.jpg', 'floral arch photo backdrop with lit lettering'),
      real('grillmass-party-hall-07.jpg', 'lounge room seen through glass doors from the terrace'),
      real('grillmass-party-hall-08.jpg', 'reception lounge with a backlit logo wall'),
      real('grillmass-party-hall-09.jpg', 'lounge with sofas around a sculpted, lit wall'),
      real('grillmass-party-hall-10.jpg', 'colonnade with domed chandeliers above the seating'),
      real('grillmass-party-hall-11.jpg', 'lounge with a sculpted, lit wall panel'),
      real('grillmass-party-hall-12.jpg', 'lawn and aisle leading to the stage beneath the hanging lights'),
      real('grillmass-party-hall-13.jpg', 'lit stage at the end of the event hall'),
      real('grillmass-party-hall-14.jpg', 'dining bays along the arched colonnade'),
    ],
  },
  {
    slug: 'janthu-sawad-residence',
    name: 'Janthu Sawad Residence',
    type: 'Renovation',
    subtitle: 'Residential Renovation, Vertical Extension & Contemporary Luxury Architecture',
    summary: 'A single-storey house renovated and extended upward into a contemporary luxury home.',
    description:
      'The Janthu Sawad Residence is a residential renovation and first-floor extension project developed to transform an existing single-storey house into a contemporary luxury residence within a constrained site. One of the primary architectural challenges was the existing ground-floor construction, which lacked a conventional column arrangement suitable for straightforward vertical expansion. The design process therefore required careful consideration of the existing structural configuration, wall alignments, and the functional requirements of the proposed additional floor. Our architectural strategy involved coordinating the first-floor layout with the existing ground-floor walls while introducing selective spatial modifications and lightweight partition systems to achieve larger, more comfortable rooms. The planning focused on improving room proportions, internal circulation, natural lighting, and overall residential functionality. The exterior architectural treatment was developed with contemporary forms, refined material combinations, and a modern luxury aesthetic to establish a completely renewed residential identity. The project illustrates how thoughtful architectural planning can enhance an existing building’s spatial and visual potential while responding to site limitations and structural constraints, subject to appropriate structural engineering verification.',
    images: [
      real('janthu-sawad-residence-01.jpg', 'two-storey house with a stone-clad upper volume, timber gate and garden wall'),
      real('janthu-sawad-residence-02.jpg', '3D model of the extended house seen from the street corner'),
      real('janthu-sawad-residence-03.jpg', '3D model of the front elevation with the new first floor'),
      real('janthu-sawad-residence-04.jpg', '3D model of the house behind its boundary wall'),
    ],
  },
  {
    slug: 'kammadi-islamic-center',
    name: 'Kammadi Islamic Center',
    type: 'Institutional',
    subtitle: 'Institutional Master Planning | Mosque Architecture | Commercial & Educational Development',
    summary: 'A mosque, school and commercial frontage brought together in one campus master plan.',
    description:
      'The Kammadi Islamic Center at Sampya is a comprehensive institutional redevelopment project integrating religious, educational, and commercial facilities within a unified architectural master plan. The proposal involves replacing the existing small mosque with a larger and more organised campus designed to respond to the site’s natural contours, circulation requirements, and long-term institutional vision. The architectural concept positions a commercial building along the main frontage, incorporating retail and office facilities while establishing a prominent central entrance that creates a grand architectural approach towards the mosque. Beyond the commercial frontage, the proposed mosque is designed with emphasis on natural ventilation, daylight, congregational circulation, and spatial comfort, creating a peaceful and functionally efficient religious environment. An educational block arranged in a U-shaped configuration is planned towards the rear of the campus, providing an organised learning environment with a defined internal open space. The overall master plan carefully considers topographical variations, accessibility, functional zoning, and the relationship between public, semi-public, and private spaces. The development demonstrates an integrated architectural vision in which commercial sustainability, religious identity, and educational functionality are brought together through thoughtful planning and a cohesive institutional design language.',
    images: [
      real('kammadi-islamic-center-01.jpg', 'white mosque with twin lit minarets and carved screens, at sunset'),
      real('kammadi-islamic-center-02.jpg', 'commercial building and the mosque beside it in daylight'),
      real('kammadi-islamic-center-03.jpg', 'three-storey commercial frontage with glazed shopfronts, at dusk'),
      real('kammadi-islamic-center-04.jpg', 'commercial building with the Kammadi Islamic Center sign, at sunset'),
      real('kammadi-islamic-center-05.jpg', 'commercial building and mosque seen from the street, at dusk'),
      real('kammadi-islamic-center-06.jpg', 'commercial building and mosque at night'),
      real('kammadi-islamic-center-07.jpg', 'commercial building with the minarets behind it'),
      real('kammadi-islamic-center-08.jpg', 'ladies’ prayer hall entrance with carved screens, at dusk'),
      real('kammadi-islamic-center-09.jpg', 'mosque and ladies’ prayer hall in daylight'),
      real('kammadi-islamic-center-10.jpg', 'mosque and commercial building in daylight, from the street'),
      real('kammadi-islamic-center-11.jpg', 'commercial complex frontage at sunset'),
    ],
    featured: 1,
  },
  {
    slug: 'medland-specialty-hospital',
    name: 'Medland Specialty Hospital, Sampya',
    type: 'Healthcare',
    subtitle: 'Healthcare Architecture | Adaptive Reuse | Hospital Planning & Architectural Consultancy',
    summary: 'A lodging building reworked into a specialty hospital over a year and a half of consultancy.',
    description:
      'Medland Specialty Hospital, located in Sampya, Puttur, represents a comprehensive architectural adaptive reuse project involving the transformation of an existing large building, originally planned with a hotel or lodging-oriented spatial arrangement, into a functional healthcare facility. The architectural challenge was to reorganise the existing building configuration to accommodate the specialised spatial, operational, and circulation requirements of a modern hospital. Our involvement began with an extensive assessment of the existing structure and the development of functional programming, schematic bubble diagrams, departmental zoning, and spatial relationship studies. The planning process focused on systematically allocating healthcare functions across different floors while establishing appropriate relationships between clinical departments, patient areas, administrative facilities, and supporting services. Particular attention was given to differentiating public and restricted circulation, along with the functional separation of sterile, semi-sterile, and non-sterile zones to support efficient hospital operations and infection-control principles. Architectural drawings and three-dimensional visualisations were developed to communicate the proposed transformation and coordinate the design requirements. The project involved approximately one and a half years of architectural consultancy and site coordination, reflecting our commitment to detailed planning, functional efficiency, and the successful adaptation of existing buildings for complex institutional purposes.',
    images: [
      real('medland-specialty-hospital-01.jpg', 'multi-storey hospital building with timber and dark glass cladding, seen from the road'),
      real('medland-specialty-hospital-02.jpg', 'reception and pharmacy counters in teal and white'),
      real('medland-specialty-hospital-03.jpg', 'hospital and its forecourt parking in a wide landscape view'),
      real('medland-specialty-hospital-04.jpg', 'hospital frontage and entrance gate'),
      real('medland-specialty-hospital-05.jpg', 'laboratory reception counter'),
      real('medland-specialty-hospital-06.jpg', 'waiting hall with rows of seats and a pharmacy counter'),
      real('medland-specialty-hospital-07.jpg', 'pharmacy shelving in white and teal'),
      real('medland-specialty-hospital-08.jpg', 'delivery room with a labour bed'),
      real('medland-specialty-hospital-09.jpg', 'conference room with a long table'),
      real('medland-specialty-hospital-10.jpg', 'patient corridor'),
      real('medland-specialty-hospital-11.jpg', 'consultation office'),
      real('medland-specialty-hospital-12.jpg', 'site plan with the hospital block and parking'),
    ],
    featured: 3,
  },
  {
    slug: 'muzammil-sagar-villa',
    name: 'Muzammil Sagar Villa',
    type: 'Residential',
    subtitle: 'Arabic-Inspired Residential Architecture | Contemporary Single-Storey Villa',
    summary: 'A single-storey villa that reinterprets Arabic architecture in a contemporary way.',
    description:
      'Muzammil Sagar Villa is a single-storey residential project conceptualised around the architectural elegance and distinctive identity of Arabic-inspired design. The design approach focused on interpreting traditional Arabian architectural elements through a contemporary residential language, creating a home that combines cultural character with modern functionality. The architectural composition emphasises balanced façade proportions, elegant entrance detailing, refined surface treatments, and carefully coordinated exterior finishes to establish a sophisticated visual identity. The spatial planning was developed with consideration for residential privacy, comfortable circulation, functional room relationships, and the everyday requirements of family living. By integrating traditional Arabic architectural influences with contemporary construction aesthetics, the villa achieves a harmonious balance between cultural expression and modern residential comfort. The resulting design presents a timeless architectural character that reflects elegance, individuality, and thoughtful residential planning.',
    images: [
      real('muzammil-sagar-villa-01.jpg', 'white single-storey villa with a stepped parapet and planters along the veranda'),
      real('muzammil-sagar-villa-02.jpg', 'villa seen from the corner of its paved forecourt'),
      real('muzammil-sagar-villa-03.jpg', 'front elevation of the villa with its entrance steps'),
      real('muzammil-sagar-villa-04.jpg', 'villa veranda and planters seen from the side'),
    ],
  },
  {
    slug: 'naval-bambila-residence',
    name: 'Naval Bambila Residence',
    type: 'Renovation',
    subtitle: 'Contemporary Residential Renovation & Architectural Transformation',
    summary: 'A compact house given a clean, contemporary new face without rebuilding from scratch.',
    description:
      'The Naval Bambila Residence renovation project involved the architectural transformation of an existing compact single-storey house into a visually refined contemporary residence. The primary design objective was to enhance the building’s architectural identity through carefully considered renovation interventions while retaining its essential residential character. Our approach focused on improving the exterior composition through balanced façade proportions, contemporary material finishes, simplified architectural forms, and coordinated surface treatments. Rather than introducing unnecessary decorative complexity, the design emphasised clean visual lines, functional simplicity, and a cohesive modern aesthetic. The renovation concept was developed to maximise the architectural potential of the existing structure while maintaining a practical and economical approach to design. Through thoughtful material selection and carefully integrated architectural detailing, the project demonstrates how an ordinary residence can be transformed into an attractive contemporary home without requiring an entirely new building.',
    images: [
      real('naval-bambila-residence-01.jpg', 'renovated house with a dark steel carport, stone cladding and a red car in the drive'),
      real('naval-bambila-residence-02.jpg', 'front elevation with a tall glazed stair window framed in dark steel'),
      real('naval-bambila-residence-03.jpg', 'house seen across a planted garden'),
    ],
  },
  {
    slug: 'shafi-residence',
    name: 'Shafi Residence, Sampya',
    type: 'Interior',
    subtitle: 'Minimalist Residential Interior | Contemporary Wooden Theme',
    summary: 'A warm, wood-themed interior that achieves a premium look within a controlled budget.',
    description:
      'The Shafi Residence interior project at Sampya was designed to create a warm, elegant, and contemporary residential environment through a carefully developed wooden-themed interior concept. The primary objective was to deliver aesthetically refined and functionally efficient interiors within a controlled budget, demonstrating how thoughtful material selection and intelligent detailing can achieve a premium appearance without excessive expenditure. Our design approach incorporated a coordinated combination of natural veneer finishes, decorative laminates, solid-colour laminates, and wood-inspired textures to establish a consistent interior identity. Wooden finishes were introduced as the principal design highlight, complemented by minimalist furniture compositions, clean lines, and understated contemporary detailing. Particular attention was given to customised storage solutions, efficient space utilisation, and the relationship between different materials and finishes. The overall interior was developed to maintain visual continuity while ensuring everyday practicality and comfortable residential living. The project reflects a balanced integration of natural warmth, contemporary simplicity, and cost-effective interior design.',
    images: [
      real('shafi-residence-01.jpg', 'living room with a tan leather sofa against a timber-panelled wall with lit strips'),
      real('shafi-residence-02.jpg', 'living room with a green velvet sofa and a timber TV wall'),
      real('shafi-residence-03.jpg', 'dining area beside a textured feature wall and pendant lights'),
      real('shafi-residence-04.jpg', 'bedroom with a marble and timber headboard wall'),
      real('shafi-residence-05.jpg', 'bedroom with a panelled headboard wall and round mirror'),
      real('shafi-residence-06.jpg', 'bedroom with timber wardrobes and a reading nook'),
      real('shafi-residence-07.jpg', 'dark modular kitchen with timber accents'),
      real('shafi-residence-08.jpg', 'breakfast counter framed in timber, with pendant lights'),
      real('shafi-residence-09.jpg', 'living room with a timber TV wall and leather sofa'),
      real('shafi-residence-10.jpg', 'bedroom with a timber-panelled wall and sliding glass wardrobe'),
      real('shafi-residence-11.jpg', 'wardrobe and window seat in a bedroom'),
    ],
  },
  {
    slug: 'vellora-gold-shop',
    name: 'Vellora Gold Shop, Uppinangady',
    type: 'Retail',
    subtitle: 'Luxury Jewellery Retail Interior & Commercial Renovation',
    summary: 'A retail unit transformed into an elegant jewellery showroom, inside and out.',
    description:
      'The Vellora Gold Shop project at Uppinangady involved the architectural and interior transformation of an existing commercial retail unit into a sophisticated jewellery showroom. The space had previously accommodated a different retail business, requiring a complete reinterpretation of its functional layout, visual identity, and customer experience to meet the requirements of jewellery retail. Our design approach focused on creating an elegant and commercially efficient showroom through carefully planned display areas, refined interior finishes, coordinated material combinations, and visually balanced design elements. Particular attention was given to the presentation of gold jewellery, customer circulation, display visibility, and the creation of a welcoming retail atmosphere that communicates quality and sophistication. The renovation also incorporated improvements to the exterior appearance and storefront design, establishing a cohesive relationship between the commercial façade and interior environment. Through strategic spatial planning and carefully selected design interventions, the project transforms an existing retail space into a distinctive jewellery showroom that reflects contemporary luxury, functional efficiency, and a refined commercial identity.',
    images: [
      real('vellora-gold-shop-01.jpg', 'jewellery showroom with lit sage-green display cases along both walls and glass counters'),
      real('vellora-gold-shop-02.jpg', 'storefront with a curved white canopy carrying gold lettering'),
      real('vellora-gold-shop-03.jpg', 'reception desk and waiting sofa at the showroom entrance'),
      real('vellora-gold-shop-04.jpg', 'display cases and counters seen from the entrance'),
      real('vellora-gold-shop-05.jpg', 'reception counter and display walls'),
      real('vellora-gold-shop-06.jpg', 'storefront on the street, between neighbouring shops'),
      real('vellora-gold-shop-07.jpg', 'storefront canopy seen from the side'),
      real('vellora-gold-shop-08.jpg', 'storefront with the shop sign in Kannada and English'),
      real('vellora-gold-shop-09.jpg', 'display cases along the showroom wall'),
    ],
  },
];

// Photos used around the site that are not a project's cover.
export const siteImages = {
  hero: real('site-hero.jpg', 'the Naval Bambila Residence, a renovated two-storey house with a dark steel carport and stone cladding'),
  pairLarge: real('site-studio.jpg', 'a bedroom in Akarshan Villa with a low timber bed, floor lamp and reading sofa'),
  pairSmall: real('site-philosophy.jpg', 'the Kammadi mosque in daylight, with twin white minarets and carved screens'),
  feature: real('site-feature.jpg', 'the dining area of the Shafi Residence, with timber panelling and pendant lights'),
  // Page heroes. Each inner page uses a different photo from the homepage.
  projectsHero: real('projects-hero.jpg', 'the Kammadi Islamic Center at night, with the lit commercial block beside the twin-minaret mosque'),
  aboutHero: real('site-about-hero.jpg', 'Medland Specialty Hospital, a multi-storey building with timber and dark glass cladding'),
  contactHero: real('site-contact-hero.jpg', 'the reception desk and waiting sofa of the Vellora jewellery showroom'),
} satisfies Record<string, SiteImage>;
