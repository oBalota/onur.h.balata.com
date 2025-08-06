import React, { useEffect, useState } from 'react';
import { Mail, Phone, Download, Github, Linkedin, MapPin, Calendar, Building, GraduationCap, Code, Languages, ChevronDown } from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'education', 'skills'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl">Onur Hakan Balata</div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'experience', label: 'Experience' },
                { id: 'education', label: 'Education' },
                { id: 'skills', label: 'Skills' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-300 hover:text-gray-600 ${
                    activeSection === item.id ? 'text-black font-semibold' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className={`text-center transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Profile Photo */}
          <div className="mb-8 relative">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-black shadow-2xl transform transition-transform duration-500 hover:scale-105">
              <img 
                src="/src/assets/onurbbb (1).png" 
                alt="Onur Hakan Balata"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 w-48 h-48 mx-auto rounded-full border-4 border-transparent animate-pulse"></div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            Onur Hakan Balata
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Computer Programming Student | Sales Consultant | Problem Solver
          </p>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-12">
            <a 
              href="tel:+905061370241" 
              className="flex items-center space-x-2 text-gray-700 hover:text-black transition-colors duration-300 group"
            >
              <Phone className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>+90 506 137 0241</span>
            </a>
            <a 
              href="mailto:balataonur@gmail.com" 
              className="flex items-center space-x-2 text-gray-700 hover:text-black transition-colors duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>balataonur@gmail.com</span>
            </a>
            <div className="flex items-center space-x-2 text-gray-700">
              <MapPin className="w-5 h-5" />
              <span>Istanbul, Turkey</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            <a 
              href="#" 
              className="p-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="#" 
              className="p-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-gray-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
          <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
            <p className="text-lg leading-relaxed text-gray-700">
              My name is Onur Hakan Balata. I am 24 years old and was born and raised in Istanbul. 
              I am currently studying Computer Programming at Istanbul University. Alongside my academic journey, 
              I have gained several years of professional experience as a Sales Consultant, developing strong 
              communication skills and a customer-focused mindset. This unique combination of technical education 
              and sales experience has shaped me into a well-rounded problem solver who can bridge the gap between 
              technical solutions and business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Experience</h2>
          <div className="space-y-8">
            {[
              {
                company: "Storks Diamond",
                period: "Mar 2025 - Present",
                role: "Sales Consultant",
                current: true
              },
              {
                company: "adL",
                period: "Oct 2023 - Mar 2025",
                role: "Sales Consultant"
              },
              {
                company: "Testinium",
                period: "Jul 2023 - Aug 2023",
                role: "Software Testing Intern"
              },
              {
                company: "Mango",
                period: "Jul 2022 - May 2023",
                role: "Sales Consultant"
              }
            ].map((job, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-black transform transition-all duration-500 hover:shadow-xl hover:translate-x-2"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                  <div>
                    <h3 className="text-xl font-bold flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      {job.company}
                      {job.current && (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Current
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-600 mt-1">{job.role}</p>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2 md:mt-0">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{job.period}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Education</h2>
          <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
            <div className="flex items-center mb-4">
              <GraduationCap className="w-8 h-8 mr-4 text-black" />
              <div>
                <h3 className="text-2xl font-bold">Istanbul University</h3>
                <p className="text-gray-600">Computer Programming</p>
                <p className="text-gray-500">Current Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Skills & Languages</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
              <div className="flex items-center mb-6">
                <Code className="w-6 h-6 mr-3 text-black" />
                <h3 className="text-xl font-bold">Technical Skills</h3>
              </div>
              <div className="space-y-4">
                {[
                  { skill: "Algorithms and Data Structures", level: 85 },
                  { skill: "Java", level: 80 },
                  { skill: "C#", level: 75 },
                  { skill: "Selenium Test Automation", level: 70 }
                ].map((item, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{item.skill}</span>
                      <span className="text-gray-500">{item.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-black h-2 rounded-full transition-all duration-1000 group-hover:bg-gray-700"
                        style={{ width: `${item.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white p-8 rounded-lg shadow-lg transform transition-all duration-500 hover:shadow-xl">
              <div className="flex items-center mb-6">
                <Languages className="w-6 h-6 mr-3 text-black" />
                <h3 className="text-xl font-bold">Languages</h3>
              </div>
              <div className="space-y-4">
                {[
                  { language: "Turkish", level: "Native", percentage: 100 },
                  { language: "English", level: "Fluent", percentage: 90 },
                  { language: "Russian", level: "Beginner", percentage: 30 }
                ].map((item, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{item.language}</span>
                      <span className="text-gray-500">{item.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-black h-2 rounded-full transition-all duration-1000 group-hover:bg-gray-700"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105 flex items-center mx-auto">
              <Download className="w-5 h-5 mr-2" />
              Download CV
            </button>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400">
              © 2025 Onur Hakan Balata. All rights reserved.
            </p>
            <p className="text-gray-500 mt-2">
              Designed with passion and attention to detail.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;