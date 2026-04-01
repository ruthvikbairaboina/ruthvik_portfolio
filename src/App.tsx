/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Award, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

const Section = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-16"
  >
    <div className="flex items-center gap-3 mb-8 border-b border-zinc-100 pb-3">
      <div className="p-2 bg-brand-green/5 rounded-lg">
        <Icon className="w-5 h-5 text-brand-green" />
      </div>
      <h2 className="text-lg font-bold tracking-wider text-brand-green uppercase tracking-[0.2em]">{title}</h2>
    </div>
    <div className="space-y-8">
      {children}
    </div>
  </motion.section>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: React.Key }) => (
  <div className={`bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-zinc-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_4px_6px_-2px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen text-zinc-800 font-sans selection:bg-brand-green/10 selection:text-brand-green relative overflow-hidden">
      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Header / Hero */}
      <header className="bg-white/40 backdrop-blur-md border-b border-zinc-100 pt-24 pb-16 px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-extrabold text-zinc-900 tracking-tight mb-4">
              Ruthvik <span className="text-brand-green">Bairaboina</span>
            </h1>
            <p className="text-2xl text-zinc-500 font-medium mb-8 tracking-tight">Graduate Student at UNT</p>
            
            <p className="max-w-3xl text-lg text-zinc-600 leading-relaxed mb-10">
              Master’s student in Computer Science with strong experience in machine learning, backend systems, and full-stack development. Passionate about building scalable AI-powered applications.
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium">
              <a href="mailto:ruthvikbairaboina@gmail.com" className="flex items-center gap-2 text-zinc-500 hover:text-brand-green transition-all duration-200 group">
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" /> ruthvikbairaboina@gmail.com
              </a>
              <a href="tel:4695375995" className="flex items-center gap-2 text-zinc-500 hover:text-brand-green transition-all duration-200 group">
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" /> 469-537-5995
              </a>
              <a href="https://linkedin.com/in/ruthvik-bairaboina-130067317" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 hover:text-brand-green transition-all duration-200 group">
                <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" /> LinkedIn
              </a>
              <a href="https://github.com/ruthvikbairaboina" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 hover:text-brand-green transition-all duration-200 group">
                <Github className="w-4 h-4 group-hover:scale-110 transition-transform" /> GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto py-20 px-8">
        {/* Education */}
        <Section title="Education" icon={GraduationCap}>
          <Card>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-zinc-900">University of North Texas</h3>
                <p className="text-zinc-600 font-medium">Master of Science in Computer Science</p>
              </div>
              <div className="text-right mt-2 md:mt-0">
                <span className="text-sm font-bold bg-brand-green/10 px-4 py-1.5 rounded-full text-brand-green">GPA: 4.00/4.00</span>
                <p className="text-sm text-zinc-400 mt-2 font-medium">August 2024 – Present</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Machine Learning", 
                  "Deep Learning", 
                  "Data Mining", 
                  "Computer Algorithms", 
                  "Big Data and Data Science", 
                  "Fundamentals of Database Systems", 
                  "Software Engineering", 
                  "Software Development for AI"
                ].map(course => (
                  <span key={course} className="text-xs bg-zinc-50 border border-zinc-100 px-3 py-1.5 rounded-lg text-zinc-600 font-medium">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </Section>

        {/* Experience */}
        <Section title="Experience" icon={Briefcase}>
          <Card>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-zinc-900">Software Testing Intern</h3>
                <p className="text-brand-green font-semibold">Cigniti Technologies</p>
              </div>
              <div className="text-right mt-2 md:mt-0">
                <p className="text-sm text-zinc-500 font-medium">Hyderabad, India</p>
                <p className="text-sm text-zinc-400 font-medium">February 2024 – June 2024</p>
              </div>
            </div>
            <ul className="space-y-3 text-zinc-600 leading-relaxed">
              <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Performed functional and regression testing for enterprise-level applications to ensure software reliability and performance.</li>
              <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Designed and executed detailed test cases, identified defects, and documented issues for resolution.</li>
              <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Collaborated with cross-functional development teams to validate bug fixes and improve product quality.</li>
              <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Gained exposure to software quality engineering practices and the Software Development Life Cycle (SDLC).</li>
            </ul>
          </Card>
        </Section>

        {/* Projects */}
        <Section title="Projects" icon={Code2}>
          <div className="grid grid-cols-1 gap-8">
            <Card>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-zinc-900">CF AI Edge Debugger - AI-Powered Log Analysis at the Edge</h3>
                <ExternalLink className="w-5 h-5 text-zinc-300 hover:text-brand-green transition-colors cursor-pointer" />
              </div>
              <p className="text-sm text-brand-green font-bold mb-6 bg-brand-green/5 inline-block px-3 py-1 rounded-md">Cloudflare Workers AI · Llama 3.3 70B · Durable Objects · Hono · JavaScript · Serverless</p>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Deployed an AI log analysis tool on Cloudflare Workers AI using Llama 3.3 70B for real-time root-cause detection.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Leveraged Durable Objects for stateful session management across stateless edge Workers.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Built API routing with Hono framework; achieved globally distributed, low-latency inference with zero server management.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Designed end-to-end with no prior Cloudflare experience — from account setup to live production deployment.</li>
              </ul>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-zinc-900">FinBot – AI Powered Personal Finance Manager</h3>
                <ExternalLink className="w-5 h-5 text-zinc-300 hover:text-brand-green transition-colors cursor-pointer" />
              </div>
              <p className="text-sm text-brand-green font-bold mb-6 bg-brand-green/5 inline-block px-3 py-1 rounded-md">FastAPI, Python, SQLAlchemy, Docker, Pytest, OCR</p>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Engineered a modular full-stack personal finance management system using FastAPI with layered architecture (controllers, services, schemas, models) and async database integration.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Implemented an OCR pipeline to extract structured transaction data from receipt images and developed RESTful APIs for authentication, transactions, dashboards, and financial reporting.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Containerized the backend using Docker and integrated automated testing with Pytest to ensure reliability and CI/CD readiness.</li>
              </ul>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-zinc-900">Fake News Detection System</h3>
                <ExternalLink className="w-5 h-5 text-zinc-300 hover:text-brand-green transition-colors cursor-pointer" />
              </div>
              <p className="text-sm text-brand-green font-bold mb-6 bg-brand-green/5 inline-block px-3 py-1 rounded-md">FastAPI, Python, Scikit-learn</p>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Developed a machine learning system to classify news articles as real or fake using TF-IDF feature extraction and Logistic Regression.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Implemented text preprocessing pipeline including tokenization and stopword removal to enhance model performance.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Built RESTful APIs using FastAPI to accept article input and return prediction results in real time.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Evaluated model performance using accuracy and F1-score metrics on a held-out test dataset.</li>
              </ul>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-zinc-900">Student Housing Property Management System</h3>
                <ExternalLink className="w-5 h-5 text-zinc-300 hover:text-brand-green transition-colors cursor-pointer" />
              </div>
              <p className="text-sm text-brand-green font-bold mb-6 bg-brand-green/5 inline-block px-3 py-1 rounded-md">React, Node.js, Express.js, MySQL, Tailwind CSS</p>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Implemented role-based authentication and multi-user dashboards for Admin, Owner, Tenant, and Employee workflows including tenant management, room allocation, parking assignment, and complaint tracking.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Designed and managed relational data models to handle rental agreements, billing, maintenance requests, and secure data validation across interconnected housing entities.</li>
              </ul>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-zinc-900">HiveScout - AI Automation Intelligence Agent</h3>
                <ExternalLink className="w-5 h-5 text-zinc-300 hover:text-brand-green transition-colors cursor-pointer" />
              </div>
              <p className="text-sm text-brand-green font-bold mb-6 bg-brand-green/5 inline-block px-3 py-1 rounded-md">Exa · Bravo · LiteLLM · OpenHive</p>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Built a 4-node autonomous AI agent that researches any company across the web using Brave and Exa search APIs and generates executive-ready AI automation reports with ROI projections.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Identified $6M+ in annual automation opportunities and 67+ hours/week in time savings for a Y Combinator-backed AI startup.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Discovered and filed a Windows-specific bug in open-source codebase with a cross-platform fix.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="w-5 h-5 mt-0.5 shrink-0 text-brand-green/40" /> Contributed to Aden’s open-source repository (github.com/adenhq/hive).</li>
              </ul>
            </Card>
          </div>
        </Section>

        {/* Skills */}
        <Section title="Technical Skills" icon={Code2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { category: "Languages and Web Technologies", items: "C++, C, Python, JavaScript, TypeScript, HTML, CSS, SQL" },
              { category: "Frameworks and Libraries", items: "FastAPI, Node.js, Express.js, ReactJs, Flask, Hono, SQLAlchemy, Scikit-learn, Pandas, NumPy, Seaborn, Tailwind CSS" },
              { category: "Cloud Computing Platform and Project Management Tools", items: "Cloudflare Workers AI, Durable Objects, Serverless, AWS (EC2, S3, Hive, EMR), DevOps" },
              { category: "Tools", items: "Llama 3.3 70B, Docker, Git, GitHub, Visual Studio Code, Jupyter Notebook, Google Colab, AWS Console, VizHub" }
            ].map((skill, idx) => (
              <Card key={idx} className="p-6">
                <p className="text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mb-2">{skill.category}</p>
                <p className="text-zinc-800 font-semibold leading-relaxed">{skill.items}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section title="Certifications" icon={Award}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Model Context Protocol (MCP): Hands-On with Agentic AI",
              "Machine Learning with Python: Foundations - LinkedIn Learning",
              "Python Essential Training - LinkedIn Learning"
            ].map((cert, idx) => (
              <Card key={idx} className="p-6 flex items-center gap-4 group">
                <div className="p-3 bg-brand-green/5 rounded-xl group-hover:bg-brand-green/10 transition-colors">
                  <Award className="w-6 h-6 text-brand-green" />
                </div>
                <p className="text-zinc-700 font-bold leading-tight">{cert}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Contact Footer */}
        <footer className="mt-32 pt-16 border-t border-zinc-100 text-center">
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-6">Designed & Built by Ruthvik Bairaboina</p>
          <div className="flex justify-center gap-8">
            <a href="mailto:ruthvikbairaboina@gmail.com" className="text-zinc-300 hover:text-brand-green transition-all duration-300 hover:scale-110"><Mail className="w-6 h-6" /></a>
            <a href="https://linkedin.com/in/ruthvik-bairaboina-130067317" className="text-zinc-300 hover:text-brand-green transition-all duration-300 hover:scale-110"><Linkedin className="w-6 h-6" /></a>
            <a href="https://github.com/ruthvikbairaboina" className="text-zinc-300 hover:text-brand-green transition-all duration-300 hover:scale-110"><Github className="w-6 h-6" /></a>
          </div>
        </footer>
      </main>
      </div>
    </div>
  );
}
