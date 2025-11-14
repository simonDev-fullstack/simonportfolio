import React from "react";
import { 
  Mail, Phone, MapPin, Linkedin, Github, Globe, 
  Code2, Database, Palette, Server 
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-pink-50">
      
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/20 flex items-center justify-center text-5xl md:text-6xl backdrop-blur-sm border-4 border-white/30 shadow-2xl">
              SN
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl mb-3">Simon Ng'ang'a</h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-4 md:mb-6">
                Full Stack Developer
              </p>

              <p className="text-base md:text-lg text-blue-50 mb-4 md:mb-6 max-w-2xl mx-auto md:mx-0">
                Passionate about building modern web applications with clean code and intuitive user experiences.
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start text-sm">
                <div className="flex items-center gap-2 bg-white/10 px-3 md:px-4 py-2 rounded-full backdrop-blur-sm">
                  <Mail className="w-4 h-4" />
                  <span>simonnganga.dev@gmail.com</span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 px-3 md:px-4 py-2 rounded-full backdrop-blur-sm">
                  <Phone className="w-4 h-4" />
                  <span>+254-745-635-805</span>
                </div>

                <div className="flex items-center gap-2 bg-white/10 px-3 md:px-4 py-2 rounded-full backdrop-blur-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Njoro, Nakuru</span>
                </div>
              </div>

              <div className="flex gap-4 mt-6 justify-center md:justify-start">
                <a className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 backdrop-blur-sm shadow-lg">
                  <Linkedin className="w-5 h-5" />
                </a>

                <a className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 backdrop-blur-sm shadow-lg">
                  <Github className="w-5 h-5" />
                </a>

                <a className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110 backdrop-blur-sm shadow-lg">
                  <Globe className="w-5 h-5" />
                </a>
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex gap-4 md:gap-8 py-4 overflow-x-auto">
            <a href="#about" className="text-blue-600 hover:text-pink-600 transition-colors">About</a>
            <a href="#skills" className="text-blue-600 hover:text-pink-600 transition-colors">Skills</a>
            <a href="#projects" className="text-blue-600 hover:text-pink-600 transition-colors">Projects</a>
            <a href="#technologies" className="text-blue-600 hover:text-pink-600 transition-colors">Technologies</a>
            <a href="#education" className="text-blue-600 hover:text-pink-600 transition-colors">Education</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">

        {/* ABOUT */}
        <section id="about" className="mb-12 md:mb-20">
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
            <h2 className="text-3xl md:text-4xl mb-4 md:mb-6 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
              About Me
            </h2>

            <p className="text-neutral-700 text-base md:text-lg leading-relaxed">
              I'm a self-driven developer who loves turning ideas into functional, beautiful web applications. 
              My journey in development has been fueled by curiosity and a passion for problem-solving. 
              I believe in writing clean, maintainable code and constantly learning new technologies to stay ahead in this ever-evolving field.
            </p>
          </div>
        </section>

                {/* Skills Section */}
        <section id="skills" className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl mb-6 md:mb-10 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent text-center">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Frontend */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl shadow-xl p-6 md:p-8 text-white transform hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Code2 className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-xl md:text-2xl">Frontend Development</h3>
              </div>

              <div className="space-y-3">
                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-blue-100 mb-1">Core</p>
                  <p className="text-sm md:text-base">
                    HTML5, CSS3, JavaScript (ES6+), TypeScript
                  </p>
                </div>

                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-blue-100 mb-1">Frameworks & Libraries</p>
                  <p className="text-sm md:text-base">React, Next.js, Vue.js, Tailwind CSS</p>
                </div>

                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-blue-100 mb-1">Tools</p>
                  <p className="text-sm md:text-base">Vite, Webpack, Redux, React Query</p>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-3xl shadow-xl p-6 md:p-8 text-white transform hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Server className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-xl md:text-2xl">Backend Development</h3>
              </div>

              <div className="space-y-3">
                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-pink-100 mb-1">Primary Language</p>
                  <p className="text-sm md:text-base">Python</p>
                </div>

                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-pink-100 mb-1">Frameworks</p>
                  <p className="text-sm md:text-base">Django, FastAPI, Flask</p>
                </div>

                <div className="bg-white/10 rounded-xl p-3">
                  <p className="text-sm text-pink-100 mb-1">Databases</p>
                  <p className="text-sm md:text-base">
                    PostgreSQL, MongoDB, MySQL, Redis
                  </p>
                </div>
              </div>
            </div>

            {/* UI/UX */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 transform hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Palette className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                  UI/UX & Design
                </h3>
              </div>

              <div className="space-y-2 text-neutral-700 text-sm md:text-base">
                <p>• Responsive Design & Mobile-First Approach</p>
                <p>• Figma, Adobe XD</p>
                <p>• Accessibility (WCAG Standards)</p>
                <p>• Animation (Motion, GSAP)</p>
              </div>
            </div>

            {/* DevOps */}
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 transform hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Database className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                  DevOps & Tools
                </h3>
              </div>

              <div className="space-y-2 text-neutral-700 text-sm md:text-base">
                <p>• Git & GitHub</p>
                <p>• Docker, CI/CD</p>
                <p>• AWS, Vercel, Netlify</p>
                <p>• REST APIs, GraphQL</p>
              </div>
            </div>
          </div>
        </section>


<section id="projects" className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl mb-6 md:mb-10 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent text-center">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-40 md:h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
                <Code2 className="w-16 h-16 md:w-20 md:h-20 opacity-50" />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl text-neutral-900 mb-2">Multi-seller E-commerce Platform</h3>
                <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">Next.js</span>
                  <span className="px-2 md:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">Python</span>
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">Postgress</span>
                  <span className="px-2 md:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">Tailwind</span>
                </div>
                <p className="text-neutral-700 mb-4 text-sm md:text-base">
                  Full-stack e-commerce solution with shopping cart, payment integration, user authentication, and admin dashboard. 
                  Features real-time inventory management and order tracking.However,still in development 
                </p>
                <div className="flex gap-3 md:gap-4">
                  <a href="https://unishopy.netlify.app/" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Globe className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-40 md:h-48 bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white">
                <Database className="w-16 h-16 md:w-20 md:h-20 opacity-50" />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl text-neutral-900 mb-2">Job marketplace-easegigs</h3>
                <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">React</span>
                  <span className="px-2 md:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">PostgreSQL</span>
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">Tailwind</span>
                </div>
                <p className="text-neutral-700 mb-4 text-sm md:text-base">
                  This  was  supposed to  post  online  jobs  handpicked and  post adds-it wasn't a great succes but we upgrading 
                </p>
                <div className="flex gap-3 md:gap-4">
                  <a href="https://unishopy.netlify.app/" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Globe className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-40 md:h-48 bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white">
                <Palette className="w-16 h-16 md:w-20 md:h-20 opacity-50" />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl text-neutral-900 mb-2">Kick Print-A Marketplace</h3>
                <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">next.js</span>
                  <span className="px-2 md:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">API Integration</span>
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">Tailwind</span>
                </div>
                <p className="text-neutral-700 mb-4 text-sm md:text-base">
               Full-stack e-commerce solution with shopping cart, payment integration, user authentication, and admin dashboard. Features real-time inventory management and order tracking.
                </p>
                <div className="flex gap-3 md:gap-4">
                  <a href="http://kickprint.netlify.app/" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Globe className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a href="https://github.com/33-66/kickprint" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-40 md:h-48 bg-gradient-to-br from-pink-500 to-blue-500 flex items-center justify-center text-white">
                <Server className="w-16 h-16 md:w-20 md:h-20 opacity-50" />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl text-neutral-900 mb-2">Dev-ken</h3>
                <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
                  <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm">React</span>
                  <span className="px-2 md:px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs md:text-sm">Tailwind</span>
                  {/* <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm"></span> */}
                </div>
                <p className="text-neutral-700 mb-4 text-sm md:text-base">
                  A  very simple portfolio which has;pricing,blog and  an about 
                </p>
                <div className="flex gap-3 md:gap-4">
                  <a href="https://dev-ken.netlify.app/" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Globe className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a href="https://github.com/33-66/devKen" className="flex items-center gap-2 text-blue-600 hover:text-pink-600 transition-colors text-sm md:text-base">
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Technologies Section */}
        <section id="technologies" className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl mb-6 md:mb-10 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent text-center">Technologies I Work With</h2>
          
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
              {['React', 'Next.js', 'Vue.js', 'Python', 'Django', 'FastAPI', 'PostgreSQL', 'TypeScript', 'Tailwind CSS', 'Docker', 'Git', 'AWS', 'MongoDB', 'Flask', 'GraphQL', 'Redis', 'Node.js', 'Vercel'].map((tech, index) => (
                <div 
                  key={tech}
                  className={`p-3 md:p-4 rounded-2xl text-center transform hover:scale-110 transition-all text-sm md:text-base ${
                    index % 2 === 0 
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' 
                      : 'bg-gradient-to-br from-pink-500 to-pink-600 text-white'
                  }`}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl mb-6 md:mb-10 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent text-center">Education</h2>
          
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
              <div>
                <h3 className="text-xl md:text-2xl text-neutral-900">Software Engineering</h3>
                <p className="text-base md:text-lg text-neutral-600">Moringa School</p>
              </div>
              <div className="md:text-right text-neutral-600 text-sm md:text-base">
                <p>2022-2024</p>
                <p>Ngong Road, Nairobi</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-10 md:py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
          <h3 className="text-xl md:text-2xl mb-3">Let's Build Something Amazing!</h3>

          <p className="text-blue-100 mb-4">Always open to new opportunities.</p>

          <a 
            href="mailto:simonnganga.dev@gmail.com"
            className="inline-block bg-white text-blue-600 px-6 py-2 rounded-full hover:bg-blue-50 shadow-lg"
          >
            Get In Touch
          </a>
        </div>
      </footer>

    </div>
  );
}
