/**
 * ADMIN DATA FILE — edit ONLY this file to update any site content.
 * Do not edit the HTML files directly.
 *
 * Fields still needing your input are marked: [Fill in — ...]
 *
 * NOTE ON ABOUT PAGE: the structured fields "appointments", "education",
 * "areasOfInterest", "honorsAndAwards", and "googleScholarUrl" are stored
 * here but the About page currently only renders "bioParagraphs" and
 * "credentials". Ask Claude Code to update about.html when you are ready
 * to display the full resume layout.
 *
 * NOTE ON CONTACT PAGE: "mailingAddress" and "officeHours" are stored here
 * but the Contact page does not yet render them. Ask Claude Code to update
 * contact.html when you want them displayed.
 *
 * NOTE ON WORKSHOP PAGE: the "workshopNote" field (Uniqueness section) is
 * stored here but the course template does not yet render it. Ask Claude Code
 * to update course.html when you want it displayed.
 */

const siteData = {

  // ─── COURSES & WORKSHOP ────────────────────────────────────────────────────
  // tileColor: "yellow" for courses, "pink" for the workshop
  courses: [

    // ── 1. Mechanical Design 1M ──────────────────────────────────────────────
    {
      id: "mechanical-design-1m",
      englishName: "Mechanical Design 1M",
      // Hebrew input was unclear — please re-enter the correct Hebrew name.
      hebrewName: "תכן מכני 1מ",
      courseNumber: "00340054",
      credits: "3.5",
      tileColor: "yellow",
      shortDescription: "The course is offered in the fifth semester. It builds on students' prior knowledge of solid mechanics and focuses on applying this knowledge to the design of mechanical elements. The course also aims to develop a comprehensive \"tool kit\" of essential machine elements, such as screws, springs, and gears, that are fundamental to the practice of mechanical engineering.",
      topicsToBeCovered: [
        "Stresses and failure theories, stress concentration",
        "Fatigue",
        "Power screws; bolted joints in tension",
        "Bolted joints in tension; riveted and bolted joints in shear loading",
        "Bolted joints in eccentric loading; welded joints",
        "Shafts and shaft components",
        "Introduction to gears, types of gears, gear train, planetary gears",
        "Spur gears: kinematics and dynamics, involute and gear characteristics",
        "Gears strength",
        "Helical gears; introduction to clutches",
        "Clutches and brakes; introduction to springs",
        "Springs; rolling bearings"
      ]
    },

    // ── 2. Integrated Design and Manufacturing ───────────────────────────────
    {
      id: "integrated-design-manufacturing",
      englishName: "Integrated Design and Manufacturing",
      hebrewName: "תכן משולב אנליזה",
      courseNumber: "00350048",
      credits: "2.5",
      tileColor: "yellow",
      shortDescription: "The course aims to provide students with the knowledge required to analyze and calculate the behavior of machines and mechanisms using analytical tools, as well as to develop the ability to design selected machine elements based on specified kinematic and kinetic requirements. It also seeks to reinforce and refresh students' understanding of key topics in strength of materials, dynamics, and vibration, while fostering the skills necessary to become proficient and effective mechanical design engineers.",
      topicsToBeCovered: [
        "Symmetrical deformation",
        "Rotating disk",
        "Garage door example",
        "Vibration – basics",
        "Vibration applications",
        "Two degrees-of-freedom vibration",
        "Vibrating table example",
        "Planar kinematics of a rigid body",
        "Planar kinetics of a rigid body",
        "Lagrange equation – centrifugal governors",
        "Quick return mechanism example",
        "Impact loading"
      ]
    },

    // ── 3. Manufacturing Systems ─────────────────────────────────────────────
    {
      id: "manufacturing-systems",
      englishName: "Manufacturing Systems",
      hebrewName: "מערכות ייצור",
      courseNumber: "00350123",
      credits: "2.5",
      tileColor: "yellow",
      shortDescription: "The course introduces modern manufacturing systems and their evolution, with an emphasis on developing a clear understanding of the relationships among product design, manufacturing processes, and business considerations. It aims to stimulate interest in research and development related to manufacturing systems while focusing on essential terminology, current trends, and contemporary methods in the field.",
      topicsToBeCovered: [
        "Manufacturing model and the relations between product, manufacturing process, and business environment",
        "Changes in the global business world and global manufacturing",
        "Technological revolutions and their impact on manufacturing systems",
        "Smart manufacturing, industrial robots, Industry 4.0",
        "Business models in manufacturing enterprises"
      ]
    },

    // ── 4. Design for Production Project ────────────────────────────────────
    {
      id: "design-manufacturing-project",
      englishName: "Design for Production Project",
      hebrewName: "פרויקט תכן לייצור",
      courseNumber: "00340371",
      credits: "2.5",
      tileColor: "yellow",
      shortDescription: "The course aims to provide students with practical experience in mechanical design, including the application of design methodologies and analytical techniques. It also focuses on developing fundamental skills in project task planning and the preparation of engineering documentation. The project component serves as an integrative exercise, enabling students to apply knowledge and concepts acquired across various courses.",
      topicsToBeCovered: [
        "Look for a project topic (present an idea)",
        "Select project",
        "Present SRR",
        "Establish three concepts",
        "Start to design and prepare PDR",
        "Present PDR — selected one concept",
        "Calculate, simulate, think",
        "Perform detailed design",
        "Create a production file",
        "Submit project"
      ]
    },

    // ── 5. Projects Management ───────────────────────────────────────────────
    {
      id: "engineering-project-management",
      englishName: "Projects Management",
      hebrewName: "ניהול פרויקטים",
      courseNumber: "00350046",
      credits: "2.5",
      tileColor: "yellow",
      shortDescription: "The course aims to develop an understanding of what constitutes a project, how it should be planned, and the tools required for its execution and control. It introduces the principles of evaluating the economic feasibility of new projects and familiarizes students with key concepts and challenges in project management. The course also includes instruction in widely used project management software and emphasizes the practical application of acquired knowledge through a project proposed and carried out by the students.",
      topicsToBeCovered: [
        "Introduction to Project Management",
        "Project planning",
        "Project scheduling and work plan preparation",
        "Characteristics of an R&D project",
        "Project management",
        "Investment feasibility in a project",
        "Organizational structure and its impact on management",
        "Agile project and its management",
        "Project control",
        "Project life cycle",
        "Project risk management"
      ]
    },

    // ── 6. Entrepreneurial Leadership ────────────────────────────────────────
    {
      id: "entrepreneurial-leadership",
      englishName: "Entrepreneurial Leadership: Technology, Democracy and Ethics",
      hebrewName: "מנהיגות יזמית: טכנולוגיה, דמוקרטיה ואתיקה",
      courseNumber: "03240526-20",
      credits: "2",
      tileColor: "yellow",
      shortDescription: "The course aims to provide fundamental concepts and practical experience in entrepreneurial leadership, through the acquisition and integration of tools for leadership as well as entrepreneurial and creative thinking. It introduces tools designed to address engineering, technological, and scientific challenges throughout one's professional career, whether in a startup, or in the civilian or defense industries, while emphasizing the human factor through a unique model, the \"integrative framework.\"",
      topicsToBeCovered: [
        "Introduction to entrepreneurial leadership",
        "The integrative framework",
        "Meaning-driven leadership",
        "The cognitive dimension of leadership",
        "The creative dimension of leadership",
        "The emotional dimension of leadership",
        "The social dimension of leadership",
        "The applied dimension of leadership"
      ]
    },

    // ── 7. Workshop: Managing Doctoral Research as a Project ─────────────────
    {
      id: "phd-project",
      englishName: "Managing Doctoral Research as a Project",
      hebrewName: "כיצד לנהל מחקר לדוקטורט כפרויקט",
      courseNumber: "N/A",
      credits: "8 hours, no credits",
      tileColor: "pink",
      shortDescription: "Doctoral research emphasizes scientific and technological inquiry and the ability to independently explore and innovate. At the same time, candidates are often required, frequently for the first time, to manage tasks and situations for which they have not been formally trained. Although they are well prepared academically, many lack the managerial skills needed to address non-scientific challenges, which may lead to confusion, frustration, and unnecessary setbacks. This workshop introduces essential management tools to support the effective planning and successful completion of doctoral research.",
      // Uniqueness section — stored here; workshop page needs updating to display it.
      workshopNote: "Project management tools are inherently generic; accordingly, the workshop provides a platform for graduate students from diverse academic disciplines to participate jointly and engage in meaningful interaction. Experience from similar workshops conducted at the Graduate School of the University of Michigan, Ann Arbor, and at the Technion demonstrates that, irrespective of academic field, the managerial tasks involved in conducting doctoral research and completing a dissertation are largely comparable.",
      topicsToBeCovered: [
        "Introduction to the fundamental principles of project management and their general application",
        "Planning and managing doctoral research as a structured project",
        "Practical tools for effective management of individual research activities",
        "Identification and management of common \"Ph.D. crises,\" including strategies for their resolution"
      ]
    }

  ],

  // ─── ABOUT ME ──────────────────────────────────────────────────────────────
  aboutMe: {
    // To change the photo, replace profile.png in the project folder.
    photoPath: "profile.png",
    photoAlt: "Reuven Katz",

    name: "Reuven Katz",
    title: "Retired Associate Professor of Mechanical Engineering",
    institution: "Technion — Israel Institute of Technology",

    // Shown on the About page as paragraph(s).
    // Add an optional introductory summary here if you like; the full resume
    // is in the structured fields below (appointments, education, etc.).
    bioParagraphs: [
      "[Optional — add an introductory summary paragraph here if desired.]"
    ],

    // Shown on the About page as a bulleted list under "Credentials & Highlights".
    credentials: [
      "Outstanding Research Scientist Award (2010), School of Engineering, University of Michigan, Ann Arbor",
      "Recognition for Innovative and Groundbreaking Teaching (2025–26), Technion — Israel Institute of Technology"
    ],

    // ── Full resume — stored here; About page needs updating to display these sections ──

    appointments: [
      { years: "2018 – present", role: "Retired Associate Professor of Mechanical Engineering, Technion-IIT, Israel" },
      { years: "2020 – present", role: "Senior Researcher, Neaman Institute" },
      { years: "2018 – present", role: "Director of Operation, Technion Hub for Entrepreneurship and Innovation" },
      { years: "2010 – 2018",   role: "Associate Professor of Mechanical Engineering, Technion-IIT, Israel" },
      { years: "2014 – 2018",   role: "Associate Professor of Science and Technology Education" },
      { years: "2010 – 2018",   role: "Director, J.W. Ullmann Center for Manufacturing Systems and Robotics, Technion" },
      { years: "2000 – 2010",   role: "Research Scientist in Advanced Manufacturing, University of Michigan, Ann Arbor" },
      { years: "2000 – 2010",   role: "Adjunct Senior Teaching Fellow, Technion-IIT, Israel" },
      { years: "2001 – 2009",   role: "Founder and co-owner, Senso-Optics Ltd. (Electro-Optical Company), Israel" },
      { years: "1972 – 2000",   role: "Director of a large R&D Department, Rafael, Israel" }
    ],

    education: [
      { years: "1996 – 1997", degree: "Executive MBA with Highest Honors, University of Tel Aviv, Israel" },
      { years: "1984 – 1987", degree: "Doctor of Philosophy in Mechanical Engineering, University of Michigan, Ann Arbor" },
      { years: "1973 – 1977", degree: "Master of Science in Mechanical Engineering, Technion, Israel" },
      { years: "1968 – 1972", degree: "Bachelor of Science in Mechanical Engineering with Honors, Technion, Israel" }
    ],

    areasOfInterest: [
      "Engineering education",
      "Entrepreneurship and Innovation in Deep-Tech",
      "Doctoral Research Management",
      "Assistive Technology for improving the quality of life of physically challenged populations",
      "Brain–Computer Interface for Rehabilitation",
      "Machine Design",
      "Manufacturing Systems with a focus on Non-contact, Electro-optical Metrology",
      "R&D Project Management"
    ],

    honorsAndAwards: [
      "Outstanding Research Scientist Award (2010), School of Engineering, University of Michigan, Ann Arbor",
      "Recognition for Innovative and Groundbreaking Teaching (2025–26), Technion — Israel Institute of Technology"
    ],

    googleScholarUrl: "https://scholar.google.com/citations?user=Qc3gTg0AAAAJ&hl=en"
  },

  // ─── CONTACT ───────────────────────────────────────────────────────────────
  contact: {
    email: "reuvenk@technion.co.il",
    phone: "052-281-5549",
    office: "Dan Kahn bldg., room 410",
    officeHours: "By appointment via email",   // stored; contact page needs updating to display
    mailingAddress: [                           // stored; contact page needs updating to display
      "Faculty of Mechanical Engineering",
      "Technion — Israel Institute of Technology",
      "Haifa 3200003, Israel"
    ],
    // Links rendered on the Contact page as labelled anchor tags.
    // Remove or comment out any entry whose URL you don't want to publish yet.
    links: [
      { label: "Personal Website", url: "https://meeng.technion.ac.il/member/reuven-katz-2/" },
      { label: "Google Scholar",   url: "https://scholar.google.com/citations?user=Qc3gTg0AAAAJ&hl=en" },
      { label: "Reuven Katz on LinkedIn", url: "https://www.linkedin.com/in/reuven-katz-37b37018/" }
    ]
  }
};
