// Conference data. Each deadline: date (YYYY-MM-DD), time (HH:MM, default 23:59), tz ('AoE' | 'UTC' | IANA zone),
// status: 'announced' (official site) | 'provisional' (tentative / third-party listing) | 'estimated' (from last year's pattern)
// Last checked: 1 Jan 2027
window.LAST_CHECKED = "2027-01-01";
window.TOPICS = {
  aied:  { label: "AI in education",            color: "#0F8A7E" },
  la:    { label: "Learning analytics & EDM",   color: "#4C57C9" },
  ls:    { label: "Learning sciences & CSCL",   color: "#B87A0B" },
  csed:  { label: "Computing education",        color: "#C03E66" },
  cci:   { label: "Children & HCI",             color: "#8A4CC4" },
  tel:   { label: "Technology-enhanced learning", color: "#3E7A3A" },
  edres: { label: "Education research",         color: "#8B5A3A" },
  engd:  { label: "Engineering education",      color: "#2F6F9F" },
  stem:  { label: "STEM education",             color: "#C4561E" },
  comp:  { label: "Comparative & international education", color: "#5B6B7F" }
};
window.CONFERENCES = [
  {
    id: "lak27", country: "Brazil", start: "2027-03-08", short: "LAK", rank: "A", year: 2027, name: "International Conference on Learning Analytics & Knowledge",
    topics: ["la"], region: "Americas", place: "Recife, Brazil", dates: "8–12 Mar 2027",
    url: "https://www.solaresearch.org/events/lak/lak27/general-call/",
    note: "Research papers will be published as a Journal of Learning Analytics special issue (trial for 2027).",
    deadlines: [
      { label: "Research abstracts", date: "2026-09-21", status: "announced" },
      { label: "Full & short papers", date: "2026-09-28", status: "announced" },
      { label: "Doctoral consortium", date: "2026-10-13", status: "announced" },
      { label: "Practitioner reports (extended)", date: "2026-10-22", status: "announced" },
      { label: "AI Agents Academy (extended)", date: "2026-10-27", status: "announced" },
      { label: "Posters & demos", date: "2026-11-09", status: "announced" },
      { label: "Workshop papers", date: "2026-12-04", status: "announced", note: "Individual workshops may set their own dates." }
    ]
  },
  {
    id: "isls27", country: "India", start: "2027-06-12", short: "ISLS", year: 2027, name: "ISLS Annual Meeting (ICLS + CSCL)",
    topics: ["ls"], region: "Asia", place: "IIT Bombay, Mumbai, India", dates: "12–16 Jun 2027",
    url: "https://2027.isls.org/",
    deadlines: [
      { label: "Draft submissions (title, abstract)", date: "2026-10-09", status: "announced" },
      { label: "Final papers, posters, symposia", date: "2026-10-21", status: "announced" },
      { label: "Interactive tools & demos", date: "2026-12-06", status: "announced" }
    ]
  },
  {
    id: "csedu27", country: "Italy", start: "2027-04-16", short: "CSEDU", rank: "B", year: 2027, name: "International Conference on Computer Supported Education",
    topics: ["tel"], region: "Europe", place: "Rome, Italy", dates: "16–18 Apr 2027",
    url: "https://csedu.scitevents.org/ImportantDates.aspx",
    deadlines: [
      { label: "Regular papers (1st stage, extended)", date: "2026-12-01", status: "announced" },
      { label: "Workshop, special session, tutorial, demo & panel proposals", date: "2026-11-27", status: "announced" },
      { label: "Position papers & regular papers (2nd stage, extended)", date: "2027-01-04", status: "announced" },
      { label: "Workshop, special session & abstracts track papers", date: "2027-02-16", status: "announced" }
    ]
  },
  {
    id: "educon27", country: "Romania", start: "2027-04-05", short: "EDUCON", rank: "C", year: 2027, name: "IEEE Global Engineering Education Conference",
    topics: ["engd"], region: "Europe", place: "Politehnica University of Timișoara, Romania", dates: "5–9 Apr 2027",
    url: "https://educon-conference.org/2027/authors/call-for-papers",
    deadlines: [
      { label: "Abstracts (all paper formats)", date: "2026-10-30", status: "announced" },
      { label: "Preliminary papers; full workshop & panel proposals", date: "2026-12-14", status: "announced" }
    ]
  },
  {
    id: "earli27", country: "United Kingdom", start: "2027-08-23", short: "EARLI", year: 2027, name: "EARLI Biennial Conference",
    topics: ["edres", "ls"], region: "Europe", place: "Queen's University Belfast, Northern Ireland", dates: "23–27 Aug 2027",
    url: "https://earli.org/events/earli2027",
    note: "JURE 2027 pre-conference: 21–22 Aug 2027.",
    deadlines: [ { label: "Proposals (extended)", date: "2026-12-02", status: "announced", note: "The official page gives no time or time zone." } ]
  },
  {
    id: "gccce27", country: "Singapore", start: "2027-05-31", short: "GCCCE", year: 2027, name: "Global Chinese Conference on Computers in Education",
    topics: ["tel"], region: "Asia", place: "Singapore University of Social Sciences, Singapore", dates: "31 May – 3 Jun 2027",
    url: "https://www.suss.edu.sg/about/engagement-collaboration/centres/teaching-learning-centre/gccce-2027",
    deadlines: [ { label: "Papers (extended)", date: "2027-01-06", status: "announced", note: "Main conference, English Paper Track and Doctoral Student Forum. No time zone given." } ]
  },
  {
    id: "iticse27", country: "United Kingdom", start: "2027-07-12", short: "ITiCSE", rank: "B", year: 2027, name: "ACM Innovation and Technology in Computer Science Education",
    topics: ["csed"], region: "Europe", place: "University of Glasgow, Scotland", dates: "12–14 Jul 2027",
    url: "https://iticse.acm.org/2027/important-dates/",
    deadlines: [
      { label: "Abstracts (mandatory)", date: "2027-01-11", status: "announced" },
      { label: "Working group proposals", date: "2027-01-11", status: "announced" },
      { label: "Full papers", date: "2027-01-18", status: "announced" },
      { label: "Panels, posters, tips/techniques/courseware & doctoral consortium", date: "2027-03-15", status: "announced" }
    ]
  },
  {
    id: "icalt27", country: "Germany", start: "2027-07-19", short: "ICALT", rank: "B", year: 2027, name: "IEEE International Conference on Advanced Learning Technologies",
    topics: ["tel"], region: "Europe", place: "FH Dortmund, Germany", dates: "19–22 Jul 2027",
    url: "https://tc.computer.org/tclt/icalt-2027/",
    note: "ICALT has extended its deadline by 2–4 weeks in most recent years.",
    deadlines: [ { label: "All papers (full, short, discussion, DC)", date: "2027-01-15", tz: "America/Los_Angeles", status: "announced" } ]
  },
  {
    id: "idc27", country: "United States", start: "2027-06-21", short: "IDC", rank: "B", year: 2027, name: "ACM Interaction Design and Children",
    topics: ["cci"], region: "Americas", place: "University of Washington, Seattle, USA", dates: "21–24 Jun 2027",
    url: "https://idc.acm.org/2027/calls/",
    deadlines: [
      { label: "Abstracts & author info (papers, pictorials)", date: "2027-01-18", status: "announced" },
      { label: "Full & short papers, pictorials", date: "2027-01-25", status: "announced" },
      { label: "Workshop proposals", date: "2027-02-01", status: "announced" },
      { label: "Work-in-progress papers", date: "2027-03-22", status: "announced" },
      { label: "Demos & doctoral consortium", date: "2027-03-29", status: "announced" },
      { label: "Research & design challenge", date: "2027-04-12", status: "announced" }
    ]
  },
  {
    id: "asee27", country: "Canada", start: "2027-06-20", short: "ASEE", year: 2027, name: "ASEE Annual Conference & Exposition",
    topics: ["engd"], region: "Americas", place: "Toronto, Canada", dates: "20–23 Jun 2027",
    url: "https://www.asee.org/events/2027-Annual-Conference-Exposition/Paper-Management/Call-for-Papers",
    deadlines: [
      { label: "Abstracts", date: "2026-10-14", status: "announced", note: "Most divisions; no extension." },
      { label: "Draft papers", date: "2027-01-20", status: "announced", note: "Date used by most divisions; check your division's call." }
    ]
  },
  {
    id: "aied27", country: "Australia", start: "2027-07-18", short: "AIED", rank: "A", year: 2027, name: "International Conference on Artificial Intelligence in Education",
    topics: ["aied"], region: "Oceania", place: "Adelaide Convention Centre, Australia (Festival of Learning)", dates: "18–23 Jul 2027",
    url: "https://www.aied-conference.org/2027/important-dates",
    note: "Dates for other tracks (Blue Sky, PIP, WideAIED, LBR, DC, workshops) will be announced in their calls.",
    deadlines: [
      { label: "Abstracts (main track)", date: "2027-01-22", status: "announced" },
      { label: "Full papers (main track)", date: "2027-02-01", status: "announced" }
    ]
  },
  {
    id: "las27", country: "Australia", start: "2027-07-18", short: "L@S", rank: "B", year: 2027, name: "ACM Conference on Learning @ Scale",
    topics: ["la", "tel"], region: "Oceania", place: "Adelaide, Australia (Festival of Learning)", dates: "18–23 Jul 2027",
    url: "https://learningatscale.hosting.acm.org/las2027/call-for-papers/",
    deadlines: [
      { label: "Abstracts (research & WiP)", date: "2027-01-30", status: "announced", note: "Deadlines are final, with no extensions." },
      { label: "Research & WiP papers", date: "2027-02-06", status: "announced" },
      { label: "Demo papers", date: "2027-04-14", status: "announced" }
    ]
  },
  {
    id: "edm27", country: "Australia", start: "2027-07-18", short: "EDM", rank: "B", year: 2027, name: "International Conference on Educational Data Mining",
    topics: ["la"], region: "Oceania", place: "Adelaide, Australia (Festival of Learning)", dates: "18–23 Jul 2027",
    url: "https://educationaldatamining.org/edm2027/important-dates/",
    deadlines: [
      { label: "Abstracts (full & short papers)", date: "2027-02-08", status: "announced", note: "Deadlines are firm." },
      { label: "Full, short & industry papers", date: "2027-02-15", status: "announced" },
      { label: "Posters, demos & doctoral consortium", date: "2027-03-27", status: "announced" }
    ]
  },
  {
    id: "fie27", country: "United States", start: "2027-10-10", short: "FIE", rank: "C", year: 2027, name: "IEEE Frontiers in Education",
    topics: ["engd", "csed"], region: "Americas", place: "Dallas, Texas, USA", dates: "10–13 Oct 2027",
    url: "https://fie-conference.org/",
    deadlines: [ { label: "Abstracts", date: "2027-02-01", status: "estimated", note: "FIE 2026 abstracts were due 26 Jan, extended to 2 Feb. The FIE 2027 call was not yet out on 1 Jan 2027." } ]
  },
  {
    id: "aect27", country: "United States", start: "2027-11-09", short: "AECT", year: 2027, name: "AECT International Convention",
    topics: ["tel", "edres"], region: "Americas", place: "Chicago, Illinois, USA", dates: "9–13 Nov 2027",
    url: "https://www.aect.org/events/convention/proposals",
    note: "Dates may be subject to change. Submission system opens 4 Jan 2027.",
    deadlines: [ { label: "Proposals", date: "2027-02-17", time: "23:59", tz: "America/Los_Angeles", status: "announced", note: "No deadline extension." } ]
  },
  {
    id: "icer27", country: "United States", start: "2027-08-02", short: "ICER", rank: "A", year: 2027, name: "ACM International Computing Education Research",
    topics: ["csed"], region: "Americas", place: "Sacramento, California, USA", dates: "2–5 Aug 2027",
    url: "https://2027.icer.acm.org/",
    deadlines: [
      { label: "Titles & abstracts", date: "2027-04-02", status: "announced" },
      { label: "Research papers", date: "2027-04-09", status: "announced" }
    ]
  },
  {
    id: "ectel27", country: "Germany", start: "2027-09-20", short: "EC-TEL", rank: "B", year: 2027, name: "European Conference on Technology Enhanced Learning",
    topics: ["tel"], region: "Europe", place: "Cologne, Germany", dates: "20–24 Sep 2027",
    url: "https://ea-tel.eu/ectel2027/cfp",
    note: "The official call says important dates will be announced on 15 Jan 2027.",
    deadlines: [
      { label: "Abstracts (mandatory)", date: "2027-03-15", status: "estimated", note: "Recent editions: abstracts mid-March, full papers two weeks later." },
      { label: "Full papers", date: "2027-03-29", status: "estimated" }
    ]
  },
  {
    id: "comped27", country: "Brazil", start: "2027-09-28", short: "CompEd", year: 2027, name: "ACM Global Computing Education Conference",
    topics: ["csed"], region: "Americas", place: "Insper, São Paulo, Brazil", dates: "28 Sep – 2 Oct 2027",
    url: "https://comped.acm.org/2027/call-for-submissions/",
    deadlines: [
      { label: "Abstracts (regular papers)", date: "2027-03-15", status: "announced" },
      { label: "Working group & panel proposals", date: "2027-03-15", status: "announced" },
      { label: "Full papers", date: "2027-04-12", status: "announced" }
    ]
  },
  {
    id: "bea27", country: "United States", start: "2027-06-01", short: "BEA", year: 2027, name: "Workshop on Innovative Use of NLP for Building Educational Applications (at NAACL)",
    topics: ["aied"], region: "Americas", place: "With NAACL 2027, San Francisco, USA", dates: "Within 1–5 Jun 2027 (day TBD)",
    url: "https://sig-edu.org/bea/2027",
    deadlines: [ { label: "Papers", date: "2027-02-05", status: "announced" } ]
  },
  {
    id: "aera28", country: "United States", start: "2028-04-19", short: "AERA", year: 2028, name: "AERA Annual Meeting",
    topics: ["edres"], region: "Americas", place: "Philadelphia, USA", dates: "19–23 Apr 2028",
    url: "https://www.aera.net/Events-Meetings/Annual-Meeting/Future-Annual-Meetings",
    deadlines: [ { label: "Paper & session submissions", date: "2027-07-23", status: "estimated", note: "AERA 2027 closed 24 Jul 2026." } ]
  },
  {
    id: "cesi27", country: "India", start: "2027-11-20", short: "CESI", year: 2027, name: "Annual International Conference of the Comparative Education Society of India",
    topics: ["comp", "edres"], region: "Asia", place: "Venue TBA, India", dates: "Nov/Dec 2027",
    url: "https://www.cesindia.net/",
    deadlines: [ { label: "Abstracts", date: "2027-07-25", status: "estimated", note: "CESI 2026 abstracts closed 25 Jul 2026 (extended)." } ]
  },
  {
    id: "cies28", country: "United States", start: "2028-04-08", short: "CIES", year: 2028, name: "Comparative and International Education Society Annual Conference",
    topics: ["comp"], region: "Americas", place: "Seattle, USA", dates: "8–12 Apr 2028",
    url: "https://conference.cies.us/",
    deadlines: [ { label: "All proposals", date: "2027-09-02", time: "23:59", tz: "America/New_York", status: "estimated", note: "Recent CIES deadlines: 10 Sep 2024, 26 Aug 2025, 3 Sep 2026. No extensions are given." } ]
  },
  {
    id: "ecer27", country: "Hungary", start: "2027-08-31", short: "ECER", year: 2027, name: "European Conference on Educational Research (EERA)",
    topics: ["edres", "comp"], region: "Europe", place: "University of Debrecen, Hungary", dates: "31 Aug – 3 Sep 2027",
    url: "https://eera-ecer.de/conferences/ecer-2027-debrecen/submission",
    note: "Emerging Researchers' Conference: 30–31 Aug 2027.",
    deadlines: [ { label: "Papers, posters & symposia", date: "2027-01-31", time: "23:59", tz: "Europe/Berlin", status: "announced", note: "23:59 CET; no late submissions." } ]
  },
  {
    id: "bera27", country: "United Kingdom", start: "2027-09-14", short: "BERA", year: 2027, name: "British Educational Research Association Annual Conference",
    topics: ["edres"], region: "Europe", place: "University of Manchester, UK", dates: "14–16 Sep 2027",
    url: "https://www.bera.ac.uk/conference/bera-conference-2027/abstract-submission",
    deadlines: [ { label: "Abstracts", date: "2027-01-31", time: "23:59", tz: "Europe/London", status: "announced" } ]
  },
  {
    id: "pme50", country: "Japan", start: "2027-07-19", short: "PME", year: 2027, name: "Conference of the International Group for the Psychology of Mathematics Education (PME 50)",
    topics: ["stem"], region: "Asia", place: "National Olympics Memorial Youth Center, Tokyo, Japan", dates: "19–24 Jul 2027",
    url: "https://pme50-tokyo.jp/submission/",
    deadlines: [
      { label: "Pre-submission support requests", date: "2026-12-08", status: "announced" },
      { label: "Research forum initial proposals (by email)", date: "2026-12-15", status: "announced" },
      { label: "Research reports, colloquia & publication reports", date: "2027-01-15", status: "announced", note: "No time zone given." },
      { label: "Research forum revised proposals (ConfTool)", date: "2027-01-15", status: "announced" },
      { label: "Oral communications, posters, working groups & seminars", date: "2027-03-01", status: "announced" }
    ]
  },
  {
    id: "is2tem27", country: "Singapore", start: "2027-06-01", short: "IS²TEM", year: 2027, name: "International Science and STEM Education Conference",
    topics: ["stem"], region: "Asia", place: "NIE, NTU Singapore", dates: "1–4 Jun 2027",
    url: "https://www.is2tem-singapore.org/conference2027/call-for-papers/",
    deadlines: [
      { label: "Abstracts", date: "2027-01-18", time: "12:00", tz: "Asia/Singapore", status: "announced" },
      { label: "Full papers (for Best Paper consideration)", date: "2027-03-31", time: "12:00", tz: "Asia/Singapore", status: "announced" },
      { label: "Full papers (proceedings)", date: "2027-06-28", time: "12:00", tz: "Asia/Singapore", status: "announced" }
    ]
  },
  {
    id: "esera27", country: "Spain", start: "2027-08-30", short: "ESERA", year: 2027, name: "European Science Education Research Association Conference",
    topics: ["stem"], region: "Europe", place: "Málaga, Spain", dates: "30 Aug – 3 Sep 2027",
    url: "https://esera2027.org/key-dates/",
    deadlines: [ { label: "Proposals", date: "2027-01-31", time: "23:59", tz: "Europe/Madrid", status: "announced", note: "23:59 CET (UTC+1)." } ]
  },
  {
    id: "eesd27", country: "Finland", start: "2027-06-14", short: "EESD", year: 2027, name: "International Conference on Engineering Education for Sustainable Development",
    topics: ["engd", "stem"], region: "Europe", place: "Turku, Finland", dates: "14–17 Jun 2027",
    url: "https://www.turkuamk.fi/en/event/engineering-for-sustainable-development-eesd2027/",
    deadlines: [
      { label: "Abstracts", date: "2026-10-15", status: "announced" },
      { label: "Full papers", date: "2027-02-15", status: "announced" }
    ]
  },
  {
    id: "narst28", country: "Canada", start: "2028-03-19", short: "NARST", year: 2028, name: "NARST Annual International Conference (science education)",
    topics: ["stem"], region: "Americas", place: "Montreal, Canada", dates: "19–22 Mar 2028",
    url: "https://narst.org/",
    deadlines: [ { label: "Proposals", date: "2027-08-15", time: "17:00", tz: "America/New_York", status: "estimated", note: "NARST 2027 closed 15 Aug 2026, 5 pm in the submitter's local time." } ]
  },
  {
    id: "icce27", country: "TBA", start: "2027-11-29", short: "ICCE", rank: "C", year: 2027, name: "International Conference on Computers in Education",
    topics: ["tel"], region: "TBA", place: "Venue TBA (Asia-Pacific)", dates: "Nov/Dec 2027",
    url: "https://apsce.net/",
    deadlines: [ { label: "Main conference papers", date: "2027-05-11", tz: "UTC", status: "estimated", note: "ICCE 2026 main papers closed 12 May 2026; workshop papers 11 Aug 2026." } ]
  },
  {
    id: "t4e27", country: "India", start: "2027-12-06", short: "T4E", year: 2027, name: "International Conference on Technology for Education",
    topics: ["tel"], region: "Asia", place: "Venue TBA, India", dates: "Dec 2027",
    url: "https://tc.computer.org/tclt/",
    deadlines: [
      { label: "Abstracts", date: "2027-07-15", status: "estimated", note: "T4E abstracts closed 22 Jul 2025 and 19 Jul 2026 (extended from 3 Jul); full papers a week later." },
      { label: "Full papers", date: "2027-07-22", status: "estimated" }
    ]
  },
  {
    id: "chi28", country: "South Africa", start: "2028-05-08", short: "CHI", rank: "A*", year: 2028, name: "ACM CHI Conference on Human Factors in Computing Systems",
    topics: ["cci"], region: "Africa", place: "Cape Town, South Africa", dates: "8–12 May 2028",
    url: "https://chi2028.acm.org/",
    deadlines: [ { label: "Full papers", date: "2027-09-09", status: "estimated", note: "CHI papers closed 11 Sep 2025 (CHI 2026) and 10 Sep 2026 (CHI 2027)." } ]
  },
  {
    id: "lak28", country: "TBA", start: "2028-03-13", short: "LAK", rank: "A", year: 2028, name: "International Conference on Learning Analytics & Knowledge",
    topics: ["la"], region: "TBA", place: "Venue TBA", dates: "Spring 2028",
    url: "https://www.solaresearch.org/events/lak/",
    deadlines: [ { label: "Full & short papers", date: "2027-09-27", status: "estimated", note: "LAK papers closed 23 Sep 2024 (LAK25), 29 Sep 2025 (LAK26) and 28 Sep 2026 (LAK27, abstracts a week earlier)." } ]
  },
  {
    id: "isls28", country: "United States", start: "2028-06-12", short: "ISLS", year: 2028, name: "ISLS Annual Meeting (ICLS + CSCL)",
    topics: ["ls"], region: "Americas", place: "University of Illinois Urbana-Champaign, USA", dates: "Mid-Jun 2028",
    url: "https://www.isls.org/",
    deadlines: [ { label: "Papers, posters, symposia", date: "2027-10-15", status: "estimated", note: "ISLS 2027: drafts 9 Oct 2026, final papers 21 Oct 2026. ISLS 2026 papers were due in early Oct 2025." } ]
  },
  {
    id: "educon28", country: "United Arab Emirates", start: "2028-04-10", short: "EDUCON", rank: "C", year: 2028, name: "IEEE Global Engineering Education Conference",
    topics: ["engd"], region: "Asia", place: "Dubai, UAE", dates: "Spring 2028",
    url: "https://educon-conference.org/",
    deadlines: [
      { label: "Abstracts (all paper formats)", date: "2027-10-15", status: "estimated", note: "EDUCON abstracts closed 8 Oct 2024, 29 Sep 2025 and 30 Oct 2026." },
      { label: "Preliminary papers", date: "2027-11-30", status: "estimated", note: "Preliminary/full papers closed 15 Nov 2024, 10 Nov 2025 and 14 Dec 2026." }
    ]
  },
  {
    id: "earli29", country: "TBA", start: "2029-08-27", short: "EARLI", year: 2029, name: "EARLI Biennial Conference",
    topics: ["edres", "ls"], region: "Europe", place: "Venue TBA", dates: "Late Aug 2029",
    url: "https://www.earli.org/calendar",
    deadlines: [ { label: "Proposals", date: "2028-11-15", status: "estimated", note: "EARLI is biennial. Proposals closed 5 Nov 2024 (EARLI 2025) and 2 Dec 2026 (EARLI 2027, extended)." } ]
  },
  // Recently closed (shown with "Show passed")
  {
    id: "cesi26", country: "India", start: "2026-11-19", short: "CESI", year: 2026, name: "Annual International Conference of the Comparative Education Society of India",
    topics: ["comp", "edres"], region: "Asia", place: "Aligarh Muslim University, India", dates: "19–21 Nov 2026",
    url: "https://www.cesindia.net/cesi-conference-2026.html",
    deadlines: [ { label: "Abstracts (extended)", date: "2026-07-25", status: "announced" } ]
  },
  {
    id: "episteme11", country: "India", start: "2027-01-05", short: "epiSTEME", year: 2027, name: "epiSTEME 11: Review of Research in Science, Technology and Mathematics Education",
    topics: ["stem"], region: "Asia", place: "HBCSE-TIFR, Mumbai, India", dates: "5–8 Jan 2027",
    url: "https://episteme11.hbcse.tifr.res.in/",
    deadlines: [ { label: "Full papers (extended)", date: "2026-07-15", status: "announced" } ]
  },
  {
    id: "narst27", country: "United States", start: "2027-03-14", short: "NARST", year: 2027, name: "NARST 100th Annual International Conference (science education)",
    topics: ["stem"], region: "Americas", place: "Boston, USA", dates: "14–17 Mar 2027",
    url: "https://narst.org/announce/2027-conference-call-for-proposals",
    deadlines: [ { label: "Proposals", date: "2026-08-15", time: "17:00", tz: "America/New_York", status: "announced", note: "Deadline was 5 pm in the submitter's local time." } ]
  },
  {
    id: "cies27", country: "United States", start: "2027-04-03", short: "CIES", year: 2027, name: "Comparative and International Education Society Annual Conference",
    topics: ["comp"], region: "Americas", place: "Madison, Wisconsin, USA", dates: "3–7 Apr 2027",
    url: "https://conference.cies.us/",
    deadlines: [ { label: "All proposals", date: "2026-09-03", time: "23:59", tz: "America/New_York", status: "announced" } ]
  },
  {
    id: "t4e26", country: "India", start: "2026-12-07", short: "T4E", year: 2026, name: "International Conference on Technology for Education",
    topics: ["tel"], region: "Asia", place: "IIT Jodhpur, India", dates: "7–9 Dec 2026",
    url: "https://sites.google.com/view/t4e2026",
    deadlines: [
      { label: "Abstracts (extended)", date: "2026-07-19", status: "announced" },
      { label: "Full papers (extended)", date: "2026-07-26", status: "announced" },
      { label: "Workshops, teaching & tool demos", date: "2026-09-15", status: "announced" }
    ]
  },
  {
    id: "icce26", country: "New Zealand", start: "2026-11-30", short: "ICCE", rank: "C", year: 2026, name: "International Conference on Computers in Education",
    topics: ["tel"], region: "Oceania", place: "Ōtautahi Christchurch, New Zealand", dates: "30 Nov – 4 Dec 2026",
    url: "https://icce2026.csse.canterbury.ac.nz/",
    deadlines: [
      { label: "Main conference papers", date: "2026-05-12", tz: "UTC", status: "announced" },
      { label: "Workshop papers", date: "2026-08-11", tz: "UTC", status: "announced" }
    ]
  },
  {
    id: "chi27", country: "United States", start: "2027-05-10", short: "CHI", rank: "A*", year: 2027, name: "ACM CHI Conference on Human Factors in Computing Systems",
    topics: ["cci"], region: "Americas", place: "Pittsburgh, USA", dates: "10–14 May 2027",
    url: "https://chi2027.acm.org/",
    deadlines: [ { label: "Full papers", date: "2026-09-10", status: "announced" } ]
  },
  {
    id: "aera27", country: "Canada", start: "2027-04-14", short: "AERA", year: 2027, name: "AERA Annual Meeting",
    topics: ["edres"], region: "Americas", place: "Toronto, Canada", dates: "14–18 Apr 2027",
    url: "https://www.aera.net/Events-Meetings/Annual-Meeting/2027-Annual-Meeting-Call-for-Paper-and-Session-Submissions",
    deadlines: [ { label: "Paper & session submissions", date: "2026-07-24", status: "announced" } ]
  }
];
