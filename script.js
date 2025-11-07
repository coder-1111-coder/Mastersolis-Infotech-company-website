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
let allData = []; // This will now be populated by the server on admin login
let isAdmin = false;
let adminPassword = 'admin123';

// Job listings data (remains local as it's static site content)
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
    description: 'Design and improve user interfaces across our product line.',
    requirements: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research', 'Portfolio'],
    keywords: ['figma', 'adobe', 'design', 'ui', 'ux', 'user experience', 'portfolio', 'creative']
  },
  {
    id: 'job3',
    title: 'Cloud DevOps Engineer',
    department: 'Infrastructure',
    location: 'On-site',
    type: 'Full-time',
    description: 'Manage and maintain our cloud infrastructure and CI/CD pipelines.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Security'],
    keywords: ['aws', 'docker', 'kubernetes', 'devops', 'ci/cd', 'infrastructure', 'cloud']
  }
];

// Service data
const services = [
  { title: 'Custom Software Development', icon: '💻', description: 'Building bespoke applications tailored to your business needs.' },
  { title: 'Cloud Solutions & Consulting', icon: '☁️', description: 'Expert guidance for migrating and managing workloads in the cloud.' },
  { title: 'Data Analytics & AI', icon: '🧠', description: 'Transforming raw data into actionable insights using cutting-edge AI models.' }
];

// Project data
const projects = [
  { title: 'E-Commerce Platform Redesign', description: 'Modernizing a legacy system for enhanced performance and scalability.' },
  { title: 'Internal Workflow Automation', description: 'Developing a tool to automate internal processes, saving 15 hours/week.' }
];

// Navigation state
let activePage = 'home';
let activeJobId = null;

// Utility Functions
function getJobKeywords(jobId) {
  const job = jobListings.find(j => j.id === jobId);
  return job ? job.keywords : [];
}

function scoreResume(resumeText, jobKeywords) {
  const resumeLower = resumeText.toLowerCase();
  let score = 0;
  jobKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword.toLowerCase())) {
      score += 10;
    }
  });
  
  // Bonus for experience keywords
  const experienceMatch = resumeLower.match(/(\d+)\+?\s*(years?|yrs?)/gi);
  if (experienceMatch) {
    const years = Math.max(...experienceMatch.map(m => parseInt(m)));
    if (years >= 5) score += 20;
    else if (years >= 3) score += 10;
  }
  
  // Bonus for education keywords
  if (resumeLower.includes('bachelor') || resumeLower.includes('master') || resumeLower.includes('phd')) {
    score += 10;
  }
  
  return Math.min(score, 100);
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

function navigate(page) {
  if (page === 'admin' && !isAdmin) {
    loginAdmin();
    return;
  }
  if (document.startViewTransition) {
    document.startViewTransition(() => {
      activePage = page;
      activeJobId = null;
      renderApp();
    });
  } else {
    activePage = page;
    activeJobId = null;
    renderApp();
  }
  scrollToSection('app');
}

function openJobApplication(jobId) {
  activeJobId = jobId;
  renderApp();
  scrollToSection('job-application');
}

function closeJobApplication() {
  activeJobId = null;
  renderApp();
  scrollToSection('careers');
}

function showToast(message, type = 'info') {
  const toastContainer = document.querySelector('.toast-container') || document.body.appendChild(document.createElement('div'));
  toastContainer.className = 'toast-container';

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-gray-700'}`;
  toast.textContent = message;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('opacity-0');
    toast.addEventListener('transitionend', () => toast.remove());
  }, 3000);
}

// *** NEW FUNCTION: Fetch data from the back-end ***
async function fetchAdminData() {
    if (!isAdmin) return;

    try {
        // Fetch all applications from the server API
        const response = await fetch('http://localhost:3000/api/applications');
        
        if (response.ok) {
            const data = await response.json();
            
            // Map the server data to the format the front-end expects
            allData = data.map(app => ({
                jobId: app.jobId,
                name: app.applicantName,
                score: app.matchScore
            }));
            
        } else {
            console.error('Failed to fetch applications:', response.status);
            showToast('Failed to load applications from server.', 'error');
        }
    } catch (error) {
        console.error('Network error fetching applications:', error);
        showToast('Server connection failed. Is the back-end running on port 3000?', 'error');
    }
}

// *** MODIFIED FUNCTION: Submit data to the back-end ***
async function submitJobApplication(event) {
    event.preventDefault();
    const jobId = document.getElementById('jobId').value;
    const applicantName = document.getElementById('applicantName').value;
    const applicantEmail = document.getElementById('applicantEmail').value;
    const applicantPhone = document.getElementById('applicantPhone').value;
    const resumeText = document.getElementById('applicantResume').value;
    
    const job = jobListings.find(j => j.id === jobId);
    
    if (job && resumeText && applicantName && applicantEmail && applicantPhone) {
        
        try {
            // Send application data to the new server API (http://localhost:3000/api/applications)
            const response = await fetch('http://localhost:3000/api/applications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ jobId, name: applicantName, email: applicantEmail, phone: applicantPhone, resumeText })
            });

            const result = await response.json();
            
            if (response.ok) {
                // Application succeeded, use score returned from server
                closeJobApplication();
                showToast(`Application submitted! Your Resume Match Score is: ${result.score}%`, result.score >= 70 ? 'success' : 'error');
                
                // Refresh admin data if currently logged in
                if (isAdmin) {
                    await fetchAdminData();
                    renderApp(); // Re-render to show new application
                }

            } else {
                showToast(`Submission failed: ${result.message || 'Server error'}`, 'error');
            }
        } catch (error) {
            console.error('Fetch error:', error);
            showToast('Could not connect to the back-end server.', 'error');
        }
    } else {
        showToast('Please fill out all required fields.', 'error');
    }
}

// *** MODIFIED FUNCTION: Login to admin ***
async function loginAdmin() {
    const password = prompt("Enter Admin Password:");
    if (password === adminPassword) {
        isAdmin = true;
        await fetchAdminData(); // <-- Fetch data from server upon successful login
        showToast("Admin logged in successfully!", 'success');
        renderApp();
        scrollToSection('admin');
    } else {
        showToast("Invalid password.", 'error');
    }
}

function logoutAdmin() {
  isAdmin = false;
  activePage = 'home';
  showToast("Admin logged out.", 'info');
  renderApp();
}

// Render Components (HTML Generation)
// ... (The rest of the rendering functions remain the same) ...

function renderNavbar() {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const companyName = config.company_name || defaultConfig.company_name;
  
  return `
    <nav class="p-4 shadow-md sticky top-0 z-10" style="background-color: white;">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <h1 class="text-2xl font-bold cursor-pointer" onclick="navigate('home')" style="color: ${primaryColor}; font-family: ${customFont}, ${baseFontStack};">
          ${companyName}
        </h1>
        <div class="space-x-4 flex items-center">
          <a href="#" onclick="navigate('home')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">Home</a>
          <a href="#" onclick="navigate('services')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">Services</a>
          <a href="#" onclick="navigate('projects')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">Projects</a>
          <a href="#" onclick="navigate('careers')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">Careers</a>
          <a href="#" onclick="navigate('contact')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">Contact</a>
          <a href="#" onclick="navigate('admin')" class="nav-link font-medium" style="color: ${config.text_color || defaultConfig.text_color}; font-family: ${customFont}, ${baseFontStack};">
            ${isAdmin ? 'Admin Panel' : 'Admin'}
          </a>
          ${isAdmin ? `<button onclick="logoutAdmin()" class="text-sm text-red-500 hover:text-red-700">Logout</button>` : ''}
        </div>
      </div>
    </nav>
  `;
}

function renderHeroSection() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';

  return `
    <section id="home" class="gradient-bg text-white py-24 px-4" style="background: linear-gradient(135deg, ${config.primary_color || defaultConfig.primary_color} 0%, ${config.secondary_color || defaultConfig.secondary_color} 100%);">
      <div class="max-w-7xl mx-auto text-center">
        <h2 class="text-5xl font-extrabold mb-4" style="font-family: ${customFont}, ${baseFontStack};">${config.company_name || defaultConfig.company_name}</h2>
        <p class="text-xl mb-8" style="font-family: ${customFont}, ${baseFontStack}; opacity: 0.9;">${config.tagline || defaultConfig.tagline}</p>
        <button class="btn-primary py-3 px-8 text-lg font-semibold rounded-full shadow-lg" 
                onclick="navigate('contact')" 
                style="background-color: ${config.accent_color || defaultConfig.accent_color}; font-family: ${customFont}, ${baseFontStack};">
          Get Started
        </button>
      </div>
    </section>
  `;
}

function renderAboutSection() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';

  return `
    <section id="about" class="py-16 px-4" style="background-color: ${config.background_color || defaultConfig.background_color}; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-bold mb-8 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${config.primary_color || defaultConfig.primary_color};">${config.about_title || defaultConfig.about_title}</h2>
        <div class="text-lg leading-relaxed space-y-4" style="font-family: ${customFont}, ${baseFontStack};">
          <p>Mastersolis Infotech is a leading technology solutions provider specializing in bespoke software development, cloud infrastructure, and data analytics. Our mission is to empower businesses with innovative technology to drive growth and efficiency.</p>
          <p>Founded on the principle of partnership, we work closely with our clients to understand their unique challenges and deliver sustainable, high-impact solutions. We believe in transparency, technical excellence, and fostering a culture of continuous learning.</p>
        </div>
      </div>
    </section>
  `;
}

function renderServicesPage() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  return `
    <section id="services" class="py-16 px-4 min-h-screen" style="background-color: white; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-extrabold mb-12 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">Our Core Services</h2>
        <div class="grid md:grid-cols-3 gap-8">
          ${services.map(service => `
            <div class="card-hover p-6 rounded-xl shadow-lg border border-gray-100" style="font-family: ${customFont}, ${baseFontStack};">
              <span class="text-4xl mb-4 block">${service.icon}</span>
              <h3 class="text-xl font-semibold mb-3" style="color: ${accentColor};">${service.title}</h3>
              <p class="text-gray-600">${service.description}</p>
            </div>
          `).join('')}
        </div>
        <div class="mt-12 text-center">
            <button class="btn-primary py-3 px-8 text-lg font-semibold rounded-full shadow-lg" 
                    onclick="navigate('contact')" 
                    style="background-color: ${accentColor}; color: white; font-family: ${customFont}, ${baseFontStack};">
              Start Your Project
            </button>
        </div>
      </div>
    </section>
  `;
}

function renderProjectsPage() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  return `
    <section id="projects" class="py-16 px-4 min-h-screen" style="background-color: ${config.background_color || defaultConfig.background_color}; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-extrabold mb-12 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">Featured Projects</h2>
        <div class="grid md:grid-cols-2 gap-8">
          ${projects.map(project => `
            <div class="card-hover p-6 rounded-xl shadow-lg bg-white" style="font-family: ${customFont}, ${baseFontStack};">
              <h3 class="text-2xl font-bold mb-3" style="color: ${accentColor};">${project.title}</h3>
              <p class="text-gray-700">${project.description}</p>
              <a href="#" class="mt-4 inline-block text-sm font-semibold" style="color: ${primaryColor};">View Case Study &rarr;</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderCareersPage() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;
  
  const jobApplicationSection = activeJobId ? renderJobApplicationForm(activeJobId) : '';

  return `
    <section id="careers" class="py-16 px-4 min-h-screen" style="background-color: white; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-extrabold mb-12 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">Join Our Team</h2>
        
        ${jobApplicationSection}

        <h3 class="text-3xl font-bold mb-8" style="font-family: ${customFont}, ${baseFontStack};">Open Positions</h3>
        
        <div class="space-y-6">
          ${jobListings.map(job => `
            <div class="p-6 border rounded-xl shadow-sm hover:shadow-md transition duration-300" style="font-family: ${customFont}, ${baseFontStack};">
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="text-xl font-bold" style="color: ${primaryColor};">${job.title}</h4>
                  <p class="text-sm text-gray-500">${job.department} &bull; ${job.location} &bull; ${job.type}</p>
                </div>
                <button class="btn-primary text-white py-2 px-4 rounded-full text-sm font-semibold" 
                        onclick="openJobApplication('${job.id}')"
                        style="background-color: ${accentColor};">
                  Apply for this Position
                </button>
              </div>
              <p class="mt-4 text-gray-700">${job.description}</p>
              <div class="mt-3 flex flex-wrap gap-2">
                ${job.requirements.map(req => `<span class="text-xs font-medium px-3 py-1 bg-gray-100 rounded-full">${req}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderJobApplicationForm(jobId) {
  const job = jobListings.find(j => j.id === jobId);
  if (!job) return '';

  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  return `
    <div id="job-application" class="p-8 mb-12 rounded-xl shadow-2xl border" style="background-color: #fcfcfc;">
      <h3 class="text-3xl font-bold mb-4" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">
        Applying for: ${job.title}
      </h3>
      <form onsubmit="submitJobApplication(event)" style="font-family: ${customFont}, ${baseFontStack};">
        <input type="hidden" id="jobId" value="${jobId}">

        <div class="grid md:grid-cols-2 gap-6 mb-6">
            <label class="block">
                <span class="text-gray-700 font-medium">Full Name</span>
                <input type="text" id="applicantName" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
            </label>
            <label class="block">
                <span class="text-gray-700 font-medium">Email Address</span>
                <input type="email" id="applicantEmail" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
            </label>
            <label class="block">
                <span class="text-gray-700 font-medium">Phone Number</span>
                <input type="tel" id="applicantPhone" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
            </label>
        </div>

        <label class="block mb-6">
          <span class="text-gray-700 font-medium">Resume Content (Paste Text)</span>
          <textarea id="applicantResume" rows="8" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500" placeholder="Paste your resume text here. Keywords will be analyzed against job requirements."></textarea>
        </label>
        
        <div class="flex justify-start space-x-4">
            <button type="submit" class="btn-primary text-white py-3 px-8 rounded-full text-lg font-semibold" 
                    style="background-color: ${accentColor};">
              Submit Application
            </button>
            <button type="button" onclick="closeJobApplication()" class="py-3 px-8 rounded-full text-lg font-semibold border" 
                    style="border-color: ${primaryColor}; color: ${primaryColor};">
              Cancel
            </button>
        </div>
      </form>
    </div>
  `;
}

function renderContactPage() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  return `
    <section id="contact" class="py-16 px-4 min-h-screen" style="background-color: ${config.background_color || defaultConfig.background_color}; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-4xl font-extrabold mb-12 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">${config.contact_title || defaultConfig.contact_title}</h2>
        <div class="bg-white p-8 rounded-xl shadow-2xl">
          <form onsubmit="event.preventDefault(); showToast('Thank you for your message!', 'success');" style="font-family: ${customFont}, ${baseFontStack};">
            <div class="grid md:grid-cols-2 gap-6 mb-6">
                <label class="block">
                    <span class="text-gray-700 font-medium">Your Name</span>
                    <input type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
                </label>
                <label class="block">
                    <span class="text-gray-700 font-medium">Your Email</span>
                    <input type="email" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
                </label>
            </div>
            <label class="block mb-6">
              <span class="text-gray-700 font-medium">Subject</span>
              <input type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
            </label>
            <label class="block mb-6">
              <span class="text-gray-700 font-medium">Message</span>
              <textarea rows="5" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500"></textarea>
            </label>
            
            <button type="submit" class="btn-primary text-white py-3 px-8 rounded-full text-lg font-semibold w-full" 
                    style="background-color: ${accentColor};">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderAdminPage() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;

  const applicationsList = allData.map((app, index) => {
    const job = jobListings.find(j => j.id === app.jobId);
    const jobTitle = job ? job.title : 'Unknown Job';
    const scoreColor = app.score >= 70 ? 'bg-green-500' : app.score >= 40 ? 'bg-yellow-500' : 'bg-red-500';

    return `
      <tr class="border-b hover:bg-gray-50">
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${index + 1}</td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${app.name}</td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${jobTitle}</td>
        <td class="px-6 py-4 whitespace-nowrap text-sm">
          <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${scoreColor} text-white">
            ${app.score}% Match
          </span>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <section id="admin" class="py-16 px-4 min-h-screen" style="background-color: ${config.background_color || defaultConfig.background_color}; color: ${config.text_color || defaultConfig.text_color};">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-extrabold mb-12 text-center" style="font-family: ${customFont}, ${baseFontStack}; color: ${primaryColor};">Admin Panel</h2>
        
        ${isAdmin ? `
          <h3 class="text-2xl font-bold mb-6" style="font-family: ${customFont}, ${baseFontStack};">Recent Job Applications (${allData.length} Total)</h3>
          <div class="overflow-x-auto shadow-lg sm:rounded-lg">
            <table class="min-w-full divide-y divide-gray-200 bg-white">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant Name</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Job</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Match Score</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                ${applicationsList.length > 0 ? applicationsList : `
                  <tr>
                    <td colspan="4" class="px-6 py-12 text-center text-gray-500">No applications found in the database.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
          <div class="mt-8">
            <h3 class="text-2xl font-bold mb-4" style="font-family: ${customFont}, ${baseFontStack};">Configuration</h3>
            ${renderConfigEditor()}
          </div>
        ` : `
          <div class="text-center py-20">
            <p class="text-xl text-gray-600">Please log in to access the Admin Panel.</p>
            <button onclick="loginAdmin()" class="mt-4 btn-primary py-2 px-6 rounded-full font-semibold" 
                    style="background-color: ${primaryColor}; color: white;">
              Admin Login
            </button>
          </div>
        `}
      </div>
    </section>
  `;
}

function renderConfigEditor() {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = 'system-ui, -apple-system, sans-serif';
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const accentColor = config.accent_color || defaultConfig.accent_color;

  const configKeys = Object.keys(defaultConfig);
  
  return `
    <div class="bg-white p-6 rounded-xl shadow-md" style="font-family: ${customFont}, ${baseFontStack};">
      <form id="configForm" onsubmit="event.preventDefault(); applyConfig();">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          ${configKeys.map(key => `
            <label class="block">
              <span class="text-gray-700 text-sm capitalize">${key.replace(/_/g, ' ')}</span>
              <input type="${key.includes('color') ? 'color' : key.includes('font_size') ? 'number' : 'text'}" 
                     name="${key}" 
                     value="${config[key]}" 
                     class="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 focus:border-${primaryColor}-500 focus:ring-1 focus:ring-${primaryColor}-500">
            </label>
          `).join('')}
        </div>
        <button type="submit" class="btn-primary text-white py-2 px-6 rounded-full font-semibold" 
                style="background-color: ${accentColor};">
          Apply Configuration
        </button>
      </form>
    </div>
  `;
}

function applyConfig() {
  const form = document.getElementById('configForm');
  const formData = new FormData(form);
  
  const newConfig = {};
  for (const [key, value] of formData.entries()) {
    newConfig[key] = key === 'font_size' ? parseInt(value) : value;
  }
  
  config = { ...defaultConfig, ...newConfig };
  showToast("Configuration updated! (Local change only)", 'success');
  renderApp();
}


function renderHomePage() {
  return `
    ${renderHeroSection()}
    ${renderAboutSection()}
    ${renderServicesPage()}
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

// Main rendering logic
function renderApp() {
  const appDiv = document.getElementById('app');
  let content = '';

  switch (activePage) {
    case 'home':
      content = renderHomePage();
      break;
    case 'services':
      content = renderServicesPage();
      break;
    case 'projects':
      content = renderProjectsPage();
      break;
    case 'careers':
      content = renderCareersPage();
      break;
    case 'contact':
      content = renderContactPage();
      break;
    case 'admin':
      content = renderAdminPage();
      break;
    default:
      content = renderHomePage();
  }

  appDiv.innerHTML = `
    ${renderNavbar()}
    <main class="flex-grow">
      ${content}
    </main>
    ${renderFooter()}
  `;
}

// Initial call
window.onload = () => {
    // Initial render is synchronous
    renderApp();
};