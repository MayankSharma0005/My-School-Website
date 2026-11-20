export interface SchoolGeneralInfo {
  name: string;
  shortName: string;
  slogan: string;
  udiseCode: string;
  logoUrl: string;
  affiliation: string;
  established: string;
}

export interface StatItem {
  number: number;
  suffix: string;
  label: string;
}

export interface AboutTab {
  id: string;
  title: string;
  content: string[];
}

export interface PrincipalMessage {
  name: string;
  title: string;
  message: string;
  avatarUrl: string;
}

export interface WhyChooseUsItem {
  icon: string;
  title: string;
  description: string;
}

export interface AcademicProgram {
  id: string;
  title: string;
  classes: string;
  description: string;
  subjects: string[];
  activities: string[];
}

export interface FacilityItem {
  icon: string;
  title: string;
  description: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface NoticeItem {
  id: string;
  date: string; // "DD"
  month: string; // "MMM"
  title: string;
  description: string;
  category: 'Important' | 'Exam' | 'Event' | 'Holiday' | 'General';
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string; // "DD MMM"
  color: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'campus' | 'events' | 'sports' | 'classrooms' | 'celebrations' | 'news';
}

// ── Event Albums (class/group-wise folders) ──────────────────────────────────
export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;         // image src OR video src / YouTube embed URL
  thumbnail?: string;  // optional thumbnail for videos
  title: string;
}

export interface EventAlbum {
  id: string;
  eventName: string;        // e.g. "Annual Sports Day 2026"
  date: string;             // e.g. "15 Oct 2026"
  folder: string;           // e.g. "Class V" | "Class VI-VIII" | "School-Wide"
  folderColor: string;      // Hex color accent e.g. "#2563EB"
  coverUrl: string;         // Cover photo URL
  media: MediaItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: 'Parent' | 'Student' | 'Alumni';
  rating: number;
  feedback: string;
}

export interface FacultyItem {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  imageUrl: string;
}

export interface BusRoute {
  id: string;
  name: string;
  stops: string[];
  driverName: string;
  driverPhone: string;
  status: 'On Route' | 'Delayed' | 'Completed';
  currentStopIndex: number;
}

export interface ContactInfo {
  address: string;
  cityStateZip: string;
  phoneOffice: string;
  phoneAdmission: string;
  email: string;
  officeHoursWeekdays: string;
  officeHoursSaturday: string;
  mapEmbedUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
}

export interface SchoolData {
  general: SchoolGeneralInfo;
  stats: StatItem[];
  aboutTabs: AboutTab[];
  principles: string[];
  principalMessage: PrincipalMessage;
  vision: string;
  mission: string;
  whyChooseUs: WhyChooseUsItem[];
  academics: AcademicProgram[];
  facilities: FacilityItem[];
  admissionSteps: AdmissionStep[];
  requiredDocuments: string[];
  notices: NoticeItem[];
  events: SchoolEvent[];
  gallery: GalleryItem[];
  eventAlbums: EventAlbum[];
  testimonials: TestimonialItem[];
  faculty: FacultyItem[];
  busRoutes: BusRoute[];
  contact: ContactInfo;
}

const BASE_URL = 'https://school-website-phi-eight.vercel.app';

export const schoolData: SchoolData = {
  general: {
    name: 'N.S. Academy of Education',
    shortName: 'N.S. Academy',
    slogan: 'Learn Today. Lead Tomorrow.',
    udiseCode: 'UDISE CODE - 09100109914',
    logoUrl: `${BASE_URL}/resources/logo.jpeg`,
    affiliation: 'U.P. Board Affiliated',
    established: '2017',
  },
  stats: [
    { number: 2500, suffix: '+', label: 'Students Nurtured' },
    { number: 50, suffix: '+', label: 'Faculty Members' },
    { number: 10, suffix: '+', label: 'Years of Excellence' },
    { number: 98, suffix: '%', label: 'Parent Satisfaction' },
  ],
  aboutTabs: [
    {
      id: 'history',
      title: 'History',
      content: [
        'Founded in 2017 by visionary Chairman Shri Lokesh Sharma, N.S. Academy of Education began as a modest school with a dream — to provide quality education rooted in Indian values to every child. From a single building with 120 students, we have grown into one of the region \'s most respected educational institutions.',
        'Over the years, we have nurtured thousands of students who have gone on to become doctors, engineers, artists, and responsible citizens. Our UP Board affiliation and consistent academic results speak to the dedication of our staff and the trust of thousands of families.',
      ],
    },
    {
      id: 'vision',
      title: 'Vision',
      content: [
        'Our vision is to be a premier educational institution that empowers students to become confident, compassionate, and competent global citizens. We aspire to build a community of lifelong learners who are equipped to face the challenges of a rapidly changing world with wisdom, integrity, and purpose.',
        'We envision a school where every child\'s unique talents are recognised and celebrated — where curiosity is encouraged, creativity is nurtured, and character is built alongside academic achievement.',
      ],
    },
    {
      id: 'mission',
      title: 'Mission',
      content: [
        'Our mission is to provide holistic, inclusive, and high-quality education that fosters intellectual curiosity, ethical values, and a love for learning. We are committed to creating a safe, stimulating, and joyful environment where every student can thrive.',
        'We achieve this through innovative pedagogy, dedicated faculty, strong community partnerships, and a curriculum that balances academic rigour with co-curricular enrichment.',
      ],
    },
    {
      id: 'principles',
      title: 'Principles',
      content: [
        'Academic Excellence & Intellectual Curiosity',
        'Moral Integrity, Respect & Self-Discipline',
        'Inclusive Education Celebrating Diversity',
        'Innovation in Pedagogy & Active Learning',
        'Physical Well-being & Athletic Development',
        'Environmental Responsibility & Community Service',
      ],
    },
    {
      id: 'infra',
      title: 'Infrastructure',
      content: [
        '🖥️ Smart Classrooms: 50+ digitally equipped rooms with interactive learning boards.',
        '🔬 Science Labs: Advanced Physics, Chemistry, and Biology laboratories.',
        '💻 Computer Lab: 150+ high-speed computers with up-to-date modern software.',
        // '📚 Library: 15,000+ physical books & online e-resources.',
        '🏃 Sports Ground: Multi-sports playground for football, cricket, and athletics.',
        '🎨 Art & Music Studio: Dedicated creative spaces equipped with instruments and art supplies.',
      ],
    },
  ],
  principles: [
    'Academic Excellence',
    'Moral Integrity',
    'Inclusive Education',
    'Respect & Discipline',
    'Innovation in Learning',
    'Physical Well-being',
    'Environmental Awareness',
    'Community Service',
    'Cultural Heritage',
    'Digital Literacy',
  ],
  principalMessage: {
    name: 'Mrs. Radhika Sharma',
    title: 'Principal, N.S. Academy of Education',
    message: '"Education is not the filling of a vessel, but the kindling of a flame. At N.S. Academy, we strive each day to light that flame in every child who walks through our doors. Our commitment is to provide a nurturing space where students excel academically while growing into compassionate, value-driven citizens."',
    avatarUrl: '', // Premium profile photo
  },
  vision: 'To be a beacon of excellence — an institution that develops globally competent, morally sound individuals who contribute meaningfully to society and the nation.',
  mission: 'Providing holistic education through innovative teaching, strong values, and a nurturing environment — inspiring every student to reach their highest potential.',
  whyChooseUs: [
    {
      icon: 'Monitor',
      title: 'Smart Classrooms',
      description: 'Digitally enabled learning spaces with projectors, visualizers, and interactive whiteboards to make concepts visual and engaging.',
    },
    {
      icon: 'Award',
      title: 'Experienced Teachers',
      description: 'A dedicated team of qualified educators committed to personal attention, pedagogical innovation, and mentoring.',
    },
    {
      icon: 'FlaskConical',
      title: 'Science Labs',
      description: 'Modern, fully-equipped Physics, Chemistry, and Biology laboratories allowing students to experiment and learn practically.',
    },
    {
      icon: 'Laptop',
      title: 'Computer Labs',
      description: 'Dual high-tech computer hubs equipped with modern computers and high-speed internet to promote digital literacy and programming skills.',
    },
    {
      icon: 'Activity',
      title: 'Sports Facilities',
      description: 'Extensive outdoor playfields, indoor games courts, specialized athletic training guides, and an active physical development regime.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Safe Campus',
      description: 'Round-the-clock security surveillance, smart entry systems, emergency response protocols, and strict anti-bullying policies.',
    },
  ],
  academics: [
    {
      id: 'pre-primary',
      title: 'Pre-Primary School',
      classes: 'Nursery - UKG',
      description: 'Nurturing early curiosity and social skills through play-way methods, sensory exploration, and interactive storytelling.',
      subjects: ['English Alphabets & Phonics', 'Basic Numbers & Counting', 'Hindi Akshar & Rhymes', 'Environmental Awareness', 'Art, Craft & Coloring'],
      activities: ['Puzzles & Building Blocks', 'Scribbling & Finger Painting', 'Sensory Play & Action Songs', 'Storytelling Sessions', 'Basic Motor Skill Exercises'],
    },
    {
      id: 'primary',
      title: 'Primary School',
      classes: 'Classes I - V',
      description: 'Building fundamental cognitive, emotional, and social skills using activity-based learning structures.',
      subjects: ['English Language & Lit', 'Mathematics', 'Hindi Literature', 'Environmental Studies (EVS)', 'General Knowledge & Art'],
      activities: ['Storytelling & Phonics', 'Clay Modeling & Drawing', 'Introductory Yoga & Aerobics', 'Vocal Music & Theatre'],
    },
    {
      id: 'middle',
      title: 'Middle School',
      classes: 'Classes VI - VIII',
      description: 'Nurturing analytical thinking, conceptual understanding, and introducing collaborative research methods.',
      subjects: ['English & Creative Writing', 'Science (Physics/Chem/Bio)', 'Advanced Mathematics', 'Social Studies (Hist/Geo/Civ)', 'Sanskrit & Computers'],
      activities: ['Inter-House Debates', 'Science Fair Projects', 'Basic Robotics & Coding', 'Classical & Modern Dance', 'Team Sports'],
    },
  ],
  facilities: [
    { icon: 'BookOpen', title: 'Resourceful Library', description: 'A quiet, well-stocked environment promoting reading habits, equipped with academic texts and digital journals.' },
    { icon: 'FlaskConical', title: 'Advanced Laboratories', description: 'Practical labs designed for physics, chemistry, and biology to allow safe hands-on experiments.' },
    { icon: 'Laptop', title: 'High-Tech Computer Lab', description: 'Modern computers running learning software, introducing kids to programming, office tools, and internet safety.' },
    { icon: 'Trees', title: 'Spacious Playground', description: 'Large sports field for football, cricket, basketball, and regular physical training drills.' },
    { icon: 'Music', title: 'Music & Instrument Room', description: 'Equipped with synthesizers, drums, guitars, and harmoniums for classical and western music guidance.' },
    { icon: 'Palette', title: 'Creative Art Room', description: 'A vibrant studio designed for painting, clay modeling, crafts, and exhibiting student artwork.' },
    { icon: 'Cpu', title: 'Robotics & STEM Lab', description: 'Hands-on lab featuring Arduino, simple circuits, and mechanical kits to boost engineering mindset.' },
    { icon: 'Heart', title: 'First Aid Medical Room', description: 'Equipped with basic medical beds, emergency medicines, first aid kits, and a visiting nurse.' },
  ],
  admissionSteps: [
    { step: 1, title: 'Online Registration', description: 'Fill out the online application form with student bio-data, academic records, and parent details.' },
    { step: 2, title: 'Document Verification', description: 'Bring required certificates (birth, transfer, local ID proofs) for physical verification at the administration block.' },
    { step: 3, title: 'Entrance Assessment', description: 'Students from Class II onwards appear for a friendly assessment evaluating English, Science, and Mathematics skills.' },
    { step: 4, title: 'Fee Submission', description: 'Post-selection, make the quarterly admission fee payment online or at the cash counter to lock the seat.' },
    { step: 5, title: 'Enrollment Confirmed', description: 'Receive your official admission receipt, school ID card, textbook syllabus details, and uniform kits.' },
  ],
  requiredDocuments: [
    'Birth Certificate (issued by municipal authority)',
    'Original Transfer Certificate (TC) / School Leaving Certificate from previous school',
    'Aadhar Card of the student (copy)',
    'Aadhar Cards of both Parents/Guardians (copies)',
    '4 Passport-size photographs of the student',
    'Caste Certificate (SC/ST/OBC, if applicable for records)',
    'Previous Year\'s Report Card / Marks Sheet',
  ],
  notices: [
    {
      id: 'n1',
      date: '14',
      month: 'Mar',
      title: 'Admission for 2026–27 Open',
      description: 'Online applications are being accepted for all classes from Nursery to Class VII. Last date for submission is 30th April 2026.',
      category: 'Important',
    },
    {
      id: 'n2',
      date: '01',
      month: 'Apr',
      title: 'Commencement of Session 2026–27',
      description: 'Classes for the new academic session 2026-27 will officially commence on 1st April. School bus services will operate as per standard schedules.',
      category: 'Event',
    },
    {
      id: 'n3',
      date: '10',
      month: 'Apr',
      title: 'Annual Exam Schedule Released',
      description: 'Final examination timetable for Classes I–VII is now available on the portal. Please download the PDF and help children prepare accordingly.',
      category: 'Exam',
    },
    {
      id: 'n4',
      date: '14',
      month: 'Apr',
      title: 'Holiday – Dr. Ambedkar Jayanti',
      description: 'School academic block, labs, and office offices will remain closed on 14th April on account of Dr. B.R. Ambedkar Jayanti.',
      category: 'Holiday',
    },
    {
      id: 'n5',
      date: '25',
      month: 'Apr',
      title: 'Parent-Teacher Meeting (PTM)',
      description: 'PTM is scheduled for all grades on 25th April from 9:00 AM to 12:30 PM. Academic performance cards will be shared and discussed.',
      category: 'General',
    },
  ],
  events: [
    { id: 'e1', title: 'Teacher\'s Day Celebration', date: '05 Sep', color: '#8e44ad' },
    {id:'e6' , title:'PTM' , date:'12 sep' , color:'#5E1670'},
    { id: 'e2', title: 'Mid-Term Examinations', date: '15 Sep', color: '#2563EB' },
    { id: 'e3', title: 'Parent-Teacher Meeting', date: '26 Sep', color: '#FBBF24' },
    { id: 'e4', title: 'Gandhi Jayanti Holiday', date: '02 Oct', color: '#27ae60' },
    { id: 'e5', title: 'Annual Sports Meet', date: '15 Oct', color: '#c0392b' },
  ],
  gallery: [
    { id: 'g1', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.11%20PM%20(1).jpeg`, title: 'Cultural Group Dance', category: 'celebrations' },
    { id: 'g2', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.11%20PM.jpeg`, title: 'Solo Instrumental Performance', category: 'events' },
    { id: 'g3', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM%20(2).jpeg`, title: 'Classical Dance Performance', category: 'celebrations' },
    { id: 'g4', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM%20(1).jpeg`, title: 'Student Performers on Stage', category: 'events' },
    { id: 'g5', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.09%20PM.jpeg`, title: 'Student Speech during Assembly', category: 'classrooms' },
    { id: 'g6', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM.jpeg`, title: 'Girls Dance Troupe Group', category: 'celebrations' },
    { id: 'g7', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.14%20PM%20(1).jpeg`, title: 'Honored Chief Guest Arrival', category: 'events' },
    { id: 'g8', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.09%20PM%20(1).jpeg`, title: 'Patriotic Day Performance', category: 'celebrations' },
    { id: 'g9', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.13%20PM%20(1).jpeg`, title: 'Annual School Inspection', category: 'campus' },
    { id: 'g10', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.14%20PM.jpeg`, title: 'Honoring Dignitaries', category: 'events' },
  ],

  // ── Event Albums — Add your class-wise event folders here ──────────────────
  // HOW TO ADD A NEW ALBUM:
  //   1. Copy one of the album objects below and paste it at the end of the array.
  //   2. Update: id (unique), eventName, date, folder (class name), coverUrl.
  //   3. Inside media[], add photos with type:'image' and videos with type:'video'.
  //   4. For YouTube videos, use the embed URL: 'https://www.youtube.com/embed/VIDEO_ID'
  eventAlbums: [
    {
      id: 'album-1',
      eventName: 'Annual Sports Day 2026',
      date: '15 Oct 2026',
      folder: 'School-Wide',
      folderColor: '#2563EB',
      coverUrl: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.09%20PM%20(1).jpeg`,
      media: [
        { id: 'm1', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.09%20PM%20(1).jpeg`, title: 'Opening Ceremony March Past' },
        { id: 'm2', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.11%20PM%20(1).jpeg`, title: 'Inter-House Relay Race' },
        { id: 'm3', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.14%20PM.jpeg`, title: 'Prize Distribution Ceremony' },
      ],
    },
    {
      id: 'album-2',
      eventName: 'Cultural Program 2026',
      date: '08 Mar 2026',
      folder: 'Class VI–VIII',
      folderColor: '#8e44ad',
      coverUrl: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.11%20PM.jpeg`,
      media: [
        { id: 'm4', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.11%20PM.jpeg`, title: 'Solo Instrumental Performance' },
        { id: 'm5', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM%20(2).jpeg`, title: 'Classical Dance Performance' },
        { id: 'm6', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM.jpeg`, title: 'Girls Dance Troupe' },
      ],
    },
    {
      id: 'album-3',
      eventName: 'Republic Day Celebration',
      date: '26 Jan 2026',
      folder: 'Class I–V',
      folderColor: '#27ae60',
      coverUrl: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM%20(1).jpeg`,
      media: [
        { id: 'm7', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.12%20PM%20(1).jpeg`, title: 'Student Performers on Stage' },
        { id: 'm8', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.09%20PM.jpeg`, title: 'Morning Assembly Speech' },
      ],
    },
    {
      id: 'album-4',
      eventName: 'Annual Inspection Visit',
      date: '14 Mar 2026',
      folder: 'School-Wide',
      folderColor: '#FBBF24',
      coverUrl: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.13%20PM%20(1).jpeg`,
      media: [
        { id: 'm9', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.13%20PM%20(1).jpeg`, title: 'Annual School Inspection' },
        { id: 'm10', type: 'image', url: `${BASE_URL}/resources/gallery/WhatsApp%20Image%202026-03-14%20at%207.29.14%20PM%20(1).jpeg`, title: 'Honored Chief Guest Arrival' },
      ],
    },
  ],

  testimonials: [
    {
      id: 't1',
      name: 'Ramesh Chaudhary',
      role: 'Parent',
      rating: 5,
      feedback: 'The change in my daughter\'s confidence levels after joining N.S. Academy is remarkable. The teachers do not just focus on scores, but they actually encourage students to speak up and think creatively.',
    },
    {
      id: 't2',
      name: 'Dr. Vivek Mishra',
      role: 'Parent',
      rating: 5,
      feedback: 'Very impressed with the digital classrooms and the state-of-the-art computer labs. N.S. Academy provides an educational infrastructure comparable to the top schools in NCR, keeping costs reasonable.',
    },
    {
      id: 't3',
      name: 'Ananya Sharma',
      role: 'Alumni',
      rating: 5,
      feedback: 'I spent 6 years of my school life here and the values I learned continue to guide me in college. The science teachers were always happy to spend extra hours in the lab answering my questions.',
    },
    {
      id: 't4',
      name: 'Kabir Verma',
      role: 'Student',
      rating: 5,
      feedback: 'Being the House Captain at N.S. Academy taught me how to lead teams. The sports facilities are fantastic, especially our cricket nets and track fields.',
    },
  ],
  faculty: [
    { id: 'f1', name: 'Mrs. Radhika Sharma', subject: 'Principal / English Literature', qualification: 'M.A. English, B.Ed, 15+ Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 'f2', name: 'Mr. Satish Kumar', subject: 'Mathematics HOD', qualification: 'M.Sc. Mathematics, B.Ed, 12+ Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 'f3', name: 'Dr. Archana Goel', subject: 'Physics & Chemistry', qualification: 'Ph.D. in Chemistry, M.Sc, 10+ Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1580894732444-8fecef2271ff?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 'f4', name: 'Mrs. Suman Lata', subject: 'Social Science Lead', qualification: 'M.A. History, B.Ed, 8+ Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 'f5', name: 'Mr. Amit Verma', subject: 'Computer Applications & IT', qualification: 'MCA, B.Tech CSE, 6 Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300' },
    { id: 'f6', name: 'Mrs. Pooja Saxena', subject: 'Hindi Literature', qualification: 'M.A. Hindi, B.Ed, 9 Yrs Exp', imageUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=300&h=300' },
  ],
  busRoutes: [
    {
      id: 'route-1',
      name: 'Noida Sector 62 & 63 Loop',
      stops: ['Sector 63 Depo', 'Chhajarsi Main Chowk', 'B-Block Market', 'Sector 62 Metro Stn', 'N.S. Academy Campus'],
      driverName: 'Sohan Singh',
      driverPhone: '+91-9876543210',
      status: 'On Route',
      currentStopIndex: 1,
    },
    {
      id: 'route-2',
      name: 'Indirapuram & Ghaziabad Line',
      stops: ['Shipra Sun City', 'Kala Patthar Stn', 'CISF Camp Chowk', 'Sector 63 Border', 'N.S. Academy Campus'],
      driverName: 'Mohammad Yusuf',
      driverPhone: '+91-9988776655',
      status: 'On Route',
      currentStopIndex: 3,
    },
    {
      id: 'route-3',
      name: 'Noida Sector 70 & 71 Line',
      stops: ['Sector 70 Crossing', 'Sector 71 Roundabout', 'Mamura Market', 'Sector 63 Corner', 'N.S. Academy Campus'],
      driverName: 'Rajender Prasad',
      driverPhone: '+91-9122334455',
      status: 'Completed',
      currentStopIndex: 4,
    },
  ],
  contact: {
    address: 'Chhajarsi Colony Sector-63',
    cityStateZip: 'Noida, Uttar Pradesh, 201301, India',
    phoneOffice: '+91 9717161652',
    phoneAdmission: '+91-9711616552',
    email: 'nsacademyofeducation1@gmail.com',
    officeHoursWeekdays: 'Monday – Friday: 8:00 AM – 4:00 PM',
    officeHoursSaturday: 'Saturday: 9:00 AM – 1:00 PM',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d611.2637724439934!2d77.3932123026971!3d28.63207020012622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1773467446724!5m2!1sen!2sin',
    instagramUrl: 'https://www.instagram.com/n.s_academy_of_education?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    whatsappNumber: '919711616552', // Corrected for WA link
  },
};
