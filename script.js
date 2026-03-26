// ===== SCHOLARSHIP DATA =====
const scholarships = [
  { id:1, name:"National Merit Scholarship", type:"gov", field:"general", eligibility:"Students with 85%+ in 12th", deadline:"2026-04-05", amount:"₹50,000/year", description:"Merit-based scholarship for high-performing students across all streams.", documents:["12th Marksheet","Income Certificate","Aadhaar Card","Bank Passbook"], tips:"Fill in exact marks as per marksheet. Use official name matching Aadhaar.", link:"https://scholarships.gov.in", faq:[{q:"Who can apply?",a:"Any student with 85%+ in 12th from recognized board."},{q:"Is there income limit?",a:"Family income below ₹8L per annum."}], applyTime:"30 mins", difficulty:"easy", minMarks:85, maxIncome:"8L", categories:["general","obc","sc"] },
  { id:2, name:"Post-Matric SC/ST Scholarship", type:"gov", field:"general", eligibility:"SC/ST students in post-matric", deadline:"2026-04-15", amount:"Full tuition + ₹10,000", description:"Government scholarship for SC/ST students pursing post-matric education.", documents:["Caste Certificate","Income Certificate","Admission Letter","Marksheets"], tips:"Ensure caste certificate from correct authority.", link:"https://scholarships.gov.in", faq:[{q:"What courses covered?",a:"All post-matric in recognized institutions."},{q:"Private colleges?",a:"Yes, if affiliated."}], applyTime:"45 mins", difficulty:"medium", minMarks:0, maxIncome:"3L", categories:["sc","st"] },
  { id:3, name:"Tata Scholarship for Engineering", type:"private", field:"engineering", eligibility:"Engineering students, family income < ₹4L", deadline:"2026-04-02", amount:"₹1,00,000/year", description:"Tata Trust scholarship for meritorious engineering students from low-income families.", documents:["Engineering Admission Proof","Income Certificate","12th Marksheet","Recommendation Letter","SOP"], tips:"Highlight engineering projects in SOP.", link:"https://www.tatatrusts.org", faq:[{q:"All branches?",a:"Yes, all B.Tech/B.E branches."},{q:"Hostel?",a:"Yes, covered."}], applyTime:"60 mins", difficulty:"hard", minMarks:70, maxIncome:"4L", categories:["general","obc","sc","st","ews"] },
  { id:4, name:"INSPIRE Scholarship", type:"gov", field:"science", eligibility:"B.Sc/M.Sc students, top 1%", deadline:"2026-05-10", amount:"₹80,000/year", description:"DST INSPIRE scholarship for basic and natural sciences. ", documents:["Board Marksheet","University Admission","Aadhaar Card","Bank Account"], tips:"Apply through INSPIRE portal. Have board rank certificate ready.", link:"https://online-inspire.gov.in", faq:[{q:"Subjects?",a:"Physics, Chemistry, Math, Biology."},{q:"M.Sc?",a:"Yes, extends to M.Sc."}], applyTime:"40 mins", difficulty:"medium", minMarks:90, maxIncome:"99L", categories:["general","obc","sc","st"] },
  { id:5, name:"Reliance Foundation Scholarship", type:"private", field:"engineering", eligibility:"UG in top engineering colleges", deadline:"2026-04-20", amount:"₹2,00,000/year", description:"Prestigious Reliance Foundation scholarship for top engineering talent.", documents:["College ID","Marksheets","Income Proof","SOP","Resume","2 Recommendation Letters"], tips:"Focus on innovation in SOP.", link:"https://www.reliancefoundation.org", faq:[{q:"Which colleges?",a:"Top NIRF-ranked colleges."},{q:"Interview?",a:"Yes for shortlisted."}], applyTime:"90 mins", difficulty:"hard", minMarks:80, maxIncome:"99L", categories:["general","obc","sc","st"] },
  { id:6, name:"AICTE Pragati for Girls", type:"gov", field:"engineering", eligibility:"Girl students in AICTE colleges", deadline:"2026-04-30", amount:"₹50,000/year", description:"AICTE scheme supporting girl students in technical education.", documents:["Admission Letter","10th & 12th Marksheets","Income Certificate","Aadhaar","Bank Passbook"], tips:"One girl per family. Apply early.", link:"https://www.aicte-pragati.gov.in", faq:[{q:"Only engineering?",a:"All AICTE-approved courses."},{q:"Income?",a:"Below ₹8L."}], applyTime:"35 mins", difficulty:"easy", minMarks:60, maxIncome:"8L", categories:["general","obc","sc","st"] },
  { id:7, name:"Kotak Kanya Scholarship", type:"private", field:"general", eligibility:"Girl students, EWS", deadline:"2026-04-25", amount:"₹1,50,000/year", description:"Kotak Education Foundation empowering meritorious girls.", documents:["12th Marksheet","Income Proof","Aadhaar","College Admission","Bank Details"], tips:"Maintain 70%+ consistency.", link:"https://www.kotakeducation.org", faq:[{q:"GPA?",a:"Min 60% in 12th."},{q:"Professional?",a:"Yes: engineering, medical, law."}], applyTime:"45 mins", difficulty:"medium", minMarks:60, maxIncome:"3L", categories:["general","obc","sc","st"] },
  { id:8, name:"Central Sector Scholarship", type:"gov", field:"general",eligibility:"Top 20% in 12th board", deadline:"2026-04-10", amount:"₹20,000-36,000/year", description:"MHRD scholarship for college students from non-wealthy families.", documents:["12th Marksheet","College Admission","Income","Aadhaar","Bank Details"], tips:"Check board percentile. Apply on NSP.", link:"https://scholarships.gov.in", faq:[{q:"Income?",a:"Below ₹6L."},{q:"Renewable?",a:"Yes, annually."}], applyTime:"30 mins", difficulty:"easy", minMarks:80, maxIncome:"6L", categories:["general","obc","sc","st"] },
  { id:9, name:"KVPY Fellowship", type:"gov", field:"science", eligibility:"11th to 1st year B.Sc", deadline:"2026-05-15", amount:"₹5,000-7,000/month", description:"Prestigious DST KVPY fellowship for aptitude in basic sciences.", documents:["Board Marksheet","KVPY Admit Card","Aadhaar","College ID"], tips:"Study NCERT thoroughly.", link:"https://kvpy.iisc.ernet.in", faq:[{q:"Exam?",a:"Yes, national aptitude test + interview."},{q:"Duration?",a:"Through PhD."}], applyTime:"30 mins", difficulty:"hard", minMarks:75, maxIncome:"99L", categories:["general","obc","sc"] },
  { id:10, name:"Wipro Earthian Scholarship", type:"private", field:"science", eligibility:"Top teams in Earthian", deadline:"2026-06-01", amount:"₹5,00,000 grant", description:"Sustainability-focused scholarship for innovative environmental projects.", documents:["Project Report","Team Details","School ID","Mentor Recommendation"], tips:"Include data and impact metrics.", link:"https://www.wipro.com/earthian", faq:[{q:"Individuals?",a:"No, teams (3-5)."},{q:"School?",a:"Yes, separate categories."}], applyTime:"120 mins", difficulty:"hard", minMarks:0, maxIncome:"99L", categories:["general","obc","sc"] }
];

// ===== TRANSLATION STRINGS =====
const translations = {
  en: {
    nav_home:"Home", nav_scholarships:"Scholarships", nav_dashboard:"Dashboard", nav_assistant:"Assistant", nav_documents:"Documents", nav_login:"Login",
    notif_title:"Notifications", hero_badge:"Your Scholarship Journey Starts Here", hero_title:"Find & Win Scholarships Effortlessly", hero_desc:"Discover 150+ government & private scholarships, check eligibility instantly, get expert guidance.",
    explore_btn:"Explore Scholarships", dash_btn:"My Dashboard", stat_sch:"Scholarships", stat_stu:"Students Helped", stat_suc:"Success Rate",
    journey_title:"Start Your Journey", journey_desc:"Follow these steps to maximize your scholarship success", next_step:"Next Step",
    how_title:"How It Works", how_desc:"Simple steps to discover and win scholarships",
    how_1t:"Create Profile", how_1d:"Sign up and fill academic details.", how_2t:"Get Matched", how_2d:"Our engine recommends scholarships.",
    how_3t:"Prepare Docs", how_3d:"Use checklists and templates.", how_4t:"Apply & Track", how_4d:"Apply with guidance and track status.",
    feat_title:"Everything You Need to Succeed", feat_desc:"A complete toolkit for scholarship discovery.",
    feat1_t:"Smart Discovery", feat1_d:"Browse 150+ scholarships with smart filters.",
    feat2_t:"AI Assistant", feat2_d:"Get instant answers about eligibility.",
    feat3_t:"Track Progress", feat3_d:"Monitor applications and check probability.",
    feat4_t:"Document Center", feat4_d:"Checklists, templates, and guidance.",
    feat_explore:"Explore", feat_chat:"Chat Now", feat_dash:"Dashboard", feat_docs:"View Docs",
    latest_t:"Latest Scholarships", urgent_t:"Closing Soon",
    f_pages:"Pages", f_home:"Home", f_sch:"Scholarships", f_dash:"Dashboard", f_asst:"Assistant",
    f_resources:"Resources", f_docs:"Documents", f_faq:"FAQ", f_contact:"Contact",
    sch_title:"Explore Scholarships", sch_subtitle:"150+ opportunities to pursue your dreams",
    filter_type:"Type", filter_field:"Field", filter_deadline:"Deadline", filter_difficulty:"Difficulty",
    reset_filters:"Reset Filters", sort_by:"Sort by", search_placeholder:"Search scholarships...",
    no_results:"No scholarships found", no_results_desc:"Try adjusting your filters.",
    tab_overview:"Overview", tab_eligibility:"Eligibility", tab_documents:"Documents", tab_guide:"Form Guide", tab_faq:"FAQ",
    description:"Description", eligibility:"Eligibility", tips:"Tips for Success", official_page:"Official Page",
    save:"Save", apply_now:"Apply Now",
    dash_title:"Your Dashboard", dash_subtitle:"Track applications, deadlines & progress",
    edit_profile:"Edit Profile", viewed:"Viewed", saved:"Saved", applied:"Applied", closing_soon:"Closing Soon",
    upcoming_deadlines:"Upcoming Deadlines", tab_applications:"Applications", tab_saved:"Saved",
    tab_calendar:"Calendar", tab_recommendations:"Recommended",
    asst_title:"ScholarHub Assistant", asst_subtitle:"Your personal AI guide",
    asst_welcome:"Hello! I'm your ScholarHub Assistant. I can help with eligibility, documents, deadlines, and more.",
    quick_questions:"Quick Questions", q_am_eligible:"Am I eligible?", q_what_docs:"What documents?",
    q_timeline:"Timeline", q_mistakes:"Common mistakes", q_tips:"Tips for success", q_deadline:"Upcoming deadlines",
    suggested_actions:"Suggested Actions", chat_placeholder:"Type your question...", send:"Send",
    doc_title:"Documents & Resources", doc_subtitle:"Everything you need for applications",
    all_resources:"All Resources", checklists:"Checklists", templates:"Templates", guides:"Guides", samples:"Samples", tips:"Tips",
    login_title:"Welcome Back", login_subtitle:"Sign in to access dashboard", login_tab:"Login", signup_tab:"Sign Up",
    email:"Email", password:"Password", remember_me:"Remember me", login_btn:"Login", forgot_password:"Forgot password?",
    full_name:"Full Name", confirm_password:"Confirm Password", signup_btn:"Create Account", login_demo:"Demo: demo@scholarhub.com",
    complete_profile:"Complete Your Profile", category:"Student Category", field_study:"Field of Study",
    marks_12th:"12th Board Marks (%)", family_income:"Family Income", continue:"Continue",
    qn_title:"Quick Access", qn_desc:"Jump straight to what you need",
    qn1_t:"Scholarships", qn1_d:"Browse & apply", qn2_t:"Dashboard", qn2_d:"Track progress",
    qn3_t:"Assistant", qn3_d:"Get help", qn4_t:"Documents", qn4_d:"Templates & tips",
    rt_text:"Real-time: 42 students applied today · 3 new scholarships added",
    home_hero_title:"Your Scholarship Journey", home_hero_subtitle:"Discover scholarships, get AI-powered guidance, and track your applications with intelligent recommendations—all in one platform.",
    home_explore_btn:"Explore Scholarships", home_signup_btn:"Get Started", home_stat_scholarships:"Scholarships", home_stat_students:"Students Apply", home_stat_distributed:"Funds Distributed",
    home_journey_title:"Your Scholarship Journey", home_journey_subtitle:"Follow 4 simple steps to find and apply for scholarships",
    home_step1_title:"Discover", home_step1_desc:"Find 500+ scholarships matched to your profile",
    home_step2_title:"Filter", home_step2_desc:"Narrow down with advanced filters and recommendations",
    home_step3_title:"Prepare", home_step3_desc:"Get step-by-step guidance and document templates",
    home_step4_title:"Apply", home_step4_desc:"Submit applications and track progress from dashboard",
    home_features_title:"Why Choose ScholarHub?", home_features_subtitle:"Everything you need to succeed in one intelligent platform",
    home_feature1_title:"AI Assistant", home_feature1_desc:"Get instant answers to your scholarship questions with our intelligent chatbot",
    home_feature2_title:"Smart Recommendations", home_feature2_desc:"Discover scholarships that match your profile and increase your chances",
    home_feature3_title:"Document Templates", home_feature3_desc:"Ready-to-use templates for SOP, essays, and all required documents",
    home_feature4_title:"Application Tracking", home_feature4_desc:"Monitor all your applications with timeline, status, and deadline alerts",
    home_feature5_title:"Multi-Language Support", home_feature5_desc:"Access in English, Hindi, and Marathi for better understanding",
    home_feature6_title:"Mobile First Design", home_feature6_desc:"Seamless experience on smartphones, tablets, and desktops",
    home_latest_title:"Latest Scholarships", home_see_all:"View All →", home_cta_title:"Ready to Find Your Perfect Scholarship?", home_cta_subtitle:"Join thousands of students already using ScholarHub to secure their future",
    home_cta_explore:"Explore Now", home_cta_signup:"Create Account", home_quicknav_title:"Quick Links", home_quicknav_scholarships:"Discover opportunities", home_quicknav_dashboard:"Track applications",
    home_quicknav_assistant:"Get guidance", home_quicknav_documents:"Templates & guides",
    footer_tagline:"Making scholarships accessible to all students", footer_links:"Quick Links", footer_contact:"Contact", footer_copyright:"© 2024 ScholarHub. All rights reserved."
  },
  hi: {
    nav_home:"होम", nav_scholarships:"स्कॉलरशिप", nav_dashboard:"डैशबोर्ड", nav_assistant:"सहायक", nav_documents:"दस्तावेज़", nav_login:"लॉगिन",
    notif_title:"सूचनाएं", hero_badge:"आपकी छात्रवृत्ति यात्रा यहाँ शुरू होती है", hero_title:"छात्रवृत्ति खोजें और जीतें", hero_desc:"150+ सरकारी और निजी छात्रवृत्तियाँ खोजें, पात्रता तुरंत जांचें।",
    explore_btn:"स्कॉलरशिप खोजें", dash_btn:"मेरा डैशबोर्ड", stat_sch:"छात्रवृत्तियाँ", stat_stu:"छात्रों की सहायता", stat_suc:"सफलता दर",
    journey_title:"अपनी यात्रा शुरू करें", journey_desc:"इन चरणों का पालन करें", next_step:"अगला चरण",
    how_title:"यह कैसे काम करता है", how_desc:"छात्रवृत्तियाँ खोजने के सरल चरण",
    how_1t:"प्रोफ़ाइल बनाएं", how_1d:"साइन अप करें और विवरण भरें।", how_2t:"मिलान प्राप्त करें", how_2d:"हमारा इंजन सिफारिशें देता है।",
    how_3t:"दस्तावेज़ तैयार करें", how_3d:"चेकलिस्ट और टेंपलेट का उपयोग।", how_4t:"आवेदन करें", how_4d:"मार्गदर्शन के साथ आवेदन करें।",
    feat_title:"सफल होने के लिए सबकुछ", feat_desc:"छात्रवृत्ति खोज के लिए पूर्ण टूलकिट।",
    feat1_t:"स्मार्ट खोज", feat1_d:"स्मार्ट फिल्टर के साथ 150+ खोजें।",
    feat2_t:"AI सहायक", feat2_d:"पात्रता के बारे में तुरंत उत्तर।",
    feat3_t:"प्रगति ट्रैक करें", feat3_d:"आवेदनों की निगरानी करें।",
    feat4_t:"दस्तावेज़ केंद्र", feat4_d:"चेकलिस्ट, टेंपलेट और मार्गदर्शन।",
    feat_explore:"खोजें", feat_chat:"चैट करें", feat_dash:"डैशबोर्ड", feat_docs:"दस्तावेज़",
    latest_t:"नवीनतम स्कॉलरशिप", urgent_t:"शीघ्र समाप्त होने वाली",
    f_pages:"पृष्ठ", f_home:"होम", f_sch:"स्कॉलरशिप", f_dash:"डैशबोर्ड", f_asst:"सहायक",
    f_resources:"संसाधन", f_docs:"दस्तावेज़", f_faq:"FAQ", f_contact:"संपर्क",
    sch_title:"स्कॉलरशिप खोजें", sch_subtitle:"150+ अवसर",
    filter_type:"प्रकार", filter_field:"क्षेत्र", filter_deadline:"समय सीमा", filter_difficulty:"कठिनाई",
    reset_filters:"फिल्टर रीसेट", sort_by:"क्रमबद्ध करें", search_placeholder:"खोजें...",
    no_results:"कोई परिणाम नहीं", no_results_desc:"फिल्टर समायोजित करें।",
    tab_overview:"अवलोकन", tab_eligibility:"पात्रता", tab_documents:"दस्तावेज़", tab_guide:"गाइड", tab_faq:"प्रश्न",
    description:"विवरण", eligibility:"पात्रता", tips:"सुझाव", official_page:"आधिकारिक पृष्ठ",
    save:"सहेजें", apply_now:"अभी आवेदन करें",
    dash_title:"आपका डैशबोर्ड", dash_subtitle:"आवेदन ट्रैक करें",
    edit_profile:"प्रोफ़ाइल संपादित करें", viewed:"देखे गए", saved:"सहेजे गए", applied:"आवेदन किए", closing_soon:"शीघ्र समाप्त",
    upcoming_deadlines:"आने वाली समय सीमा", tab_applications:"आवेदन", tab_saved:"सहेजे गए",
    tab_calendar:"कैलेंडर", tab_recommendations:"अनुशंसित",
    asst_title:"ScholarHub सहायक", asst_subtitle:"आपका व्यक्तिगत गाइड",
    asst_welcome:"नमस्ते! मैं आपकी सहायता कर सकता हूं।",
    quick_questions:"त्वरित प्रश्न", q_am_eligible:"क्या मैं पात्र हूं?", q_what_docs:"कौन से दस्तावेज़?",
    q_timeline:"समय सारणी", q_mistakes:"सामान्य गलतियाँ", q_tips:"कामयाबी के सुझाव", q_deadline:"आने वाली समय सीमा",
    suggested_actions:"सुझाए गए कार्य", chat_placeholder:"प्रश्न टाइप करें...", send:"भेजें",
    doc_title:"दस्तावेज़ और संसाधन", doc_subtitle:"आवेदन के लिए सबकुछ",
    all_resources:"सभी संसाधन", checklists:"चेकलिस्ट", templates:"टेंपलेट", guides:"गाइड", samples:"नमूने", tips:"सुझाव",
    login_title:"स्वागत है", login_subtitle:"डैशबोर्ड एक्सेस करें", login_tab:"लॉगिन", signup_tab:"साइन अप",
    email:"ईमेल", password:"पासवर्ड", remember_me:"मुझे याद रखें", login_btn:"लॉगिन", forgot_password:"पासवर्ड भूल गए?",
    full_name:"पूरा नाम", confirm_password:"पासवर्ड की पुष्टि करें", signup_btn:"खाता बनाएं", login_demo:"डेमो: demo@scholarhub.com",
    complete_profile:"प्रोफ़ाइल पूरी करें", category:"श्रेणी", field_study:"अध्ययन का क्षेत्र",
    marks_12th:"12वीं अंक (%)", family_income:"पारिवारिक आय", continue:"जारी रखें",
    qn_title:"तेजी से एक्सेस", qn_desc:"सीधे जाएं",
    qn1_t:"स्कॉलरशिप", qn1_d:"खोजें और आवेदन करें", qn2_t:"डैशबोर्ड", qn2_d:"प्रगति ट्रैक करें",
    qn3_t:"सहायक", qn3_d:"मदद लें", qn4_t:"दस्तावेज़", qn4_d:"टेंपलेट",
    rt_text:"लाइव: आज 42 छात्रों ने आवेदन किए · 3 नई छात्रवृत्तियाँ",
    home_hero_title:"आपकी छात्रवृत्ति यात्रा यहाँ शुरू होती है", home_hero_subtitle:"छात्रवृत्तियाँ खोजें, AI-संचालित मार्गदर्शन प्राप्त करें, और एक ही प्लेटफॉर्म पर अपने आवेदनों को ट्रैक करें।",
    home_explore_btn:"छात्रवृत्तियाँ खोजें", home_signup_btn:"शुरुआत करें", home_stat_scholarships:"छात्रवृत्तियाँ", home_stat_students:"छात्र आवेदन करते हैं", home_stat_distributed:"वितरित फंड",
    home_journey_title:"आपकी छात्रवृत्ति यात्रा", home_journey_subtitle:"छात्रवृत्तियाँ खोजने और आवेदन करने के 4 सरल चरणों का पालन करें",
    home_step1_title:"खोजें", home_step1_desc:"आपकी प्रोफ़ाइल से मेल खाने वाली 500+ छात्रवृत्तियाँ खोजें",
    home_step2_title:"फ़िल्टर करें", home_step2_desc:"उन्नत फ़िल्टर और सिफारिशों के साथ सीमित करें",
    home_step3_title:"तैयारी करें", home_step3_desc:"चरण-दर-चरण मार्गदर्शन और दस्तावेज़ टेंपलेट प्राप्त करें",
    home_step4_title:"आवेदन करें", home_step4_desc:"डैशबोर्ड से आवेदन जमा करें और प्रगति ट्रैक करें",
    home_features_title:"ScholarHub क्यों चुनें?", home_features_subtitle:"एक बुद्धिमान प्लेटफॉर्म पर सफल होने के लिए सबकुछ",
    home_feature1_title:"AI सहायक", home_feature1_desc:"हमारे बुद्धिमान चैटबॉट के साथ अपने छात्रवृत्ति प्रश्नों का तुरंत उत्तर प्राप्त करें",
    home_feature2_title:"स्मार्ट सिफारिशें", home_feature2_desc:"अपनी प्रोफ़ाइल से मेल खाने वाली छात्रवृत्तियाँ खोजें",
    home_feature3_title:"दस्तावेज़ टेंपलेट", home_feature3_desc:"SOP, निबंध और सभी आवश्यक दस्तावेजों के लिए तैयार टेंपलेट",
    home_feature4_title:"आवेदन ट्रैकिंग", home_feature4_desc:"समयरेखा, स्थिति और समय सीमा चेतावनी के साथ अपने सभी आवेदनों की निगरानी करें",
    home_feature5_title:"बहुभाषी समर्थन", home_feature5_desc:"अंग्रेजी, हिंदी और मराठी में एक्सेस करें",
    home_feature6_title:"मोबाइल-फर्स्ट डिजाइन", home_feature6_desc:"स्मार्टफोन, टैबलेट और डेस्कटॉप पर निरबाध अनुभव",
    home_latest_title:"नवीनतम छात्रवृत्तियाँ", home_see_all:"सभी देखें →", home_cta_title:"अपनी आदर्श छात्रवृत्ति खोजने के लिए तैयार हैं?", home_cta_subtitle:"एक ही प्लेटफॉर्म पर हजारों छात्रों के साथ जुड़ें",
    home_cta_explore:"अभी खोजें", home_cta_signup:"खाता बनाएं", home_quicknav_title:"त्वरित लिंक", home_quicknav_scholarships:"अवसर खोजें", home_quicknav_dashboard:"आवेदन ट्रैक करें",
    home_quicknav_assistant:"मार्गदर्शन प्राप्त करें", home_quicknav_documents:"टेंपलेट और गाइड",
    footer_tagline:"सभी छात्रों के लिए छात्रवृत्तियाँ सुलभ बनाना", footer_links:"त्वरित लिंक", footer_contact:"संपर्क करें", footer_copyright:"© 2024 ScholarHub। सर्वाधिकार सुरक्षित।"
  },
  mr: {
    nav_home:"होम", nav_scholarships:"वृत्तींचे", nav_dashboard:"डॅशबोर्ड", nav_assistant:"सहायक", nav_documents:"दस्तऐवज", nav_login:"लॉगइन",
    notif_title:"सूचना", hero_badge:"आपली वृत्तीचे प्रवास येथे सुरु होते", hero_title:"वृत्तींचे शोधा आणि जिंका", hero_desc:"150+ सरकारी आणि खाजगी वृत्तींचे शोधा, पात्रता तुरंत तपासा।",
    explore_btn:"वृत्तींचे शोधा", dash_btn:"माय डॅशबोर्ड", stat_sch:"वृत्तींचे", stat_stu:"विद्यार्थी मदत", stat_suc:"यश दर",
    journey_title:"आपून प्रवास सुरु करा", journey_desc:"सफलतेसाठी हे चरण अनुसरा", next_step:"पुढील पाऊल",
    how_title:"हे कसे काम करते", how_desc:"वृत्तींचे शोधण्याचे सोपे पाऊल",
    how_1t:"प्रोफाईल तयार करा", how_1d:"साइन अप करा आणि तपशील भरा।", how_2t:"मिळान मिळवा", how_2d:"आमचे इंजिन शिफारसी देते।",
    how_3t:"दस्तऐवज तयार करा", how_3d:"चेकलिस्ट आणि टेंपलेट वापरा।", how_4t:"अर्ज करा", how_4d:"मार्गदर्शनासह अर्ज करा।",
    feat_title:"यशस्वी होण्यासाठी सर्व काही", feat_desc:"वृत्तीचे शोधण्यासाठी पूर्ण टूलकिट।",
    feat1_t:"स्मार्ट शोध", feat1_d:"स्मार्ट फिल्टरसह 150+ शोधा।",
    feat2_t:"AI सहायक", feat2_d:"पात्रतेबद्दल तुरंत उत्तर।",
    feat3_t:"प्रगती ट्रॅक करा", feat3_d:"अर्ज मॉनिटर करा।",
    feat4_t:"दस्तऐवज केंद्र", feat4_d:"चेकलिस्ट, टेंपलेट आणि मार्गदर्शन।",
    feat_explore:"शोधा", feat_chat:"चॅट करा", feat_dash:"डॅशबोर्ड", feat_docs:"दस्तऐवज",
    latest_t:"अलीकडील वृत्तींचे", urgent_t:"लवकर संपणारे",
    rt_text:"लाइव: आज 42 विद्यार्थींनी अर्ज केले · 3 नवीन वृत्तींचे",
    home_hero_title:"आपली वृत्तीचे प्रवास येथे सुरु होते", home_hero_subtitle:"वृत्तींचे शोधा, AI-समर्थित मार्गदर्शन मिळवा, आणि एक ही प्लॅटफॉर्मवर आपल्या अर्जांचे मागोवा घ्या।",
    home_explore_btn:"वृत्तींचे शोधा", home_signup_btn:"सुरु करा", home_stat_scholarships:"वृत्तींचे", home_stat_students:"विद्यार्थी अर्ज करतात", home_stat_distributed:"वितरीत फंड",
    home_journey_title:"आपली वृत्तीचे प्रवास", home_journey_subtitle:"वृत्तींचे शोधण्यासाठी आणि अर्ज करण्यासाठी 4 सोप्या पायऱ्यांचे अनुसरण करा",
    home_step1_title:"शोधा", home_step1_desc:"आपल्या प्रोफाईलशी जुळणारी 500+ वृत्तींचे शोधा",
    home_step2_title:"फिल्टर करा", home_step2_desc:"उन्नत फिल्टर आणि शिफारसीसह कमी करा",
    home_step3_title:"तयारी करा", home_step3_desc:"चरण-दर-चरण मार्गदर्शन आणि दस्तऐवज टेंपलेट मिळवा",
    home_step4_title:"अर्ज करा", home_step4_desc:"डॅशबोर्डवरून अर्ज सोडा आणि प्रगती ट्रॅक करा",
    home_features_title:"ScholarHub का निवडा?", home_features_subtitle:"एक बुद्धिमान प्लॅटफॉर्मवर यशस्वी होण्यासाठी सबकुछ",
    home_feature1_title:"AI सहायक", home_feature1_desc:"आमच्या बुद्धिमान चॅटबॉटसह आपल्या वृत्तीचे प्रश्नांचे तुरंत उत्तर मिळवा",
    home_feature2_title:"स्मार्ट शिफारसी", home_feature2_desc:"आपल्या प्रोफाईलशी जुळणारी वृत्तींचे शोधा",
    home_feature3_title:"दस्तऐवज टेंपलेट", home_feature3_desc:"SOP, निबंध आणि सर्व आवश्यक दस्तऐवजांसाठी तयार टेंपलेट",
    home_feature4_title:"अर्ज मागोवा", home_feature4_desc:"टाइमलाइन, स्थिती आणि समय मर्यादा सावधानीसह सर्व अर्जांचा मागोवा घ्या",
    home_feature5_title:"बहुभाषिक समर्थन", home_feature5_desc:"इंग्रजी, हिंदी आणि मराठीमध्ये प्रवेश करा",
    home_feature6_title:"मोबाइल-फर्स्ट डिজाइन", home_feature6_desc:"स्मार्टफोन, टॅबलेट आणि डेस्कटॉपवर सहज अनुभव",
    home_latest_title:"अलीकडील वृत्तींचे", home_see_all:"सर्व पहा →", home_cta_title:"आपली परिपूर्ण वृत्तीचे शोधण्यासाठी तयार आहात?", home_cta_subtitle:"एकाच प्लॅटफॉर्मवर हजारो विद्यार्थ्यांसह सामील व्हा",
    home_cta_explore:"आता शोधा", home_cta_signup:"खाते तयार करा", home_quicknav_title:"त्वरित लिंक", home_quicknav_scholarships:"संधी शोधा", home_quicknav_dashboard:"अर्ज मागोवा घ्या",
    home_quicknav_assistant:"मार्गदर्शन मिळवा", home_quicknav_documents:"टेंपलेट आणि मार्गदर्शक",
    footer_tagline:"सर्व विद्यार्थ्यांसाठी वृत्तींचे सुलभ करणे", footer_links:"त्वरित लिंक", footer_contact:"संपर्क करा", footer_copyright:"© 2024 ScholarHub। सर्वाधिकार राखीव।"
  }
};

let currentLang = localStorage.getItem('sh_lang') || 'en';

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  currentLang = localStorage.getItem('sh_lang') || 'en';
  initializeUI();
  loadUserData();
  updateAllTranslations();
  setupEventListeners();
  renderInitialContent();
});

// ===== TRANSLATION SYSTEM =====
function setLanguage(lang) {
  if(!translations[lang]) lang = 'en';
  currentLang = lang;
  localStorage.setItem('sh_lang', lang);
  updateAllTranslations();
  const langBtn = document.getElementById('langToggle');
  if(langBtn) langBtn.textContent = lang === 'en' ? 'EN' : (lang === 'hi' ? 'हि' : 'मर');
  showToast(`Language changed to ${lang === 'en' ? 'English' : (lang === 'hi' ? 'हिंदी' : 'मराठी')}`, 'success');
}

function updateAllTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if(translations[currentLang] && translations[currentLang][key]) {
      if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[currentLang][key];
      } else {
        el.textContent = translations[currentLang][key];
      }
    }
  });
}

function getTrans(key) {
  return (translations[currentLang] && translations[currentLang][key]) || (translations.en && translations.en[key]) || key;
}

// ===== UI INITIALIZATION =====
function initializeUI() {
  setupLanguageSelector();
  setupNavigation();
  setupNotifications();
  setupModalSystem();
}

function setupLanguageSelector() {
  const langBtn = document.getElementById('langToggle');
  const langDropdown = document.getElementById('langDropdown');
  const langOptions = document.querySelectorAll('.lang-option');

  if(langBtn) {
    langBtn.textContent = currentLang === 'en' ? 'EN' : (currentLang === 'hi' ? 'हि' : 'मर');
    langBtn.addEventListener('click', () => {
      langDropdown?.classList.toggle('active');
    });
  }

  langOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      setLanguage(opt.dataset.lang);
      langDropdown?.classList.remove('active');
    });
  });
}

function setupNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const notifBtn = document.getElementById('notifBtn');
  const notifPanel = document.getElementById('notifPanel');
  const notifClose = document.getElementById('notifClose');

  if(hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks?.classList.toggle('active');
    });
  }

  if(notifBtn) {
    notifBtn.addEventListener('click', () => {
      notifPanel?.classList.toggle('active');
    });
  }

  if(notifClose) {
    notifClose.addEventListener('click', () => {
      notifPanel?.classList.remove('active');
    });
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks?.classList.remove('active'));
  });
}

// ===== LOCAL STORAGE & USER DATA =====
function getUser() {
  return JSON.parse(localStorage.getItem('sh_user') || 'null');
}

function setUser(user) {
  localStorage.setItem('sh_user', JSON.stringify(user));
  updateUserDisplay();
}

function getSaved() {
  return JSON.parse(localStorage.getItem('sh_saved') || '[]');
}

function setSaved(array) {
  localStorage.setItem('sh_saved', JSON.stringify(array));
}

function getApplications() {
  return JSON.parse(localStorage.getItem('sh_applications') || '{}');
}

function setApplications(object) {
  localStorage.setItem('sh_applications', JSON.stringify(object));
}

function loadUserData() {
  const user = getUser();
  updateUserDisplay();
  if(user) {
    loadNotifications();
  }
}

function updateUserDisplay() {
  const user = getUser();
  const userSpan = document.getElementById('userName');
  const userAvatar = document.getElementById('userAvatar');
  
  if(user && user.name) {
    if(userSpan) userSpan.textContent = user.name.split(' ')[0];
    if(userAvatar) userAvatar.innerHTML = `<i class="fas fa-check"></i>`;
    document.querySelector('a[href="login.html"]')?.classList.add('logged-in');
  } else {
    if(userSpan) userSpan.setAttribute('data-i18n', 'nav_login');
    if(userAvatar) userAvatar.innerHTML = '<i class="fas fa-user"></i>';
  }
  updateAllTranslations();
}

// ===== NOTIFICATIONS =====
function loadNotifications() {
  const notifs = [
    { type: 'info', title: 'Deadline Reminder', message: 'AICTE Pragati closes in 3 days' },
    { type: 'warning', title: 'Documents Needed', message: 'Submit caste certificate for SC/ST scholarship' },
    { type: 'success', title: 'Application Started', message: 'You started National Merit application' }
  ];
  displayNotifications(notifs);
}

function displayNotifications(notifs) {
  const notifList = document.getElementById('notifList');
  const badge = document.getElementById('notifBadge');
  
  if(!notifList) return;
  notifList.innerHTML = '';
  
  notifs.forEach(n => {
    const item = document.createElement('div');
    item.className = `notif-item ${n.type}`;
    item.innerHTML = `
      <div class="notif-item-title">${n.title}</div>
      <div class="notif-item-text">${n.message}</div>
    `;
    notifList.appendChild(item);
  });
  
  if(badge) badge.textContent = notifs.length;
}

// ===== TOASTS =====
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if(!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const iconMap = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
  toast.innerHTML = `<i class="fas fa-${iconMap[type]}"></i> ${msg}`;
  container.appendChild(toast);
  
  setTimeout(() => toast.remove(), 4000);
}

// ===== MODAL SYSTEM =====
function setupModalSystem() {
  document.addEventListener('click', e => {
    if(e.target.classList.contains('modal-close')) {
      e.target.closest('.modal')?.classList.remove('active');
    }
  });
}

function openModal(modalId) {
  document.getElementById(modalId)?.classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.remove('active');
}

// ===== SCHOLARSHIP SYSTEM =====
function renderScholarships(scholarshipsArray = scholarships) {
  const container = document.getElementById('scholarshipsView');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  
  if(!container) return;
  
  if(scholarshipsArray.length === 0) {
    container.innerHTML = '';
    emptyState?.style.display === 'none' ? emptyState.style.display = 'block' : null;
    resultsCount?.textContent || (resultsCount.textContent = 'No scholarships found');
    return;
  }
  
  emptyState?.style.display === 'block' ? emptyState.style.display = 'none' : null;
  resultsCount && (resultsCount.textContent = `Showing ${scholarshipsArray.length} scholarship${scholarshipsArray.length > 1 ? 's' : ''}`);
  
  container.innerHTML = scholarshipsArray.map(s => createScholarshipCard(s)).join('');
  updateSaveButtons();
  
  container.querySelectorAll('.scholarship-card').forEach(card => {
    card.addEventListener('click', () => showScholarshipModal(parseInt(card.dataset.id)));
    card.querySelector('.save-btn').addEventListener('click', e => {
      e.stopPropagation();
      toggleSave(parseInt(e.target.closest('.save-btn').dataset.id));
    });
  });
}

function createScholarshipCard(s) {
  const saved = getSaved().includes(s.id);
  const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / 86400000);
  const urgency = daysLeft <= 7 ? 'urgent' : daysLeft <= 30 ? 'warning' : '';
  
  return `
    <div class="scholarship-card ${urgency}" data-id="${s.id}">
      <div class="sc-header">
        <div class="sc-title">
          <h3>${s.name}</h3>
          <button class="save-btn ${saved ? 'saved' : ''}" data-id="${s.id}" title="Save">
            <i class="fas ${saved ? 'fa-star' : 'far fa-star'}"></i>
          </button>
        </div>
        <div class="sc-badges">
          <span class="badge-type ${s.type}">${s.type === 'gov' ? 'Government' : 'Private'}</span>
          <span class="badge-difficulty">${s.difficulty}</span>
        </div>
      </div>
      <div class="sc-body">
        <div class="sc-amount">${s.amount}</div>
        <div class="sc-deadline"><i class="fas fa-calendar"></i> <strong>${daysLeft} days left</strong></div>
        <p class="sc-desc">${s.description}</p>
        <div class="sc-meta">
          <div class="meta-item"><i class="fas fa-hourglass-half"></i> ${s.applyTime}</div>
          <div class="meta-item"><i class="fas fa-graduation-cap"></i> ${s.field}</div>
        </div>
      </div>
      <div class="sc-footer">
        <button class="learn-btn"><i class="fas fa-eye"></i> Learn More</button>
        <button class="apply-btn"><i class="fas fa-paper-plane"></i> Apply</button>
      </div>
    </div>
  `;
}

function updateSaveButtons() {
  const saved = getSaved();
  document.querySelectorAll('.save-btn').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    if(saved.includes(id)) {
      btn.classList.add('saved');
      btn.innerHTML = '<i class="fas fa-star"></i>';
    } else {
      btn.classList.remove('saved');
      btn.innerHTML = '<i class="far fa-star"></i>';
    }
  });
}

function toggleSave(id) {
  let saved = getSaved();
  if(saved.includes(id)) {
    saved = saved.filter(x => x !== id);
    showToast('Removed from saved', 'warning');
  } else {
    saved.push(id);
    showToast('Scholarship saved! ⭐', 'success');
  }
  setSaved(saved);
  updateSaveButtons();
}

// ===== SCHOLARSHIP MODAL =====
function showScholarshipModal(scholarshipId) {
  const s = scholarships.find(x => x.id === scholarshipId);
  if(!s) return;
  
  const modal = document.getElementById('scholarshipModal');
  if(!modal) return;
  
  document.getElementById('modalTitle').textContent = s.name;
  document.getElementById('modalAmount').textContent = s.amount;
  document.getElementById('modalTime').textContent = s.applyTime;
  document.getElementById('modalDescription').textContent = s.description;
  document.getElementById('modalEligibility').textContent = s.eligibility;
  document.getElementById('modalTips').textContent = s.tips;
  document.getElementById('modalLink').href = s.link;
  
  document.getElementById('modalbadgeType').textContent = s.type === 'gov' ? 'Government' : 'Private';
  document.getElementById('modalBadgeDifficulty').textContent = s.difficulty.toUpperCase();
  
  const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / 86400000);
  document.getElementById('modalDeadline').textContent = `${new Date(s.deadline).toLocaleDateString()} (${daysLeft} days left)`;
  
  // Documents
  const docsList = document.getElementById('documentsList');
  docsList.innerHTML = s.documents.map(d => `
    <div class="doc-item"><i class="fas fa-file"></i>
      <div class="doc-item-content"><div class="doc-item-name">${d}</div></div>
    </div>
  `).join('');
  
  // FAQ
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = s.faq.map((f, i) => `
    <div class="faq-item" onclick="this.classList.toggle('active')">
      <div class="faq-question"><strong>${f.q}</strong> <i class="fas fa-chevron-down"></i></div>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join('');
  
  // Eligibility Checklist
  const elList = document.getElementById('eligibilityChecklist');
  const checks = [
    { text: `Marks: ${s.minMarks}%+` },
    { text: `Income: Below ₹${s.maxIncome}` },
    { text: `Account for 3+ weeks minimum` },
    { text: `Valid contact information` }
  ];
  elList.innerHTML = checks.map((c, i) => `
    <div class="checklist-item">
      <input type="checkbox" id="check${i}">
      <label for="check${i}">${c.text}</label>
    </div>
  `).join('');
  
  // Save button
  const isSaved = getSaved().includes(s.id);
  const saveBtn = document.getElementById('modalSaveBtn');
  if(saveBtn) {
    saveBtn.innerHTML = isSaved ? '<i class="fas fa-star"></i> Saved' : '<i class="far fa-star"></i> Save';
    saveBtn.classList.toggle('saved', isSaved);
    saveBtn.onclick = () => { toggleSave(s.id); showScholarshipModal(s.id); };
  }
  
  // Apply button
  const applyBtn = document.getElementById('modalApplyBtn');
  if(applyBtn) {
    applyBtn.onclick = () => {
      const user = getUser();
      if(!user) {
        showToast('Please login first', 'warning');
        setTimeout(() => window.location.href = 'login.html', 1000);
        return;
      }
      const apps = getApplications();
      if(!apps[s.id]) {
        apps[s.id] = { status: 'not-started', startedAt: new Date().toISOString() };
        setApplications(apps);
        showToast(`Started application for ${s.name}`, 'success');
      }
    };
  }
  
  openModal('scholarshipModal');
}

// ===== SEARCH & FILTER =====
function setupFilteringSystem() {
  const searchInput = document.getElementById('searchInput');
  const typeFilter = document.getElementById('typeFilter');
  const fieldFilter = document.getElementById('fieldFilter');
  const deadlineFilter = document.getElementById('deadlineFilter');
  const difficultyFilter = document.getElementById('difficultyFilter');
  const sortBy = document.getElementById('sortBy');
  const resetBtn = document.getElementById('resetFilters');
  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');
  
  function applyFilters() {
    let filtered = [...scholarships];
    
    if(searchInput?.value) {
      const q = searchInput.value.toLowerCase();
      filtered = filtered.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
    }
    
    if(typeFilter?.value) {
      filtered = filtered.filter(s => s.type === typeFilter.value);
    }
    
    if(fieldFilter?.value) {
      filtered = filtered.filter(s => s.field === fieldFilter.value || s.field === 'general');
    }
    
    if(deadlineFilter?.value) {
      const days = parseInt(deadlineFilter.value);
      filtered = filtered.filter(s => {
        const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / 86400000);
        return daysLeft <= days;
      });
    }
    
    if(difficultyFilter?.value) {
      filtered = filtered.filter(s => s.difficulty === difficultyFilter.value);
    }
    
    if(sortBy?.value) {
      switch(sortBy.value) {
        case 'deadline':
          filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
          break;
        case 'amount':
          filtered.sort((a, b) => parseInt(b.amount) - parseInt(a.amount));
          break;
        case 'easiest':
          const diffOrder = { easy: 1, medium: 2, hard: 3 };
          filtered.sort((a, b) => diffOrder[a.difficulty] - diffOrder[b.difficulty]);
          break;
      }
    }
    
    renderScholarships(filtered);
  }
  
  searchInput?.addEventListener('input', () => {
    if(searchInput.value || typeFilter.value || fieldFilter.value) {
      document.getElementById('clearSearch')?.style.display === 'none' ? document.getElementById('clearSearch').style.display = 'block' : null;
    } else {
      document.getElementById('clearSearch')?.style.display === 'block' ? document.getElementById('clearSearch').style.display = 'none' : null;
    }
    applyFilters();
  });
  
  document.getElementById('clearSearch')?.addEventListener('click', () => {
    if(searchInput) searchInput.value = '';
    applyFilters();
  });
  
  typeFilter?.addEventListener('change', applyFilters);
  fieldFilter?.addEventListener('change', applyFilters);
  deadlineFilter?.addEventListener('change', applyFilters);
  difficultyFilter?.addEventListener('change', applyFilters);
  sortBy?.addEventListener('change', applyFilters);
  
  resetBtn?.addEventListener('click', () => {
    if(searchInput) searchInput.value = '';
    if(typeFilter) typeFilter.value = '';
    if(fieldFilter) fieldFilter.value = '';
    if(deadlineFilter) deadlineFilter.value = '';
    if(difficultyFilter) difficultyFilter.value = '';
    if(sortBy) sortBy.value = 'newest';
    applyFilters();
  });
  
  gridViewBtn?.addEventListener('click', () => {
    const view = document.getElementById('scholarshipsView');
    view?.classList.remove('list-view');
    gridViewBtn.classList.add('active');
    listViewBtn?.classList.remove('active');
  });
  
  listViewBtn?.addEventListener('click', () => {
    const view = document.getElementById('scholarshipsView');
    view?.classList.add('list-view');
    listViewBtn.classList.add('active');
    gridViewBtn?.classList.remove('active');
  });
}

// ===== DASHBOARD =====
function renderDashboard() {
  const user = getUser();
  const saved = getSaved();
  const apps = getApplications();
  
  if(document.getElementById('profileName')) {
    document.getElementById('profileName').textContent = user?.name || 'Guest User';
  }
  if(document.getElementById('profileEmail')) {
    document.getElementById('profileEmail').textContent = user?.email || 'Not logged in';
  }
  
  const completion = getProfileCompletion();
  if(document.getElementById('completionFill')) {
    document.getElementById('completionFill').style.width = completion.percent + '%';
  }
  if(document.getElementById('completionText')) {
    document.getElementById('completionText').textContent = `Profile ${completion.percent}% complete${completion.missing.length > 0 ? ' - Missing: ' + completion.missing.slice(0, 2).join(', ') : ''}`;
  }
  
  document.getElementById('viewedCount').textContent = scholarships.length;
  document.getElementById('savedCount').textContent = saved.length;
  document.getElementById('appliedCount').textContent = Object.keys(apps).length;
  document.getElementById('closingSoonCount').textContent = scholarships.filter(s => {
    const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / 86400000);
    return daysLeft <= 7;
  }).length;
  
  const dashTabs = document.querySelectorAll('.dash-tab');
  dashTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dashTabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1))?.classList.add('active');
    });
  });
}

function getProfileCompletion() {
  const user = getUser();
  if(!user) return { percent: 0, missing: ['Create account'] };
  
  let total = 5, done = 0, missing = [];
  if(user.name) done++; else missing.push('Name');
  if(user.email) done++; else missing.push('Email');
  if(user.field) done++; else missing.push('Field');
  if(user.income) done++; else missing.push('Income');
  if(user.marks) done++; else missing.push('Marks');
  
  return { percent: Math.round((done / total) * 100), missing };
}

// ===== LOGIN & SIGNUP =====
function setupAuthSystem() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const loginTab = document.getElementById('loginTabBtn');
  const signupTab = document.getElementById('signupTabBtn');
  
  loginTab?.addEventListener('click', () => {
    document.querySelectorAll('.login-form').forEach(f => f.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    loginForm?.classList.add('active');
    loginTab.classList.add('active');
  });
  
  signupTab?.addEventListener('click', () => {
    document.querySelectorAll('.login-form').forEach(f => f.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    signupForm?.classList.add('active');
    signupTab.classList.add('active');
  });
  
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = { name: email.split('@')[0], email, password, loginTime: new Date().toISOString() };
    setUser(user);
    showToast('Logged in successfully!', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  });
  
  signupForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    
    if(password !== confirm) {
      showToast('Passwords do not match', 'error');
      return;
    }
    
    const user = { name, email, password, signup: new Date().toISOString() };
    setUser(user);
    showToast('Account created! Please complete your profile.', 'success');
    
    document.getElementById('profileSetupModal')?.classList.add('active');
    
    const profileForm = document.getElementById('profileSetupForm');
    profileForm?.addEventListener('submit', pe => {
      pe.preventDefault();
      user.category = document.getElementById('categorySelect').value;
      user.field = document.getElementById('fieldSelect').value;
      user.marks = document.getElementById('marksInput').value;
      user.income = document.getElementById('incomeSelect').value;
      setUser(user);
      showToast('Profile completed!', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 1000);
    });
  });
}

// ===== ASSISTANT =====
function setupAssistant() {
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatMessages = document.getElementById('chatMessages');
  const quickActions = document.querySelectorAll('.quick-action');
  
  function addMessage(text, isUser = false) {
    if(!chatMessages) return;
    const msg = document.createElement('div');
    msg.className = `message ${isUser ? 'user-msg' : 'assistant-msg'}`;
    msg.innerHTML = `
      <div class="msg-avatar"><i class="fas fa-${isUser ? 'user' : 'robot'}"></i></div>
      <div class="msg-content"><p>${text}</p></div>
    `;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msg;
  }
  
  sendBtn?.addEventListener('click', () => {
    if(!chatInput.value.trim()) return;
    const userMsg = chatInput.value;
    addMessage(userMsg, true);
    chatInput.value = '';
    
    const response = generateAssistantResponse(userMsg);
    setTimeout(() => addMessage(response), 500);
  });
  
  chatInput?.addEventListener('keypress', e => {
    if(e.key === 'Enter') sendBtn?.click();
  });
  
  quickActions.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const response = getQuickResponse(action);
      addMessage(response);
    });
  });
  
  function generateAssistantResponse(query) {
    const q = query.toLowerCase();
    if(q.includes('eligible')) return 'To check your eligibility, please provide your marks, income, and category. Based on that, I can tell you which scholarships suit you best!';
    if(q.includes('document') || q.includes('require')) return 'Most scholarships require: Marksheet, Income Certificate, Aadhaar Card, and Bank Details. Specific scholarships may need additional documents like caste certificate or SSC transcript.';
    if(q.includes('deadline') || q.includes('when')) return 'The closest deadlines are: AICTE Pragati (3 days), Tata Engineering (5 days), KVPY (12 days). Check your dashboard for all deadlines.';
    if(q.includes('apply') || q.includes('application')) return 'To apply: 1) Complete your profile 2) Select scholarship 3) Gather documents 4) Fill form 5) Submit. Most applications take 30-60 minutes.';
    return 'I can help you with scholarship eligibility, required documents, application process, deadlines, tips, and success strategies. What would you like to know?';
  }
  
  function getQuickResponse(action) {
    const responses = {
      eligibility: 'To find eligible scholarships, check your marks (80%+), category (General/SC/ST/OBC), and income level. Most scholarships require marks above 60-85%.',
      documents: '📋 Common Documents Needed:\n• 12th Marksheet\n• Income Certificate\n• Aadhaar Card\n• Bank Passbook/Account Details\n• Caste Certificate (if applicable)\n• College Admission Letter (for post-matric)',
      timeline: '⏱️ Typical Application Timeline:\n1. Find scholarship (5 mins)\n2. Check eligibility (5 mins)\n3. Gather documents (2-3 days)\n4. Fill application (30-60 mins)\n5. Submit (5 mins)\n6. Follow-up (2-4 weeks)',
      mistakes: '⚠️ Common Mistakes to Avoid:\n• Wrong name spelling (must match Aadhaar)\n• Incomplete documents\n• Fake income certificates\n• Missing deadline\n• Poor SOP quality\n• Wrong income category',
      tips: '💡 Success Tips:\n• Start early\n• Keep all documents scanned\n• Use clear, honest information\n• Brief but powerful SOP\n• Apply to multiple scholarships\n• Follow up on status',
      deadline: '📅 Upcoming Deadlines (Next 30 Days):\n• AICTE Pragati: 3 days\n• Tata Engineering: 5 days\n• National Merit: 8 days\n• Reliance Foundation: 10 days'
    };
    return responses[action] || 'Let me help you with that!';
  }
}

// ===== INITIAL RENDER =====
function renderInitialContent() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  
  if(path.includes('index') || path === '') {
    renderLatestScholarships();
  } else if(path.includes('scholarship')) {
    setupFilteringSystem();
    renderScholarships();
  } else if(path.includes('dashboard')) {
    renderDashboard();
  } else if(path.includes('assistant')) {
    setupAssistant();
  } else if(path.includes('login')) {
    setupAuthSystem();
  }
}

function renderLatestScholarships() {
  const container = document.getElementById('latestScholarships');
  if(!container) return;
  
  const latest = scholarships.slice(0, 3);
  container.innerHTML = latest.map(sch => `
    <div class="scholarship-card">
      <div class="sch-header">
        <div>
          <h3>${sch.name}</h3>
          <p class="sch-type">${sch.type.toUpperCase()}</p>
        </div>
        <button class="btn-save" onclick="toggleSave(${sch.id})">
          <i class="fas fa-bookmark${isSaved(sch.id) ? '' : ' far'}"></i>
        </button>
      </div>
      <div class="sch-meta">
        <span class="badge">${sch.field}</span>
        <span class="amount">₹${sch.amount}</span>
      </div>
      <p class="sch-desc">${sch.description}</p>
      <div class="sch-deadline">
        <i class="fas fa-calendar"></i>
        <span>Deadline: ${new Date(sch.deadline).toLocaleDateString('en-IN')}</span>
      </div>
      <button class="btn btn-primary btn-sm" onclick="showScholarshipModal(${sch.id})">
        View Details
      </button>
    </div>
  `).join('');
}

function isSaved(id) {
  return getSaved().includes(id);
}

function getSaved() {
  return JSON.parse(localStorage.getItem('sh_saved')) || [];
}

function setupEventListeners() {
  // Tab content switching
  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;
      document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('[id^="tab"]').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab' + tabName.charAt(0).toUpperCase() + tabName.slice(1))?.classList.add('active');
    });
  });
}
