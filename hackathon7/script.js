const defaultConfig = {
  company_name: "Mastersolis Infotech",
  tagline: "Innovating Tomorrow's Solutions",
  about_title: "About Us",
  contact_title: "Get In Touch",
  primary_color: "#667eea",
  secondary_color: "#764ba2",
  background_color: "#f8f9fa",
  text_color: "#1a202c",
  accent_color: "#48bb78",
  font_family: "Inter",
  font_size: 16
};

let config = { ...defaultConfig };
let allData = [];
let isAdmin = false;
let adminPassword = 'admin123';

// Job listings data
const jobListings = [
  {
    id: 'job1',
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'We are seeking an experienced Full Stack Developer to join our team.',
    requirements: ['JavaScript', 'React', 'Node.js', 'MongoDB', '5+ years experience', 'API design'],
    keywords: ['javascript', 'react', 'node', 'mongodb', 'api', 'full stack', 'senior', 'experience']
  },
  {
    id: 'job2',
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Hybrid',
    type: 'Full-time',
    description: 'Looking for a creative UI/UX Designer to craft beautiful user experiences.',
    requirements: ['Figma', 'Adobe XD', 'User Research', '3+ years experience', 'Portfolio'],
    keywords: ['figma', 'adobe', 'design', 'ui', 'ux', 'user experience', 'portfolio', 'creative']
  },
  {
    id: 'job3',
    title: 'DevOps Engineer',
    department: 'Operations',
    location: 'On-site',
    type: 'Full-time',
    description: 'Join our team to build and maintain robust infrastructure.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', '4+ years experience'],
    keywords: ['aws', 'docker', 'kubernetes', 'devops', 'ci/cd', 'infrastructure', 'cloud']
  }
];

// Services data
const services = [
  {
    icon: '💻',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies'
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile solutions'
  },
  {
    icon: '☁️',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services'
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    description: 'Smart automation and AI-powered features'
  }
];

// Projects data - ENHANCED WITH STRUCTURED DETAILS
const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A full-featured online shopping platform with AI recommendations',
    image: '🛒',
    details: {
        challenge: 'The client needed a scalable e-commerce solution to handle high traffic during peak seasons and improve conversion rates through personalized shopping experiences.',
        solution: 'Developed a robust platform using a **Microservices Architecture** (Node.js/Express) and **React** frontend. Implemented **Stripe** for secure payments and integrated a custom **Machine Learning model** for real-time product recommendations, reducing cart abandonment.',
        impact: 'Achieved a **35% increase in conversion rate** within the first six months post-launch. Scalability improvements allowed the platform to handle a **150% traffic surge** during holiday sales without performance degradation.'
    },
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'AWS Lambda']
  },
  {
    title: 'Healthcare App',
    category: 'Mobile Development',
    description: 'Patient management system with telemedicine capabilities',
    image: '🏥',
    details: {
        challenge: 'Creating a secure, HIPAA-compliant mobile application that seamlessly connects patients with doctors for scheduling and virtual consultations, while managing sensitive medical data.',
        solution: 'Built with **React Native** for cross-platform compatibility, ensuring **end-to-end encryption** for all data transfer. Utilized **AWS GovCloud** for secure data storage and integrated a secure **video conferencing API** for telemedicine features.',
        impact: 'Reduced patient no-show rates by **40%** due to improved scheduling reminders. The app streamlined patient intake, saving clinic administrative staff over **10 hours per week**.'
    },
    technologies: ['React Native', 'AWS GovCloud', 'GraphQL', 'Twilio API', 'Node.js']
  },
  {
    title: 'Analytics Dashboard',
    category: 'Data Analytics',
    description: 'Real-time business intelligence and reporting platform',
    image: '📊',
    details: {
        challenge: 'Consolidating real-time data from various disparate enterprise systems (CRM, ERP, Sales databases) into a single, highly performant, and customizable business intelligence dashboard.',
        solution: 'Developed a **Vue.js** frontend with an emphasis on performance and accessibility. The backend uses **Python** with **Apache Kafka** for real-time stream processing and a **PostgreSQL** data warehouse for complex querying.',
        impact: 'Provided leadership with **real-time insight**, enabling faster decision-making. The platform improved data query times by **90%** compared to the legacy system, handling **1 million data points per second**.'
    },
    technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Apache Kafka', 'Pandas']
  }
];

// AI-powered resume scoring
function scoreResume(resumeText, jobKeywords) {
  const resumeLower = resumeText.toLowerCase();
  let score = 0;
  let matchedKeywords = 0;

  jobKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword.toLowerCase())) {
      matchedKeywords++;
      score += 10;
    }
  });

  // Bonus points for experience mentions
  const experienceMatch = resumeLower.match(/(\d+)\+?\s*(years?|yrs?)/gi);
  if (experienceMatch) {
    // Crude way to get the highest mentioned year for scoring bonus
    const years = Math.max(...experienceMatch.map(m => parseInt(m)));
    if (years >= 5) score += 20;
    else if (years >= 3) score += 10;
  }

  // Bonus for education
  if (resumeLower.includes('bachelor') || resumeLower.includes('master') || resumeLower.includes('phd')) {
    score += 10;
  }

  return Math.min(score, 100);
}

// AI content generation
function generateAIContent(type) {
  const taglines = [
    "Transforming Ideas Into Digital Reality",
    "Your Partner in Digital Innovation",
    "Building Tomorrow's Technology Today",
    "Where Innovation Meets Excellence"
  ];
  
  const aboutTexts = [
    "We are a leading software development company specializing in cutting-edge solutions.",
    "Our team of experts delivers innovative technology solutions that drive business growth.",
    "With years of experience, we transform complex challenges into elegant solutions."
  ];

  if (type === 'tagline') {
    return taglines[Math.floor(Math.random() * taglines.length)];
  } else if (type === 'about') {
    return aboutTexts[Math.floor(Math.random() * aboutTexts.length)];
  }
}

// Helper function to assign colors to technologies for the detail page
function getTechnologyColor(tech) {
    const colors = {
        'React': '#61DAFB',
        'Node.js': '#68A063',
        'Express': '#000000',
        'MongoDB': '#47A248',
        'Stripe': '#6772E5',
        'AWS Lambda': '#FF9900',
        'React Native': '#61DAFB',
        'AWS GovCloud': '#FF9900',
        'GraphQL': '#E10098',
        'Twilio API': '#F22F46',
        'Vue.js': '#4FC08D',
        'Python': '#3776AB',
        'PostgreSQL': '#336791',
        'Apache Kafka': '#231F20',
        'Pandas': '#150458'
    };
    return colors[tech] || '#4A5568'; // Default grey
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function slugify(text) {
    return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
  // Update hash for SPA routing
  window.location.hash = `#${sectionId}`;
}

// --- Application Logic Functions ---

function showJobApplication(jobId) {
    const job = jobListings.find(j => j.id === jobId);
    if (job) {
        document.getElementById('modalJobTitle').textContent = `Applying for: ${job.title}`;
        document.getElementById('jobId').value = jobId;
        document.getElementById('jobApplicationModal').style.display = 'block';
    }
}

function closeJobApplication() {
    document.getElementById('jobApplicationModal').style.display = 'none';
    document.getElementById('jobApplicationForm').reset();
}

function submitJobApplication(event) {
    event.preventDefault();
    const jobId = document.getElementById('jobId').value;
    const resumeText = document.getElementById('applicantResume').value;
    const applicantName = document.getElementById('applicantName').value;
    
    const job = jobListings.find(j => j.id === jobId);
    
    if (job && resumeText) {
        const score = scoreResume(resumeText, job.keywords);
        
        // Simulating form submission/storage
        const applicationData = {
            jobId: jobId,
            name: applicantName,
            score: score,
            date: new Date().toLocaleDateString(),
        };
        allData.unshift(applicationData); // Store data temporarily, newest first
        
        closeJobApplication();
        showToast(`Application submitted! Your Resume Match Score is: ${score}%`, score >= 70 ? 'success' : 'error');
        if (isAdmin) renderApp(); // Re-render admin page if logged in to show new app
    } else {
        showToast('Please fill out all required fields.', 'error');
    }
}

function loginAdmin() {
    const password = prompt("Enter Admin Password:");
    if (password === adminPassword) {
        isAdmin = true;
        showToast("Admin logged in successfully!", 'success');
        renderApp();
        scrollToSection('admin');
    } else {
        showToast("Invalid password.", 'error');
    }
}

function saveConfig() {
    // Collect new config values from admin form
    config.company_name = document.getElementById('config-company_name').value;
    config.tagline = document.getElementById('config-tagline').value;
    config.about_title = document.getElementById('config-about_title').value;
    config.primary_color = document.getElementById('config-primary_color').value;
    config.secondary_color = document.getElementById('config-secondary_color').value;
    config.background_color = document.getElementById('config-background_color').value;
    config.text_color = document.getElementById('config-text_color').value;
    config.accent_color = document.getElementById('config-accent_color').value;
    config.font_family = document.getElementById('config-font_family').value;
    config.font_size = parseInt(document.getElementById('config-font_size').value);

    renderApp();
    showToast("Configuration saved successfully!", 'success');
    scrollToSection('home');
}

function generateNewContent(type) {
    const content = generateAIContent(type);
    if (type === 'tagline') {
        document.getElementById('config-tagline').value = content;
    }
    // You could also add a dedicated 'About' text area for this
    showToast(`New ${type} generated!`, 'success');
}


// --- Rendering Functions ---

function renderNavbar() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <nav style="background: ${config.primary_color || defaultConfig.primary_color}; font-family: ${customFont}, ${baseFontStack}; position: fixed; top: 0; left: 0; right: 0; z-index: 1000;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <span style="color: white; font-size: ${baseSize * 1.5}px; font-weight: bold;">
              ${config.company_name || defaultConfig.company_name}
            </span>
          </div>
          <div class="flex space-x-4">
            <button onclick="scrollToSection('home')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Home</button>
            <button onclick="scrollToSection('about')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">About</button>
            <button onclick="scrollToSection('services')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Services</button>
            <button onclick="scrollToSection('projects')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Projects</button>
            <button onclick="scrollToSection('careers')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Careers</button>
            <button onclick="scrollToSection('contact')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Contact</button>
            <button onclick="scrollToSection('admin')" class="nav-link px-3 py-2 rounded-md" style="color: white; font-size: ${baseSize}px;">Admin</button>
          </div>
        </div>
      </div>
    </nav>
  `;
}

function renderHomePage() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <div id="home" class="pt-16 min-h-screen">
      <div class="gradient-bg text-white py-20 px-4" style="background: linear-gradient(135deg, ${config.primary_color || defaultConfig.primary_color} 0%, ${config.secondary_color || defaultConfig.secondary_color} 100%);">
        <div class="max-w-4xl mx-auto text-center">
          <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 3}px; font-weight: bold; margin-bottom: 16px;">
            ${config.company_name || defaultConfig.company_name}
          </h1>
          <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.5}px; margin-bottom: 32px;">
            ${config.tagline || defaultConfig.tagline}
          </p>
          <button onclick="scrollToSection('contact')" class="btn-primary px-8 py-3 rounded-lg font-semibold" style="background: ${config.accent_color || defaultConfig.accent_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
            Get Started
          </button>
        </div>
      </div>
      
      <div class="max-w-7xl mx-auto px-4 py-16" style="background: ${config.background_color || defaultConfig.background_color};">
        <h2 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
          Why Choose Us
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card-hover p-6 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">🚀</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Fast Delivery</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">We deliver projects on time without compromising quality</p>
          </div>
          <div class="card-hover p-6 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">💡</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Innovation</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">Cutting-edge solutions powered by latest technologies</p>
          </div>
          <div class="card-hover p-6 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">🤝</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Support</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">24/7 dedicated support for all your needs</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAboutPage() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <div id="about" class="py-16" style="background: ${config.background_color || defaultConfig.background_color};">
      <div class="max-w-4xl mx-auto px-4">
        <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2.5}px; font-weight: bold; margin-bottom: 24px; color: ${config.text_color || defaultConfig.text_color};">
          ${config.about_title || defaultConfig.about_title}
        </h1>
        <div class="space-y-6">
          <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; line-height: 1.8; color: ${config.text_color || defaultConfig.text_color};">
            ${config.company_name || defaultConfig.company_name} is a leading software development company dedicated to delivering innovative technology solutions. With over a decade of experience, we've helped hundreds of businesses transform their digital presence.
          </p>
          <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; line-height: 1.8; color: ${config.text_color || defaultConfig.text_color};">
            Our team of expert developers, designers, and strategists work collaboratively to create solutions that drive real business results. We specialize in web development, mobile applications, cloud solutions, and AI integration.
          </p>
          <div class="grid grid-cols-2 gap-8 mt-12">
            <div class="text-center p-6 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div style="font-size: ${baseSize * 3}px; font-weight: bold; color: ${config.primary_color || defaultConfig.primary_color}; margin-bottom: 8px;">500+</div>
              <div style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color};">Projects Completed</div>
            </div>
            <div class="text-center p-6 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div style="font-size: ${baseSize * 3}px; font-weight: bold; color: ${config.primary_color || defaultConfig.primary_color}; margin-bottom: 8px;">50+</div>
              <div style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color};">Team Members</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderServicesPage() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <div id="services" class="py-16" style="background: ${config.background_color || defaultConfig.background_color};">
      <div class="max-w-7xl mx-auto px-4">
        <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2.5}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
          Our Services
        </h1>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          ${services.map(service => `
            <div class="card-hover p-6 rounded-lg text-center" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div style="font-size: ${baseSize * 4}px; margin-bottom: 16px;">${service.icon}</div>
              <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; font-weight: bold; margin-bottom: 12px; color: ${config.text_color || defaultConfig.text_color};">
                ${service.title}
              </h3>
              <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">
                ${service.description}
              </p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderProjectsPage() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <div id="projects" class="py-16" style="background: ${config.background_color || defaultConfig.background_color};">
      <div class="max-w-7xl mx-auto px-4">
        <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2.5}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
          Our Projects
        </h1>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          ${projects.map(project => `
            <a href="#project-detail-${slugify(project.title)}" onclick="renderProjectDetailPage('${slugify(project.title)}')">
              <div class="card-hover rounded-lg overflow-hidden" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1); height: 100%;">
                <div class="flex items-center justify-center" style="background: ${config.primary_color || defaultConfig.primary_color}; height: 200px; font-size: ${baseSize * 5}px;">
                  ${project.image}
                </div>
                <div class="p-6">
                  <div style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.85}px; color: ${config.primary_color || defaultConfig.primary_color}; font-weight: 600; margin-bottom: 8px;">
                    ${project.category}
                  </div>
                  <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; font-weight: bold; margin-bottom: 12px; color: ${config.text_color || defaultConfig.text_color};">
                    ${project.title}
                  </h3>
                  <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">
                    ${project.description}
                  </p>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderProjectDetailPage(slug) {
    const project = projects.find(p => slugify(p.title) === slug);
    if (!project) {
        document.getElementById('app').innerHTML = `<main class="flex-grow py-32 text-center" style="background: ${config.background_color};">Project Not Found</main>`;
        return;
    }

    const baseSize = config.font_size || defaultConfig.font_size;
    const customFont = config.font_family || defaultConfig.font_family;
    const baseFontStack = 'system-ui, -apple-system, sans-serif';

    const content = `
        ${renderNavbar()}
        <main class="flex-grow pt-16" style="background: ${config.background_color || defaultConfig.background_color};">
            <div class="max-w-6xl mx-auto px-4 py-16">
                <button onclick="scrollToSection('projects')" class="mb-8 flex items-center text-sm font-semibold" style="color: ${config.primary_color || defaultConfig.primary_color}; font-family: ${customFont}, ${baseFontStack};">
                    ← Back to Projects
                </button>
                <div class="bg-white p-10 rounded-lg shadow-xl">
                    <div class="flex items-center justify-center mb-6" style="background: ${config.secondary_color || defaultConfig.secondary_color}10; height: 150px; border-radius: 8px; font-size: ${baseSize * 6}px;">
                        ${project.image}
                    </div>
                    
                    <div class="flex justify-between items-start mb-6">
                        <div>
                            <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2.5}px; font-weight: bold; color: ${config.text_color || defaultConfig.text_color}; margin-bottom: 8px;">
                                ${project.title}
                            </h1>
                            <span class="px-4 py-1 rounded-full text-white font-semibold" style="background: ${config.primary_color || defaultConfig.primary_color}; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px;">
                                ${project.category}
                            </span>
                        </div>
                    </div>
                    
                    <p class="mb-8" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.9;">
                        ${project.description}
                    </p>

                    <div class="space-y-8 mt-8">
                        ${Object.keys(project.details).map(key => {
                            let title = '';
                            let color = '';
                            if (key === 'challenge') {
                                title = 'The Challenge 🎯';
                                color = config.secondary_color || defaultConfig.secondary_color;
                            } else if (key === 'solution') {
                                title = 'Our Solution 💡';
                                color = config.primary_color || defaultConfig.primary_color;
                            } else {
                                title = 'Key Impact & Results 📈';
                                color = config.accent_color || defaultConfig.accent_color;
                            }

                            return `
                                <div>
                                    <h3 class="text-xl font-bold mb-3" style="font-family: ${customFont}, ${baseFontStack}; color: ${color};">
                                        ${title}
                                    </h3>
                                    <p class="leading-relaxed" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8;">
                                        ${project.details[key]}
                                    </p>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <div class="mt-12">
                        <h3 class="text-lg font-bold mb-4" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Technologies Used</h3>
                        <div class="flex flex-wrap gap-3">
                            ${project.technologies.map(tech => `
                                <span class="px-4 py-2 rounded-lg text-white font-semibold" style="background: ${getTechnologyColor(tech)};">
                                    ${tech}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </main>
        ${renderFooter()}
    `;
    document.getElementById('app').innerHTML = content;
}

function renderCareersPage() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <div id="careers" class="min-h-screen">
      <div class="gradient-bg text-white py-20 px-4" style="background: linear-gradient(135deg, ${config.primary_color || defaultConfig.primary_color} 0%, ${config.secondary_color || defaultConfig.secondary_color} 100%);">
        <div class="max-w-4xl mx-auto text-center">
          <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 3}px; font-weight: bold; margin-bottom: 16px;">
            Join Our Team
          </h1>
          <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.25}px; margin-bottom: 32px; opacity: 0.9;">
            Build the future with ${config.company_name || defaultConfig.company_name}. Explore exciting career opportunities.
          </p>
          <div class="flex justify-center gap-8 text-center">
            <div>
              <div style="font-size: ${baseSize * 2.5}px; font-weight: bold;">50+</div>
              <div style="font-size: ${baseSize}px; opacity: 0.8;">Team Members</div>
            </div>
            <div>
              <div style="font-size: ${baseSize * 2.5}px; font-weight: bold;">3</div>
              <div style="font-size: ${baseSize}px; opacity: 0.8;">Open Positions</div>
            </div>
            <div>
              <div style="font-size: ${baseSize * 2.5}px; font-weight: bold;">100%</div>
              <div style="font-size: ${baseSize}px; opacity: 0.8;">Remote Friendly</div>
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 py-16" style="background: ${config.background_color || defaultConfig.background_color};">
        <h2 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
          Why Work With Us
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div class="card-hover p-6 rounded-lg text-center" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">💰</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Competitive Salary</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.7;">Market-leading compensation packages</p>
          </div>
          <div class="card-hover p-6 rounded-lg text-center" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">🏠</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Remote Work</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.7;">Work from anywhere in the world</p>
          </div>
          <div class="card-hover p-6 rounded-lg text-center" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">📚</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Learning Budget</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.7;">$2000 annual learning allowance</p>
          </div>
          <div class="card-hover p-6 rounded-lg text-center" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <div style="font-size: ${baseSize * 3}px; margin-bottom: 16px;">🏥</div>
            <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.125}px; font-weight: bold; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Health Benefits</h3>
            <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.7;">Comprehensive health coverage</p>
          </div>
        </div>

        <h2 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
          Open Positions
        </h2>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          ${jobListings.map(job => `
            <div class="card-hover p-8 rounded-lg" style="background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div class="flex justify-between items-start mb-6">
                <div>
                  <h3 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.5}px; font-weight: bold; margin-bottom: 12px; color: ${config.text_color || defaultConfig.text_color};">
                    ${job.title}
                  </h3>
                  <div class="flex gap-4 flex-wrap mb-4">
                    <span class="px-3 py-1 rounded-full" style="background: ${config.primary_color || defaultConfig.primary_color}20; color: ${config.primary_color || defaultConfig.primary_color}; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px; font-weight: 600;">
                      📍 ${job.location}
                    </span>
                    <span class="px-3 py-1 rounded-full" style="background: ${config.accent_color || defaultConfig.accent_color}20; color: ${config.accent_color || defaultConfig.accent_color}; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px; font-weight: 600;">
                      💼 ${job.type}
                    </span>
                    <span class="px-3 py-1 rounded-full" style="background: ${config.secondary_color || defaultConfig.secondary_color}20; color: ${config.secondary_color || defaultConfig.secondary_color}; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px; font-weight: 600;">
                      🏢 ${job.department}
                    </span>
                  </div>
                </div>
              </div>
              <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; margin-bottom: 20px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.8; line-height: 1.6;">
                ${job.description}
              </p>
              <div class="mb-6">
                <h4 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.95}px; font-weight: bold; margin-bottom: 12px; color: ${config.text_color || defaultConfig.text_color};">Key Requirements:</h4>
                <div class="flex flex-wrap gap-2">
                  ${job.requirements.slice(0, 4).map(req => `
                    <span class="px-3 py-1 rounded-full" style="background: ${config.background_color || defaultConfig.background_color}; color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px;">
                      ${req}
                    </span>
                  `).join('')}
                  ${job.requirements.length > 4 ? `<span style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.6;">+${job.requirements.length - 4} more</span>` : ''}
                </div>
              </div>
              <button onclick="showJobApplication('${job.id}')" class="btn-primary w-full py-3 rounded-lg font-semibold" style="background: ${config.accent_color || defaultConfig.accent_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                Apply for this Position
              </button>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div id="jobApplicationModal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 999; overflow-y: auto;">
        <div class="max-w-2xl mx-auto my-8 p-8 rounded-lg" style="background: white;">
          <div class="flex justify-between items-center mb-6">
            <h2 id="modalJobTitle" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 1.75}px; font-weight: bold; color: ${config.text_color || defaultConfig.text_color};"></h2>
            <button onclick="closeJobApplication()" style="font-size: ${baseSize * 1.5}px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.6;">✕</button>
          </div>
          <form id="jobApplicationForm" onsubmit="submitJobApplication(event)">
            <input type="hidden" id="jobId" name="jobId">
            <div class="space-y-4">
              <div>
                <label style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; font-weight: 600; display: block; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Full Name *</label>
                <input type="text" id="applicantName" required class="w-full px-4 py-2 border rounded-lg" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; border-color: #e2e8f0;">
              </div>
              <div>
                <label style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; font-weight: 600; display: block; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Email *</label>
                <input type="email" id="applicantEmail" required class="w-full px-4 py-2 border rounded-lg" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; border-color: #e2e8f0;">
              </div>
              <div>
                <label style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; font-weight: 600; display: block; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Phone *</label>
                <input type="tel" id="applicantPhone" required class="w-full px-4 py-2 border rounded-lg" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; border-color: #e2e8f0;">
              </div>
              <div>
                <label style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; font-weight: 600; display: block; margin-bottom: 8px; color: ${config.text_color || defaultConfig.text_color};">Resume / CV (Paste your resume text) *</label>
                <textarea id="applicantResume" required rows="8" class="w-full px-4 py-2 border rounded-lg" placeholder="Paste your resume content here..." style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; border-color: #e2e8f0;"></textarea>
                <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.8}px; margin-top: 8px; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.6;">
                  💡 Our AI will analyze your resume and match it with job requirements
                </p>
              </div>
              <button type="submit" id="submitApplicationBtn" class="btn-primary w-full py-3 rounded-lg font-semibold" style="background: ${config.accent_color || defaultConfig.accent_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderContactPage() {
    const baseSize = config.font_size || defaultConfig.font_size;
    const customFont = config.font_family || defaultConfig.font_family;
    const baseFontStack = 'system-ui, -apple-system, sans-serif';

    return `
      <div id="contact" class="py-16" style="background: ${config.background_color || defaultConfig.background_color};">
        <div class="max-w-4xl mx-auto px-4">
          <h1 style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 2.5}px; font-weight: bold; text-align: center; margin-bottom: 48px; color: ${config.text_color || defaultConfig.text_color};">
            ${config.contact_title || defaultConfig.contact_title}
          </h1>
          <div class="bg-white p-8 rounded-lg shadow-xl">
            <form class="space-y-6">
              <div>
                <label class="block font-semibold mb-2" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color};">Name</label>
                <input type="text" class="w-full p-3 border rounded-lg focus:ring-2" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
              </div>
              <div>
                <label class="block font-semibold mb-2" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color};">Email</label>
                <input type="email" class="w-full p-3 border rounded-lg focus:ring-2" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
              </div>
              <div>
                <label class="block font-semibold mb-2" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; color: ${config.text_color || defaultConfig.text_color};">Message</label>
                <textarea rows="4" class="w-full p-3 border rounded-lg focus:ring-2" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};"></textarea>
              </div>
              <button type="submit" class="btn-primary w-full py-3 rounded-lg font-semibold" style="background: ${config.primary_color || defaultConfig.primary_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
}

function renderAdminPage() {
    const baseSize = config.font_size || defaultConfig.font_size;
    const customFont = config.font_family || defaultConfig.font_family;
    const baseFontStack = 'system-ui, -apple-system, sans-serif';
    
    if (!isAdmin) {
        return `
            <div id="admin" class="py-32 flex justify-center items-center min-h-screen" style="background: ${config.background_color || defaultConfig.background_color};">
                <div class="p-8 rounded-lg shadow-xl text-center" style="background: white; max-width: 400px;">
                    <h2 class="text-2xl font-bold mb-6" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Admin Panel Login</h2>
                    <button onclick="loginAdmin()" class="btn-primary w-full py-3 rounded-lg font-semibold" style="background: ${config.primary_color || defaultConfig.primary_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                        Login
                    </button>
                </div>
            </div>
        `;
    }

    const applicationList = allData.map(app => {
        return `
            <li class="p-4 rounded-lg flex justify-between items-center mb-2" style="background: #f1f5f9; font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px;">
                <span>
                    <strong>${app.name}</strong> - ${jobListings.find(j => j.id === app.jobId)?.title || 'N/A'} <span class="text-xs opacity-70 ml-2">(${app.date})</span>
                </span>
                <div class="w-1/3 ml-4">
                    <div class="text-sm font-semibold mb-1" style="color: ${config.text_color || defaultConfig.text_color};">Match Score: ${app.score}%</div>
                    <div class="h-2 rounded-full" style="background: #e2e8f0;">
                        <div class="score-bar h-2 rounded-full" style="width: ${app.score}%; background: ${app.score >= 70 ? config.accent_color : config.secondary_color};"></div>
                    </div>
                </div>
            </li>
        `;
    }).join('');

    return `
      <div id="admin" class="py-16 min-h-screen" style="background: ${config.background_color || defaultConfig.background_color};">
        <div class="max-w-7xl mx-auto px-4">
          <h1 class="text-3xl font-bold mb-10" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">
            Admin Dashboard
          </h1>

          <div class="bg-white p-8 rounded-lg shadow-xl mb-12">
            <h2 class="text-2xl font-bold mb-6" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">
                Website Configuration
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Company Name</label>
                    <input type="text" id="config-company_name" value="${config.company_name}" class="w-full p-3 border rounded-lg" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Tagline</label>
                    <div class="flex">
                        <input type="text" id="config-tagline" value="${config.tagline}" class="w-full p-3 border rounded-l-lg" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                        <button onclick="generateNewContent('tagline')" class="px-4 rounded-r-lg font-semibold text-sm" style="background: ${config.accent_color || defaultConfig.accent_color}; color: white;">AI</button>
                    </div>
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">About Title</label>
                    <input type="text" id="config-about_title" value="${config.about_title}" class="w-full p-3 border rounded-lg" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Primary Color</label>
                    <input type="color" id="config-primary_color" value="${config.primary_color}" class="w-full h-12 border rounded-lg cursor-pointer" style="border-color: #e2e8f0;">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Accent Color</label>
                    <input type="color" id="config-accent_color" value="${config.accent_color}" class="w-full h-12 border rounded-lg cursor-pointer" style="border-color: #e2e8f0;">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Background Color</label>
                    <input type="color" id="config-background_color" value="${config.background_color}" class="w-full h-12 border rounded-lg cursor-pointer" style="border-color: #e2e8f0;">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Font Family</label>
                    <select id="config-font_family" class="w-full p-3 border rounded-lg" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                        <option value="Inter" ${config.font_family === 'Inter' ? 'selected' : ''}>Inter (Default)</option>
                        <option value="Roboto" ${config.font_family === 'Roboto' ? 'selected' : ''}>Roboto</option>
                        <option value="Georgia" ${config.font_family === 'Georgia' ? 'selected' : ''}>Georgia (Serif)</option>
                    </select>
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Base Font Size (px)</label>
                    <input type="number" id="config-font_size" value="${config.font_size}" min="10" max="24" class="w-full p-3 border rounded-lg" style="border-color: #e2e8f0; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                </div>
                <div>
                    <label class="block font-semibold mb-2 text-sm" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">Secondary Color</label>
                    <input type="color" id="config-secondary_color" value="${config.secondary_color}" class="w-full h-12 border rounded-lg cursor-pointer" style="border-color: #e2e8f0;">
                </div>
            </div>
            <button onclick="saveConfig()" class="btn-primary mt-8 py-3 px-8 rounded-lg font-semibold" style="background: ${config.primary_color || defaultConfig.primary_color}; color: white; font-size: ${baseSize}px; font-family: ${customFont}, ${baseFontStack};">
                Save Configuration & Update Site
            </button>
          </div>

          <div class="bg-white p-8 rounded-lg shadow-xl">
            <h2 class="text-2xl font-bold mb-6" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color};">
                Recent Job Applications (AI Scoring)
            </h2>
            <ul id="application-list" class="divide-y divide-gray-200">
                ${allData.length > 0 ? applicationList : `
                    <li class="p-4 text-center italic" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.text_color || defaultConfig.text_color}; opacity: 0.7;">
                        No applications submitted yet. Try applying for a job!
                    </li>
                `}
            </ul>
          </div>
        </div>
      </div>
    `;
}

function renderFooter() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  
  return `
    <footer class="text-white p-8" style="background: ${config.primary_color || defaultConfig.primary_color};">
      <div class="max-w-7xl mx-auto text-center">
        <p style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize}px; margin-bottom: 8px;">
          &copy; ${new Date().getFullYear()} ${config.company_name || defaultConfig.company_name}. All rights reserved.
        </p>
        <div class="flex justify-center space-x-4">
            <a href="#" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; opacity: 0.7;">Privacy Policy</a>
            <a href="#" style="font-family: ${customFont}, ${baseFontStack}; font-size: ${baseSize * 0.9}px; opacity: 0.7;">Terms of Service</a>
        </div>
      </div>
    </footer>
  `;
}

function renderApp() {
  const appDiv = document.getElementById('app');
  
  // Simple SPA routing based on hash
  const hash = window.location.hash.slice(1);
  const isProjectDetail = hash.startsWith('project-detail-');
  
  if (isProjectDetail) {
    const slug = hash.replace('project-detail-', '');
    renderProjectDetailPage(slug);
    return;
  }

  appDiv.innerHTML = `
    ${renderNavbar()}
    <main class="flex-grow">
      ${renderHomePage()}
      ${renderAboutPage()}
      ${renderServicesPage()}
      ${renderProjectsPage()}
      ${renderCareersPage()}
      ${renderContactPage()}
      ${renderAdminPage()}
    </main>
    ${renderFooter()}
  `;

  // Scroll to the current section based on hash
  if (hash) {
      scrollToSection(hash);
  }
}

// Handle browser back/forward buttons for SPA
window.addEventListener('hashchange', renderApp);

// Initial render call when script loads
window.onload = renderApp;