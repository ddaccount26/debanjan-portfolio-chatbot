// Personal data from resume
const personalData = {
  personal_info: {
    name: "Debanjan Dey",
    email: "ddaccount26@gmail.com",
    phone: "+91 8893541023",
    linkedin: "http://www.linkedin.com/in/debanjan-dey-2132291b",
    location: "Agartala, TR"
  },
  summary: "Senior Data Analyst with 5+ years' expertise in data analysis, risk management, and automation across healthcare and finance. Experienced in ETL processes using tools like SQL and Python, and visualization with Qlik and Tableau. Former Financial Crime Risk Analyst at HSBC, building data-driven solutions to mitigate financial crime. Currently at Phreesia Healthcare, optimizing patient check-ins through analytics and automation. Skilled in machine learning for compliance, pattern detection, and fraud prevention. AI enthusiast with hands-on experience using LLM APIs, prompt engineering, AI tools, agents, and Retrieval-Augmented Generation (RAG) systems.",
  work_experience: [
    {
      title: "Senior Data Analyst",
      company: "Phreesia",
      duration: "Jun 2024 – Present",
      achievements: [
        "Built a UI-driven automation tool that generates customized Business Review decks for 4000+ clients, auto-fetching data from Qlik and Excel to populate PowerPoint slides — saving 3 FTEs through full-cycle reporting automation.",
        "Developed a Streamlit-based chatbot using Groq API, enabling internal stakeholders to query and interact with Confluence documentation in real time, reducing follow-up queries and saving an estimated 20+ hours per month in manual support.",
        "Built a Python-based tool for the Life Sciences team that integrates with Snowflake to run queries, extract survey campaign data, and auto-generate custom PowerPoint decks using predefined templates, saving approximately 1.4 FTEs annually."
      ]
    },
    {
      title: "Senior Data Analyst",
      company: "HSBC",
      duration: "Nov 2022 – Jun 2024",
      achievements: [
        "Developed an in-house UI tool for SWIFT MT/ ISO 20022 test file generation, automated alert reconciliation for model monitoring of the transaction screening tool. It replaced a third-party tool, yielding an annual cost saving of ~$1 million.",
        "Implemented a post detection layer for payments screening tool, resulting in up to a 7% reduction in false positive alert volume. It uses text matching on fuzzy logic Levenshtein distance, risk score assignment through K-means clustering for identifying low-risk patterns to create whitelists for payment filter.",
        "Developed a machine learning model as an add-on to the post-detection layer for name screening engine that reduced the false positive alert volume by 20-35% before feeding into the alert discounting engine.",
        "Conducted comprehensive model monitoring of screening tool for HSBC Germany, thus identifying model errors and suggesting corrective actions in line with OFAC, EU and UN sanction policies."
      ]
    },
    {
      title: "Data Analyst",
      company: "HSBC",
      duration: "Aug 2020 – Oct 2022",
      achievements: [
        "Built a Python tool to validate regulatory list updates across regions, automating reconciliation and reducing manual effort by 80%, saving 2 FTEs in model monitoring.",
        "Catered to ad-hoc queries for alert data extraction from Customer and Payments Data Lake using Hive SQL, development and maintenance of alert dashboards in Tableau and Qlik Sense.",
        "Automated periodic validation of the name screening engine using exact and fuzzy matches of sanctioned entities, AML, and PEPs from World-Check, plus alert reconciliation, reducing risk and ensuring regulatory-compliant model effectiveness.",
        "Led the end-to-end testing and optimization of a Real-Time Screening tool for customer onboarding, reducing onboarding time by 75% through refined match rule logic."
      ]
    }
  ],
  education: [
    {
      degree: "M.Tech in Power Systems",
      institution: "IIT Delhi, New Delhi",
      year: "2020",
      grade: "8.67/10"
    },
    {
      degree: "B.Tech in EEE",
      institution: "NIT Calicut, Kerala",
      year: "2017",
      grade: "8.41/10"
    }
  ],
  technical_skills: {
    "AI/ML": ["Recommendation Systems", "Statistical Modelling", "Keras", "NLP", "LLM APIs (OpenAI, Groq, Huggingface)", "AI Agents", "RAG"],
    "Data Tools": ["Python", "SQL", "Apache Hive", "Big Data", "Snowflake", "Streamlit", "BigQuery", "ETL Pipelines", "MongoDB", "Tableau", "Qlik Sense"],
    "Dev & Collaboration Tools": ["HTML", "CSS", "Javascript", "Git", "JIRA", "Confluence"],
    "Testing & QA": ["QA Testing", "Hypothesis Testing", "A/B Testing"],
    "Financial Crime Risk": ["Alert Investigation", "Case Management", "Sanctions (AML/CTF/PEPs)", "Name Screening", "Transaction Screening"]
  },
  certifications: [
    {
      name: "Lean Six Sigma Yellow Belt",
      issuer: "Catalyst Consulting",
      credential_id: "88613829"
    },
    {
      name: "Supervised Machine Learning: Regression and Classification",
      issuer: "Stanford Online",
      credential_id: "FTWY79DQL5AC"
    },
    {
      name: "Intro to Deep Learning & Neural Networks with Keras",
      issuer: "Coursera",
      credential_id: "XC4W83JJEVXS"
    },
    {
      name: "Basic Recommender Systems",
      issuer: "Coursera",
      credential_id: "C8TTN3RH6G68"
    }
  ],
  fun_facts: [
    "I've saved companies over $1 million through automation and process optimization!",
    "I built a chatbot that saves 20+ hours per month - and now I'm having one built for myself!",
    "I graduated from IIT Delhi, one of India's premier technical institutes.",
    "I've worked across healthcare and finance domains, bringing data science to both industries.",
    "I'm passionate about AI and have hands-on experience with LLMs and RAG systems."
  ],
  projects: [
    {
      name: "Business Review Automation Tool",
      description: "UI-driven automation tool for 4000+ clients that auto-generates PowerPoint decks",
      impact: "Saved 3 FTEs through full-cycle reporting automation"
    },
    {
      name: "Confluence Documentation Chatbot",
      description: "Streamlit-based chatbot using Groq API for real-time documentation queries",
      impact: "Reduced follow-up queries and saved 20+ hours per month"
    },
    {
      name: "SWIFT Transaction Screening Tool",
      description: "In-house UI tool for test file generation and alert reconciliation",
      impact: "Annual cost saving of ~$1 million by replacing third-party tool"
    },
    {
      name: "ML-based Alert Reduction System",
      description: "Machine learning model for name screening engine using fuzzy logic and clustering",
      impact: "Reduced false positive alerts by 20-35%"
    }
  ]
};

// DOM Elements
let chatMessages, messageInput, sendButton, typingIndicator;

// Initialize chat
document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  chatMessages = document.getElementById('chatMessages');
  messageInput = document.getElementById('messageInput');
  sendButton = document.getElementById('sendButton');
  typingIndicator = document.getElementById('typingIndicator');
  
  // Show initial greeting
  showInitialGreeting();
  setupEventListeners();
});

function setupEventListeners() {
  if (sendButton) {
    sendButton.addEventListener('click', handleSendMessage);
  }
  
  if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    });
  }
}

function showInitialGreeting() {
  const greetingMessage = `
    <h3>Hello! 👋</h3>
    <p>I'm Debanjan Dey, a Senior Data Analyst with 5+ years of experience in data analysis, risk management, and automation. I'm passionate about AI and love building data-driven solutions!</p>
    <p>Feel free to ask me anything about:</p>
    <ul>
      <li>My background and experience</li>
      <li>Technical skills and expertise</li>
      <li>Projects I've worked on</li>
      <li>My resume and contact information</li>
      <li>Fun facts about me</li>
    </ul>
    <p>What would you like to know? 🤔</p>
  `;
  
  setTimeout(() => {
    addBotMessage(greetingMessage);
  }, 500);
}

function handleSendMessage() {
  const message = messageInput.value.trim();
  if (!message) return;
  
  addUserMessage(message);
  messageInput.value = '';
  
  // Show typing indicator and generate response
  showTypingIndicator();
  
  setTimeout(() => {
    hideTypingIndicator();
    const response = generateResponse(message);
    addBotMessage(response);
  }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

function addUserMessage(message) {
  const messageElement = createMessageElement(message, 'user');
  chatMessages.appendChild(messageElement);
  scrollToBottom();
}

function addBotMessage(message) {
  const messageElement = createMessageElement(message, 'bot');
  chatMessages.appendChild(messageElement);
  scrollToBottom();
}

function createMessageElement(content, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message message--${type}`;
  
  const avatar = document.createElement('div');
  avatar.className = 'message__avatar';
  avatar.textContent = type === 'bot' ? 'DD' : 'U';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message__content';
  contentDiv.innerHTML = content;
  
  messageDiv.appendChild(avatar);
  messageDiv.appendChild(contentDiv);
  
  return messageDiv;
}

function showTypingIndicator() {
  if (typingIndicator) {
    typingIndicator.classList.remove('hidden');
    scrollToBottom();
  }
}

function hideTypingIndicator() {
  if (typingIndicator) {
    typingIndicator.classList.add('hidden');
  }
}

function scrollToBottom() {
  setTimeout(() => {
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }, 100);
}

function generateResponse(userMessage) {
  const lowercaseMessage = userMessage.toLowerCase();
  
  // Check for specific patterns
  if (lowercaseMessage.includes('who are you') || lowercaseMessage.includes('tell me about yourself') || lowercaseMessage.includes('introduce yourself') || lowercaseMessage.includes('about you')) {
    return getAboutMeResponse();
  }
  
  if (lowercaseMessage.includes('what do you do') || lowercaseMessage.includes('your job') || lowercaseMessage.includes('current role') || lowercaseMessage.includes('current position')) {
    return getCurrentRoleResponse();
  }
  
  if (lowercaseMessage.includes('skills') || lowercaseMessage.includes('what technologies') || lowercaseMessage.includes('technical skills') || lowercaseMessage.includes('programming') || lowercaseMessage.includes('tools')) {
    return getSkillsResponse();
  }
  
  if (lowercaseMessage.includes('resume') || lowercaseMessage.includes('cv') || lowercaseMessage.includes('download resume') || lowercaseMessage.includes('see your resume') || lowercaseMessage.includes('show resume')) {
    return getResumeResponse();
  }
  
  if (lowercaseMessage.includes('experience') || lowercaseMessage.includes('work experience') || lowercaseMessage.includes('where have you worked') || lowercaseMessage.includes('previous jobs') || lowercaseMessage.includes('career')) {
    return getWorkExperienceResponse();
  }
  
  if (lowercaseMessage.includes('projects') || lowercaseMessage.includes('show me projects') || lowercaseMessage.includes('what projects') || lowercaseMessage.includes('portfolio')) {
    return getProjectsResponse();
  }
  
  if (lowercaseMessage.includes('contact') || lowercaseMessage.includes('how to contact') || lowercaseMessage.includes('reach you') || lowercaseMessage.includes('contact information') || lowercaseMessage.includes('get in touch')) {
    return getContactResponse();
  }
  
  if (lowercaseMessage.includes('fun fact') || lowercaseMessage.includes('interesting') || lowercaseMessage.includes('something cool') || lowercaseMessage.includes('tell me something')) {
    return getFunFactResponse();
  }
  
  if (lowercaseMessage.includes('education') || lowercaseMessage.includes('educational background') || lowercaseMessage.includes('where did you study') || lowercaseMessage.includes('qualifications')) {
    return getEducationResponse();
  }
  
  if (lowercaseMessage.includes('certifications') || lowercaseMessage.includes('certificates') || lowercaseMessage.includes('what certifications')) {
    return getCertificationsResponse();
  }
  
  // Default response
  return getDefaultResponse();
}

function getAboutMeResponse() {
  return `
    <h3>About Me</h3>
    <p>${personalData.summary}</p>
    <p>I'm currently based in ${personalData.personal_info.location} and love working on challenging data problems that make a real impact!</p>
  `;
}

function getCurrentRoleResponse() {
  const currentRole = personalData.work_experience[0];
  return `
    <h3>Current Role</h3>
    <p>I'm currently working as a <strong>${currentRole.title}</strong> at <strong>${currentRole.company}</strong> since ${currentRole.duration.split(' – ')[0]}.</p>
    <p>Here's what I'm working on:</p>
    <ul>
      ${currentRole.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
    </ul>
  `;
}

function getSkillsResponse() {
  let skillsHtml = '<h3>Technical Skills</h3>';
  
  Object.entries(personalData.technical_skills).forEach(([category, skills]) => {
    skillsHtml += `
      <div class="skill-category">
        <h4>${category}</h4>
        <div class="skills-list">
          ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      </div>
    `;
  });
  
  return skillsHtml;
}

function getResumeResponse() {
  return `
    <h3>Resume</h3>
    <p>I'd be happy to share my resume with you! It contains detailed information about my experience, skills, and achievements.</p>
    <a href="#" class="download-resume-btn" onclick="downloadResume()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7,10 12,15 17,10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      Download Resume
    </a>
    <p style="margin-top: 12px;"><small>Note: This is a demo - the actual resume would be downloadable in a real implementation.</small></p>
  `;
}

function getWorkExperienceResponse() {
  let experienceHtml = '<h3>Work Experience</h3>';
  
  personalData.work_experience.forEach(job => {
    experienceHtml += `
      <div class="experience-item">
        <h4>${job.title} at ${job.company}</h4>
        <p><em>${job.duration}</em></p>
        <ul>
          ${job.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
        </ul>
      </div>
    `;
  });
  
  return experienceHtml;
}

function getProjectsResponse() {
  let projectsHtml = '<h3>Key Projects</h3>';
  
  personalData.projects.forEach(project => {
    projectsHtml += `
      <div class="project-item">
        <h4>${project.name}</h4>
        <p>${project.description}</p>
        <p><strong>Impact:</strong> ${project.impact}</p>
      </div>
    `;
  });
  
  return projectsHtml;
}

function getContactResponse() {
  const contact = personalData.personal_info;
  return `
    <h3>Let's Connect!</h3>
    <p>I'd love to hear from you! Here are the best ways to reach me:</p>
    <div class="contact-links">
      <a href="mailto:${contact.email}" class="contact-link" target="_blank">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
        ${contact.email}
      </a>
      <a href="${contact.linkedin}" class="contact-link" target="_blank">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
        LinkedIn Profile
      </a>
      <a href="tel:${contact.phone}" class="contact-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
        ${contact.phone}
      </a>
    </div>
    <p>I'm always open to discussing new opportunities, collaborations, or just having a chat about data science and AI!</p>
  `;
}

function getFunFactResponse() {
  const randomFact = personalData.fun_facts[Math.floor(Math.random() * personalData.fun_facts.length)];
  return `
    <h3>Fun Fact 🎉</h3>
    <p>${randomFact}</p>
    <p>Want to hear another one? Just ask! 😊</p>
  `;
}

function getEducationResponse() {
  let educationHtml = '<h3>Educational Background</h3>';
  
  personalData.education.forEach(edu => {
    educationHtml += `
      <div class="experience-item">
        <h4>${edu.degree}</h4>
        <p><strong>${edu.institution}</strong></p>
        <p>Graduated: ${edu.year} | Grade: ${edu.grade}</p>
      </div>
    `;
  });
  
  return educationHtml;
}

function getCertificationsResponse() {
  let certHtml = '<h3>Certifications</h3>';
  
  personalData.certifications.forEach(cert => {
    certHtml += `
      <div class="experience-item">
        <h4>${cert.name}</h4>
        <p><strong>${cert.issuer}</strong></p>
        <p>Credential ID: ${cert.credential_id}</p>
      </div>
    `;
  });
  
  return certHtml;
}

function getDefaultResponse() {
  return `
    <p>That's an interesting question! While I might not have a specific answer for that, I'd be happy to tell you about:</p>
    <ul>
      <li>My background and experience</li>
      <li>Technical skills and projects</li>
      <li>Work experience at HSBC and Phreesia</li>
      <li>Educational background</li>
      <li>Contact information</li>
      <li>Fun facts about me</li>
    </ul>
    <p>What would you like to know more about? 🤔</p>
  `;
}

function downloadResume() {
  alert('In a real implementation, this would download my actual resume PDF. For this demo, you can contact me directly for my resume!');
}