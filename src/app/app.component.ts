import { Component } from '@angular/core';

interface Skill {
  name: string;
  icon: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface Experience {
  title: string;
  company: string;
  period: string;
  technologies: string[];
  projects: { name: string; description: string }[];
  type: 'current' | 'past' | 'internship';
}

interface Achievement {
  icon: string;
  label: string;
  description: string;
}

interface Project {
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  liveDemo?: string;
  github?: string;
  featured: boolean;
}


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css', './about-skills-styles.css', './experience-styles.css']
})
export class AppComponent {
  profileName = 'Rohini';
  profileTitle = 'Software Developer';
  profileDescription = 'Building scalable web & mobile applications with 3.5 years of professional experience in Healthcare, Banking, and E-commerce domains.';
  profileImage = 'assets/profile.png';

  yearsExperience = '3.5+';
  projectsCompleted = '10+';
  industriesServed = 3;

  isDarkMode = false;

  frontendSkills: Skill[] = [
    { name: 'Angular', icon: '🅰️', level: 'Advanced' },
    { name: 'Ionic', icon: '⚡', level: 'Advanced' },
    { name: 'TypeScript', icon: 'TS', level: 'Advanced' },
    { name: 'Bootstrap', icon: '🅱️', level: 'Advanced' },
    { name: 'HTML5', icon: '🌐', level: 'Advanced' },
    { name: 'CSS3', icon: '🎨', level: 'Advanced' },
    { name: 'SCSS', icon: '💅', level: 'Advanced' },
    { name: 'Material UI', icon: '🎯', level: 'Advanced' }
  ];

  tools: Skill[] = [
    { name: 'VS Code', icon: '💻', level: 'Advanced' },
    { name: 'Git', icon: '🔀', level: 'Advanced' },
    { name: 'Jira', icon: '📋', level: 'Advanced' },
    { name: 'Postman', icon: '📮', level: 'Advanced' }
  ];

  proficiencies = [
    { name: 'Problem Solver', level: 95, color: '#3B82F6' },
    { name: 'Team Player', level: 90, color: '#10B981' },
    { name: 'Agile Expert', level: 85, color: '#F59E0B' },
    { name: 'Fast Learner', level: 88, color: '#EF4444' }
  ];

  responsibilities = [
    'Architected and developed responsive Angular & Ionic applications with reusable components',
    'Integrated RESTful APIs with secure JWT authentication and role-based access control',
    'Performed debugging, CI testing, and performance optimization for Agile/Scrum environment',
    'Implemented CI/CD pipelines using Git, GitLab, and Bitbucket for seamless deployments'
  ];

  experiences: Experience[] = [
    {
      title: 'Angular & Ionic Developer',
      company: 'Image Online Pvt Ltd',
      period: 'June 2023 - Present',
      type: 'current',
      technologies: ['Angular', 'Ionic', 'TypeScript', 'REST API', 'JWT', 'ChatLp'],
      projects: [
        {
          name: 'DearDoc - Clinic Management',
          description: 'Appointment scheduling, patient records, billing, secure auth integration.'
        },
        {
          name: 'Patient Management Dashboard',
          description: 'Designed charts (bar/pie/line, filters, tooltips for data visualization.'
        },
        {
          name: 'SSP GPASS - Banking Dashboard',
          description: 'JWT auth, RBAC, route guards, secure APIs implementation.'
        }
      ]
    },
    {
      title: 'Software Developer',
      company: 'Informatix IT Solutions',
      period: 'July 2022 - June 2023',
      type: 'past',
      technologies: ['Ionic', 'JavaScript', 'REST API', 'SCSS'],
      projects: [
        {
          name: 'iBuy/Move Hybrid App',
          description: 'Vendor, teleporter, delivery management system using REST APIs + Ionic UI.'
        }
      ]
    },
    {
      title: 'Java Intern',
      company: 'Vibrant Mind Technologies',
      period: 'Internship',
      type: 'internship',
      technologies: ['Java', 'OOP'],
      projects: [
        {
          name: 'Core Java Concepts',
          description: 'Learned basics of Java, OOP concepts, and provided backend support for ongoing projects.'
        }
      ]
    }
  ];

  achievements: Achievement[] = [
    {
      icon: '🚀',
      label: 'Led development of 4+ enterprise applications',
      description: 'Led development of 4+ enterprise applications'
    },
    {
      icon: '🔐',
      label: 'Implemented secure JWT authentication systems',
      description: 'Implemented secure JWT authentication systems'
    },
    {
      icon: '⚡',
      label: 'Optimized app performance by 40%',
      description: 'Optimized app performance by 40%'
    },
    {
      icon: '👨‍🏫',
      label: 'Mentored junior developers in best practices',
      description: 'Mentored junior developers in best practices'
    }
  ];

  industries = [
    { name: 'Healthcare', icon: '🏥' },
    { name: 'Banking & Finance', icon: '🏦' },
    { name: 'E-Commerce', icon: '🛒' }
  ];

  featuredProjects: Project[] = [
    {
      id: 'deardoc',
      name: 'DearDoc',
      subtitle: 'Clinic Management System',
      description: 'Comprehensive healthcare platform featuring appointment scheduling, patient record management, billing and secure authentication integration with modern Angular architecture and real-time data synchronization.',
      image: 'assets/deardoc.png',
      technologies: ['Angular', 'Ionic', 'REST API', 'JWT'],
      category: 'Healthcare',
      featured: true
    },
    {
      id: 'ssp-gpass',
      name: 'ISG-GRASS',
      subtitle: 'Banking Dashboard Platform',
      description: 'Secure banking dashboard with enterprise-grade JWT authentication, role-based access control (RBAC), route guards, and encrypted API communications. Optimized for financial data handling and compliance.',
      image: 'assets/banking.png',
      technologies: ['Angular', 'JWT', 'RBAC', 'Security'],
      category: 'Banking',
      featured: true
    },
    {
      id: 'seamless-bazaar',
      name: 'Stainless Bazaar',
      subtitle: 'E-Commerce Platform',
      description: 'E-commerce platform with advanced product filtering and responsive design. Product listing, filters, responsive UI design.',
      image: 'assets/bazaar.png',
      technologies: ['Angular', 'SCSS'],
      category: 'Portfolio',
      featured: true
    },
    {
      id: 'ibuy-move',
      name: '1Pay1Move',
      subtitle: 'Hybrid App',
      description: 'Hybrid app for vendor and transporter delivery management.',
      image: 'assets/bazaar.png',
      technologies: ['Ionic', 'API'],
      category: 'Logistics',
      featured: true
    },
    {
      id: 'patient-dashboard',
      name: 'Patient Dashboard',
      subtitle: 'Analytics Dashboard',
      description: 'Analytics dashboard with interactive charts and data visualization.',
      image: 'assets/deardoc.png',
      technologies: ['Ionic', 'Chart.js'],
      category: 'Dashboard',
      featured: true
    },
    {
      id: 'inventory-system',
      name: 'Inventory Manager',
      subtitle: 'Stock Management System',
      description: 'Real-time inventory tracking system with automated alerts, stock level monitoring, and comprehensive reporting features.',
      image: 'assets/deardoc.png',
      technologies: ['Angular', 'TypeScript', 'REST API'],
      category: 'Portfolio',
      featured: true
    }
  ];

  contactInfo = {
    email: 'rchilloharkar@gmail.com',
    phone: '+91 9075148186',
    location: 'Ghansoli, New Mumbai',
    linkedin: 'Connect with me'
  };

  contactForm = {
    name: '',
    email: '',
    goal: '',
    message: ''
  };


  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode');
  }

  downloadResume(): void {
    // Implement resume download logic
    alert('Resume download will be implemented');
  }

  contactMe(): void {
    // Implement contact form or mailto
    window.location.href = 'mailto:rohini@example.com';
  }

  sendMessage(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      console.log('Sending message:', this.contactForm);
      alert('Thank you for your message! I will get back to you soon.');
      // Reset form
      this.contactForm = { name: '', email: '', goal: '', message: '' };
    } else {
      alert('Please fill in all required fields.');
    }
  }

  viewProject(projectId: string): void {
    console.log('Viewing project:', projectId);
    alert('Project demo will be available soon!');
  }

  get filteredProjects(): Project[] {
    return this.featuredProjects.filter(p => p.featured);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
