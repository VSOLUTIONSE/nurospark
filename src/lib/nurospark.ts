import kriti from "../assets/kriti-kamal.jpeg.asset.json";
import varnica from "../assets/varnica-kotnala-singh.jpg.asset.json";
import manish from "../assets/manish-arora.jpg.asset.json";

/** Nurospark's existing site: enrolment, profiles, bookings and tests still live there. */
export const site = "https://www.nurospark.com";

export const contact = {
  phoneHref: "tel:+919220391856",
  phone: "+91 92203 91856",
  email: "wecare@nurospark.com",
  address: ["GSN Infratech, D-80, Sector 2", "Noida, 201301"],
  map: "https://www.google.com/maps/search/?api=1&query=GSN+Infratech+D-80+Sector+2+Noida+201301",
  hours: "Every day, 9:30 am to 6:30 pm",
};

export type Course = { name: string; tag?: string; path: string; slug: string };
export const courseGroups: { id: string; title: string; note: string; path: string; courses: Course[] }[] = [
  {
    id: "certificates", title: "Certificates", note: "Structured programmes that build a practical foundation.", path: "/course/certification-courses",
    courses: [
      { name: "Certificate in Counselling Psychology", tag: "6 months", path: "/course/certification-courses/nurospark", slug: "certificate-in-counselling-psychology" },
      { name: "Certificate in Positive Psychology", tag: "6 months", path: "/course/certification-courses/wwwnurosparkcomcertificate-in-positive-psychology", slug: "certificate-in-positive-psychology" },
      { name: "Certificate in Applied Psychology & Mental Well-being", tag: "3 months", path: "/course/certification-courses/3-month-certificate-course-in-applied-psychology-mental-well-being", slug: "certificate-in-applied-psychology-and-mental-well-being" },
      { name: "Certificate in School Counselling", path: "/course/certification-courses/introduction-measurement-estimating-ad-dasd", slug: "certificate-in-school-counselling" },
      { name: "Certificate in Child Psychology", path: "/course/certification-courses/comcertificate-in-child-psychology", slug: "certificate-in-child-psychology" },
      { name: "Certificate in Life Coaching", path: "/course/certification-courses/httpsnurosparkcomcertificate-in-life-coaching", slug: "certificate-in-life-coaching" },
      { name: "Certificate in Therapy", path: "/course/certification-courses/httpswwwnurosparkcomtherapy", slug: "certificate-in-therapy" },
    ],
  },
  {
    id: "short-courses", title: "Short courses", note: "Focused skills for one area of life or work.", path: "/course/short-courses",
    courses: [
      { name: "Relationship & Couples Counselling Skills", path: "/course/short-courses/relationship-couples-counseling-skills", slug: "relationship-and-couples-counselling-skills" },
      { name: "Child Behaviour Management and Parenting Psychology", path: "/course/short-courses/child-behavior-management-course-parenting-psychology", slug: "child-behaviour-management-and-parenting-psychology" },
      { name: "Psychology of Leadership & Emotional Intelligence", path: "/course/short-courses/leadership-psychology-emotional-intelligence-course-team-management-training-psychology-of-leadership", slug: "psychology-of-leadership-and-emotional-intelligence" },
    ],
  },
  {
    id: "diplomas", title: "Diplomas", note: "Deeper study for people building a counselling career.", path: "/course/diploma-courses",
    courses: [
      { name: "Diploma in Counselling Psychology", path: "/course/diploma-courses/comdiploma-in-counselling-psychology", slug: "diploma-in-counselling-psychology" },
      { name: "Diploma in Counselling & Clinical Psychology", path: "/course/diploma-courses/wwwnurosparkcomdiploma-counselling-clinical-psychology", slug: "diploma-in-counselling-and-clinical-psychology" },
      { name: "Diploma in Psychotherapy", tag: "1 year", path: "/course/diploma-courses/dioloma-in-psychotherapy", slug: "diploma-in-psychotherapy" },
      { name: "Diploma in Child Psychology and Parenting", path: "/course/diploma-courses/child-psychology-parenting-diploma", slug: "diploma-in-child-psychology-and-parenting" },
      { name: "Diploma in Guidance and Counselling", path: "/course/diploma-courses/wwwnuorsparkcomcoursesdiploma-in-guidance-and-counselling", slug: "diploma-in-guidance-and-counselling" },
      { name: "Diploma in Industrial & Organizational Psychology", path: "/course/diploma-courses/coursediploma-in-organizational-psychology", slug: "diploma-in-industrial-and-organizational-psychology" },
      { name: "Diploma in Career Psychology", path: "/course/diploma-courses/wwwnurosparkcomdiploma-in-career-psychology", slug: "diploma-in-career-psychology" },
    ],
  },
  {
    id: "masters", title: "Master's", note: "The full postgraduate route.", path: "/course/masters-course",
    courses: [{ name: "Master in Psychology", path: "/course/masters-course/master-in-psychology", slug: "master-in-psychology" }],
  },
];

export const methods: [string, string][] = [
  ["Practical learning", "Every lesson is grounded in real-world application and case studies you can use straight away."],
  ["Real-life case discussions", "Analyse genuine scenarios and learn to handle complex emotional situations with confidence and empathy."],
  ["Live interactive classes", "Work directly with instructors in live sessions. Ask questions, practise skills and grow in real time."],
  ["Internship and practice", "Build hands-on experience through curated internship programs that add to your professional portfolio."],
  ["Indian context", "A curriculum designed around Indian cultural dynamics, because psychology is tied to context and culture."],
];

export const people = [
  { name: "Kriti Kamal", role: "Counselling Psychologist", meta: "10 yrs · Hindi, English, Punjabi", focus: "Relationship and couple counselling, emotional wellness and personal growth", src: kriti.url, pos: "50% 20%", old: "kriti-kamal-counselling-psychologist" },
  { name: "Varnica Kotnala Singh", role: "Clinical Psychologist", meta: "7 yrs · Hindi, English", focus: "CBT, trauma therapy, child development and adolescent mental health", src: varnica.url, pos: "50% 20%", old: "mrs-varnica-kotnala-singh-clinical-psychologist" },
  { name: "Manish Arora", role: "Trauma & PTSD Specialist", meta: "10 yrs · Hindi, English", focus: "Trauma recovery, panic disorders, anxiety and emotional regulation", src: manish.url, pos: "50% 15%", old: "manish-arora-trauma-ptsd-specialist-emdr-practitioner" },
];

/** [name, role, experience and languages, focus, profile address on nurospark.com if known] */
export const directory: [string, string, string, string, string?][] = [
  ["Thwisha Banarjee", "Counselling Psychologist", "15 yrs · English, Hindi, Bengali", "Anxiety and panic, low mood, ADHD and inattention, bullying and peer difficulties", "thwisha-banarjee-counselling-psychologist"],
  ["Aarav Sinha", "Senior Clinical Psychologist", "12 yrs · English, Hindi, Marathi", "Anxiety, CBT and REBT, bipolar disorder support", "aarav-sinha-senior-clinical-psychologist"],
  ["Dr. Aanya Sharma", "Clinical Psychologist", "10 yrs · Hindi, English", "Anxiety and depressive disorders, stress and resilience, CBT and mindfulness", "dr-aanya-sharma-clinical-psychologist-mental-health-specialist"],
  ["Dr. Kavita Menon", "Child Psychologist", "10 yrs · English, Hindi, Malayalam", "Child psychology", "dr-kavita-menon-child-psychologist"],
  ["Radhika Kapoor", "Clinical Psychologist", "8 yrs · Hindi, English", "Stress and anger management"],
  ["Dr. Vikram Joshi", "Clinical Psychologist", "8 yrs · Hindi, English", "Addiction counselling", "dr-vikram-joshi-clinical-psychologist"],
  ["Meera Mehta", "Child & Family Psychologist", "8 yrs · English, Hindi, Bengali", "Child and adolescent mental health, parenting challenges, family therapy", "meera-mehta-child-family-psychologist-parenting-coach"],
  ["Dr. Kavya Iyer", "Child Psychologist", "8 yrs · English, Hindi, Tamil", "Childhood anxiety, ADHD and learning difficulties, play therapy", "dr-kavya-iyer-child-psychologist-learning-development-specialist"],
  ["Sameer Iqbal", "Clinical Psychologist", "7 yrs · Hindi, English", "Adolescent and youth counselling"],
  ["Dr. Ananya Deka", "Counselling Psychologist", "7 yrs · Hindi, English, Assamese", "Child and adolescent psychology"],
  ["Rajiv Mehta", "Counselling Psychologist", "7 yrs · Hindi, English", "Relationship and marriage counselling", "mr-rajiv-mehta-counselling-psychologist"],
  ["Dr. Sneha Nair", "Clinical Psychologist", "7 yrs · Hindi, English", "Anxiety and depression", "dr-sneha-nair-clinical-psychologist"],
  ["Rohan Verma", "Clinical Psychologist", "7 yrs · Hindi, English", "Anxiety and panic attacks, trauma recovery, stress and anger management", "rohan-verma-clinical-psychologist-anxiety-trauma-specialist"],
  ["Shreya Banerjee", "Clinical Psychologist", "6 yrs · English, Hindi, Bengali", "Women’s mental health", "ms-shreya-banerjee-clinical-psychologist"],
  ["Arjun Khanna", "Counselling Psychologist", "6 yrs · Hindi, English", "Career and life coaching", "mr-arjun-khanna-counselling-psychologist"],
  ["Meghana", "Child Psychologist", "6 yrs · English, Kannada", "Anxiety and depressive disorders, academic concerns, trauma-informed therapy", "meghana-child-psychologist"],
  ["Shreya Malhotra", "Relationship & Marriage Counsellor", "5 yrs · Hindi, English", "Relationship conflicts, marriage and pre-marital counselling, communication for couples", "shreya-malhotra-relationship-marriage-counselor"],
];

export const areas: { name: string; text: string; topics: string[] }[] = [
  { name: "Anxiety and stress", text: "Our counsellors help you identify triggers, develop coping strategies and restore calm. Whether you face generalised anxiety, panic attacks or chronic stress, personalised sessions guide you toward lasting emotional balance.", topics: ["Generalised anxiety", "Panic attacks", "Social anxiety", "CBT techniques", "Mindfulness"] },
  { name: "Depression", text: "A safe, empathetic space to understand and overcome depressive episodes. Sessions focus on building healthy routines, challenging negative thought patterns and developing a stronger sense of self-worth.", topics: ["Low mood", "Loss of motivation", "Behavioural activation", "Negative thoughts", "Self-worth"] },
  { name: "Relationships", text: "From communication breakdowns to trust issues, our counsellors help couples and individuals navigate conflicts, rebuild connection and develop healthier relationship patterns for the long term.", topics: ["Couples therapy", "Communication", "Trust issues", "Breakups", "Infidelity"] },
  { name: "Trauma and PTSD", text: "Trauma-informed counsellors guide you through healing using evidence-based methods. Sessions proceed at your pace, so you feel safe while processing difficult experiences and rebuilding resilience.", topics: ["PTSD", "Childhood trauma", "Abuse recovery", "EMDR", "Trauma-informed care"] },
  { name: "Grief and loss", text: "Losing someone or something dear can be overwhelming. Our counsellors provide space to grieve, process emotions and gently find a path forward, honouring your loss while helping you rediscover hope.", topics: ["Bereavement", "Complicated grief", "Divorce and separation", "Life transitions", "Pet loss"] },
  { name: "Career and work stress", text: "Burnout, toxic workplaces or career uncertainty: our counsellors help you regain clarity, set healthy boundaries and build strategies to thrive professionally while protecting your mental wellbeing.", topics: ["Burnout", "Work-life balance", "Career transitions", "Workplace conflict", "Performance anxiety"] },
  { name: "Family", text: "Family dynamics can be complex. Our counsellors work with families to improve communication, resolve conflicts and create a healthier home where every member feels heard and supported.", topics: ["Parent-child conflict", "Blended families", "Parenting support", "Sibling dynamics", "Family mediation"] },
  { name: "Self-esteem", text: "Low self-esteem affects every area of life. Sessions help you uncover the root causes of negative self-perception, challenge limiting beliefs and build a confident, authentic sense of identity.", topics: ["Body image", "Imposter syndrome", "Confidence building", "Self-compassion", "Identity"] },
  { name: "Children and teens", text: "Young minds need specialised care. Our counsellors use age-appropriate, creative approaches to help children and teens navigate emotions, school stress, bullying and developmental challenges.", topics: ["School anxiety", "Bullying", "ADHD support", "Teen depression", "Parental guidance"] },
];

/** [name, description, test id on nurospark.com] */
export const assessments: [string, string, number][] = [
  ["Stress Awareness Test", "Feeling drained or overwhelmed? A quick check on how stress is affecting your daily life.", 9],
  ["Am I sad or depressed?", "Sadness is a normal human emotion. Depression is a mental health concern that can affect how you think, feel and behave.", 4],
  ["Depression Test", "Reflect on your mood, energy levels and overall mental well-being.", 5],
  ["Sleep & Mental Health Test", "Looks at your sleep quality and its impact on your mental health. Poor sleep can raise the risk of stress, anxiety and depression.", 6],
  ["Digital Stress Test", "Devices connect us more than ever, and they can also exhaust us. Reflect on your relationship with social media and technology.", 7],
  ["Work-Life Balance Test", "See how well you are balancing career, personal life and mental health.", 8],
  ["Eating Disorder Test", "Reflect on your relationship with food, body image and eating habits.", 3],
  ["Parenting Style & Skills Assessment", "Understand your parenting style and how it shapes your child’s emotional and psychological growth.", 10],
  ["Psychology Test", "Real Indian life situations (family, exams, relationships, anxiety, habits) that show how psychology explains everyday behaviour.", 11],
];

export const voices: [string, string][] = [
  ["I had taken online courses earlier, but Nuro Spark stands out because of the personal touch. The mentors are approachable, and they explain concepts with real-life examples. I never felt lost even though it was online.", "R. Sharma"],
  ["I loved how the faculty blended psychology with everyday life through illustrations. The visuals made abstract ideas like cognition and emotions feel so relatable.", "M. Patil, Nagpur"],
  ["I joined the short-term program on relationships, and it opened my eyes to many patterns I was unaware of. I’ve started communicating better, and my personal life feels lighter.", "Pallavi Bhardwaj, Orissa"],
  ["I attended the stress management workshop, and honestly, it changed the way I look at my daily routine. The practical tips were simple yet effective. I feel calmer and more organized now.", "Manisha"],
  ["Initially, I was skeptical about online counseling, but Nuro Spark made me believe in it. The therapist created such a safe space that I could share my feelings openly without judgment.", "Neha, Mumbai"],
  ["The way NuroSpark uses illustrations in every class makes concepts so clear. I could literally ‘see’ psychology happening in real-life examples. It never felt like theory. It felt alive.", "Rehan, Assam"],
];

export const sessionFacts: [string, string][] = [
  ["Confidential", "Your privacy comes first. What you share in a session stays between you and your counsellor."],
  ["On your schedule", "Book a time that suits you: early morning, evenings or weekends, online or in person."],
  ["Your format", "Video call, audio call or text chat. Pick what feels most comfortable and change it between sessions."],
];

export const counsellorSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Everyone with a profile page: the three featured counsellors, then the directory. `old` is the profile address on nurospark.com, where booking still happens. */
export type Counsellor = { slug: string; name: string; role: string; meta: string; focus: string; old?: string; src?: string; pos?: string };
export const counsellors: Counsellor[] = [
  ...people.map((person) => ({ ...person, slug: counsellorSlug(person.name) })),
  ...directory.map(([name, role, meta, focus, old]) => ({ slug: counsellorSlug(name), name, role, meta, focus, ...(old ? { old } : {}) })),
];

export const allCourses = courseGroups.flatMap((group) => group.courses.map((course) => ({ ...course, groupId: group.id, groupTitle: group.title })));
