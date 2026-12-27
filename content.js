/* All the words and facts on the site live here. Leave a value as "" (or a list as []) and the site hides it. */
window.CONTENT = {
  name: "Nikilesh",
  title: ["AI & ML", "Engineer"],
  quote: "I build AI that shows its sources, so people can check the answer for themselves.",
  email: "nikileshs194@gmail.com",   // shown on the contact button once you add it
  resume: "assets/Nikilesh_Resume.pdf",                        // e.g. "assets/resume.pdf"
  links: { GitHub: "https://github.com/nikileshs194-hash", LinkedIn: "https://www.linkedin.com/in/nikilesh-nikilesh" },

  door: { title: "AI that shows its sources", text: "Every project starts with one question: can the person using it check the answer?" },
  stats: [
    { n: 9.2, d: 1, suffix: "", label: "CGPA in B.E. CSE (AI & ML)" },
    { n: 642, suffix: "", label: "Citation checks passed, none failed" },
    { n: 11, suffix: "", label: "Projects designed and built" },
    { n: 96, suffix: "%", label: "Sign language letters read correctly" }
  ],

  about: {
    lead: "I’m Nikilesh, an AI and ML student turning messy data into *clear, checkable* answers, from the first model to the last screen.",
    text: "I work across the whole stack: agents and retrieval in Python, models that run on small machines, and the interface people actually use.",
    meta: [["9.2", "CGPA"], ["2024 – 2028", "B.E. in CSE (AI & ML), third year"], ["College", "Maharaja Institute of Technology Mysore"], ["Innovatex", "General Secretary"]]
  },

  work: [
    { name: "Sachet", stack: "LangGraph, FastAPI, pgvector, LightGBM, Next.js", live: "", kind: "AI for finance", text: "Reads Indian companies’ annual reports like a forensic accountant and links every red flag to its page.", shots: ["sachet"], link: "" },
    { name: "PolicyTrail", stack: "FastAPI, Qdrant, Groq, React, Three.js", live: "https://policytrail.onrender.com", kind: "AI for public policy", text: "Shows what each Union Budget speech said about a theme, or that it said nothing.", shots: ["policytrail", "policytrail-ask", "policytrail-atlas"], link: "https://github.com/nikileshs194-hash/PolicyTrail" },
    { name: "Aaroh", stack: "llama.cpp, ONNX, FastAPI, React", live: "", kind: "Offline AI for schools", text: "Turns a school’s old computer into a private AI assistant for the whole class, with no internet.", shots: ["aaroh-cover", "aaroh"], link: "https://github.com/nikileshs194-hash/Aaroh" },
    { name: "GigPilot", stack: "FastAPI, PostgreSQL, React, TypeScript", live: "", kind: "Full-stack product", text: "Tells a delivery rider which zone to head to next to reach the day’s goal. Shown with simulated data.", shots: ["gigpilot-home", "gigpilot", "gigpilot-zones"], link: "" },
    { name: "JeevanSetu", stack: "scikit-learn, XGBoost, FastAPI, Expo, Supabase", live: "https://axion-x-lime.vercel.app", kind: "AI for disaster response", text: "Flood prediction, SOS and alerts in one app, with a model trained on real Indian flood events.", shots: ["jeevansetu", "jeevansetu-map"], link: "https://github.com/nikileshs194-hash/AxionX" },
    { name: "Movie Buddy", stack: "Python, ChromaDB, Groq", live: "", kind: "AI recommendations", text: "Describe a mood and get up to five films or series, with where to stream them legally in India.", shots: ["moviebuddy"], link: "https://github.com/nikileshs194-hash/Movie_Buddy" },
    { name: "Saarthi AI", stack: "FAISS, Groq, FastAPI, Next.js, Redis", live: "", kind: "AI for citizens", text: "Six agents search official government sites and answer in plain language, with the sources.", shots: ["saarthi"], link: "https://github.com/nikileshs194-hash/saarthi-ai" },
    { name: "Vyom", stack: "Python, FastAPI, JavaScript", live: "", kind: "Hackathon team build", text: "The first GigPilot, by Team Vyom: an agent that plans a rider’s day across 32 Hyderabad zones.", shots: ["vyom", "vyom-map"], link: "https://github.com/nikileshs194-hash/Vyom" },
    { name: "Sign to Text", stack: "TensorFlow, MediaPipe, OpenCV", live: "", kind: "Computer vision", text: "Reads American Sign Language from a webcam and writes it as text, on an ordinary laptop.", shots: ["signs-cover", "signs"], link: "" },
    { name: "CourseHub", stack: "React, Vite, Supabase", live: "", kind: "Full-stack web app", text: "Course registration for a college, with seat limits, waitlists and timetable clash checks.", shots: ["coursehub"], link: "https://github.com/nikileshs194-hash/CourseHub" },
    { name: "Product API", stack: "FastAPI, SQLAlchemy, PostgreSQL, React", live: "", kind: "Backend", text: "A REST API with full create, read, update and delete, on FastAPI and PostgreSQL.", shots: ["productapi"], link: "https://github.com/nikileshs194-hash/fastapi-product-crud" }
  ],
  /* the order of the screens moving behind the portrait */
  reel: ["Sachet", "PolicyTrail", "GigPilot", "Saarthi AI", "Product API", "Sign to Text", "JeevanSetu", "Movie Buddy", "Aaroh", "CourseHub", "Vyom"],

  core: [
    { id: "sachet", name: "Sachet", kind: "AI · Finance", tag: "The warning signs, before the headlines.",
      steps: [["The problem", "Warning signs sit in the notes of annual reports that very few investors read to the end."],
              ["What I built", "Nineteen agents in four groups. Any claim that is not on the page it cites is dropped."],
              ["The result", "One explainable risk score. On 43 past cases it ranked trouble better than the Altman Z-score, 0.74 to 0.60."]],
      stack: "LangGraph · FastAPI · pgvector · LightGBM · Next.js", live: "", link: "" },
    { id: "policy", name: "PolicyTrail", kind: "AI · Public policy", tag: "Six budgets, one theme, every paragraph cited.",
      steps: [["The problem", "Budget speeches run to hundreds of paragraphs, so it is hard to see when a theme appeared, or quietly vanished."],
              ["What I built", "A search that runs on keywords and meaning together, across all six speeches from 2022 to 2026."],
              ["The result", "A cited timeline that marks silent years as silent. All 642 citation checks passed."]],
      stack: "Python · FastAPI · Qdrant · Groq · React", live: "https://policytrail.onrender.com", link: "https://github.com/nikileshs194-hash/PolicyTrail" },
    { id: "aaroh", name: "Aaroh", kind: "AI · Education", tag: "A private AI tutor on the school’s old computer.",
      steps: [["The problem", "AI tools need fast internet or costly hardware, and many schools have neither."],
              ["What I built", "A server that tests the computer it is on, picks the best model for it, and answers from NCERT textbooks."],
              ["The result", "13.8 tokens a second with no graphics card. In simulation, one laptop served about six students at once."]],
      stack: "llama.cpp · ONNX · FastAPI · React", live: "", link: "https://github.com/nikileshs194-hash/Aaroh" },
    { id: "gigpilot", name: "GigPilot", kind: "Full stack · Gig work", tag: "Know where to drive next.",
      steps: [["The problem", "Delivery riders guess where the next good order will be, and lose paid time in the wrong zone."],
              ["What I built", "A planner that weighs demand, travel time, rain and the rider’s own logged trips for each zone."],
              ["The result", "It suggests a move only when another zone is at least 10% better, so the advice stays steady."]],
      stack: "FastAPI · PostgreSQL · React · TypeScript · Docker", live: "", link: "" },
    { id: "jeevan", name: "JeevanSetu", kind: "AI · Disaster response", tag: "Flood warnings, before the water.",
      steps: [["The problem", "Flood warnings often reach people late, and help cannot find them once they do."],
              ["What I built", "Three models vote on live rain, soil and terrain readings. The app adds SOS and push alerts."],
              ["The result", "A flood risk level for the next 12 hours, learned from more than 210 real floods in 30 Indian cities."]],
      stack: "XGBoost · scikit-learn · FastAPI · Expo · Supabase", live: "https://axion-x-lime.vercel.app", link: "https://github.com/nikileshs194-hash/AxionX" },
    { id: "movie", name: "Movie Buddy", kind: "AI · Recommendations", tag: "Describe a mood, get a film.",
      steps: [["The problem", "People spend longer choosing what to watch than watching it."],
              ["What I built", "A search that understands mood, language, length and platform over 3,000 titles legal to stream in India."],
              ["The result", "Up to five picks, never one from outside the list. All 20 test questions pass."]],
      stack: "Python · ChromaDB · Groq", live: "", link: "https://github.com/nikileshs194-hash/Movie_Buddy" },
    { id: "saarthi", name: "Saarthi AI", kind: "AI · Public services", tag: "Ask once. Get the official answer.",
      steps: [["The problem", "Finding one official rule can mean searching through dozens of government websites."],
              ["What I built", "Six agents that search, filter, read, check and rank official pages, then write the answer."],
              ["The result", "A plain-language answer with its official sources listed, and a memory that grows with each search."]],
      stack: "FastAPI · FAISS · Groq · Next.js · Redis", live: "", link: "https://github.com/nikileshs194-hash/saarthi-ai" },
    { id: "vyom", name: "Vyom", kind: "Hackathon · Team build", tag: "The first GigPilot, built with Team Vyom.",
      steps: [["The problem", "A rider in Hyderabad has a daily goal, a few hours, and 32 zones to choose from."],
              ["What I built", "An agent that works the page by typed or spoken request, in English, Telugu or Kannada."],
              ["The result", "Every suggestion comes with its reasons and a confidence score. The rider accepts or ignores it."]],
      stack: "Python · FastAPI · JavaScript", live: "", link: "https://github.com/nikileshs194-hash/Vyom" },
    { id: "sign", name: "Sign to Text", kind: "Vision · Accessibility", tag: "Sign to a webcam, read it as text.",
      steps: [["The problem", "Most people cannot read sign language, and special hardware for it is out of reach."],
              ["What I built", "A model that finds 21 points on the hand and reads the letter from their positions."],
              ["The result", "96% of letters right on 10,163 test images, on an ordinary laptop."]],
      stack: "TensorFlow · MediaPipe · OpenCV · scikit-learn", live: "", link: "" },
    { id: "course", name: "CourseHub", kind: "Full stack · Education", tag: "Course registration without the queue.",
      steps: [["The problem", "Course sign-up breaks down when seats, credits and timetables are checked by hand."],
              ["What I built", "A system that enforces seat limits, credit limits and registration dates, and catches timetable clashes."],
              ["The result", "Full courses open a waitlist, and one dashboard shows every student, course and registration."]],
      stack: "React · Vite · Supabase", live: "", link: "https://github.com/nikileshs194-hash/CourseHub" },
    { id: "api", name: "Product API", kind: "Backend", tag: "The base every shop app needs.",
      steps: [["The problem", "Most apps rest on the same base: records you can add, read, change and remove safely."],
              ["What I built", "A REST API with checked inputs and a PostgreSQL database behind it."],
              ["The result", "Five endpoints, a React front end that uses them, and Docker to run it all."]],
      stack: "FastAPI · SQLAlchemy · PostgreSQL · React · Docker", live: "", link: "https://github.com/nikileshs194-hash/fastapi-product-crud" }
  ],

  /* 0 = languages and models, 1 = frameworks and tools, 2 = ideas */
  skills: [["Python",0],["Java",0],["C",0],["TypeScript",0],["SQL",0],["TensorFlow",0],["scikit-learn",0],["LightGBM",0],["PostgreSQL",0],["llama.cpp",0],
    ["LangGraph",1],["LangChain",1],["FastAPI",1],["React",1],["Next.js",1],["Tailwind",1],["Three.js",1],["MediaPipe",1],["OpenCV",1],["Qdrant",1],["pgvector",1],["Groq",1],["Docker",1],["AWS",1],["Azure",1],["GitHub Actions",1],["ONNX",1],["SHAP",1],
    ["RAG",2],["Agents",2],["MCP",2],["Hybrid search",2],["LLM evals",2],["Guardrails",2],["OOP",2],["DSA",2]],
  legend: ["Languages and models", "Frameworks and tools", "Ideas"],

  years: [2024, 2025, 2026, 2027, 2028],
  journey: [
    { at: 2024, big: "2024", when: "2024 – 2028", name: "B.E. in CSE (AI & ML)", place: "Maharaja Institute of Technology Mysore", text: "Third year now, with a CGPA of 9.2." },
    { at: 2026, big: "2026", when: "Third year", name: "General Secretary, Innovatex", place: "Maharaja Institute of Technology Mysore", text: "Leading Innovatex alongside my degree." },
    { at: 2026.7, big: "2026", when: "AI Hack X MRDU 2026", name: "Prize winner, Web Development", place: "Malla Reddy (Deemed to be University), Hyderabad", text: "Won in the Web Development domain." },
    { at: 2028, big: "Next", when: "Open to work", name: "AI and ML engineering roles", place: "Graduating in 2028", text: "Looking for a team that wants AI people can trust and check." }
  ],

  /* src: where the number can be checked. Leave the link "" when the code is not public. */
  numbers: [
    { n: 642, suffix: "", label: "Citation checks PolicyTrail passed, with none failing", src: ["PolicyTrail test summary", "https://github.com/nikileshs194-hash/PolicyTrail/blob/main/docs/phase5-6-summary.md"] },
    { n: 90.6, d: 1, suffix: "%", label: "Accuracy at telling whether a budget year covered a theme", src: ["PolicyTrail retrieval report", "https://github.com/nikileshs194-hash/PolicyTrail/blob/main/eval/retrieval_report.md"] },
    { n: 29290, suffix: "", label: "Textbook paragraphs Aaroh searches with no internet", src: ["Aaroh textbook index", "https://github.com/nikileshs194-hash/Aaroh/blob/main/docs/evidence/TEXTBOOKS.md"] },
    { n: 13.8, d: 1, suffix: "", label: "Tokens a second from Aaroh on a laptop with no graphics card", src: ["Aaroh benchmark results", "https://github.com/nikileshs194-hash/Aaroh/blob/main/docs/evidence/RESULTS.md"] },
    { n: 96, suffix: "%", label: "Letters Sign to Text read correctly, on 10,163 test images", src: ["Project test report, code not public yet", ""] }
  ],
  awardsTitle: "Hackathons and awards",
  awards: [
    ["Prize winner, AI Hack X MRDU 2026", "Web Development domain. Malla Reddy (Deemed to be University), Hyderabad"],
    ["Hack For Hire 2026", "Anvesana TBI, Shivamogga"],
    ["SRISHTI 2026 Hackathon", "SDM College of Engineering & Technology, Dharwad"],
    ["AVINYA 2.0, 24-hour national hackathon", "SJC Institute of Technology, Chikkaballapur"]
  ],

  close: ["Hiring for AI or ML?", "Let’s *talk*."]
};
