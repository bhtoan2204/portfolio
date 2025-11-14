import hasakiLogo from "../assets/0fc8418a58535966587f412ea089aea074e34425.png";
import avianLogo from "../assets/29c8396936cd87b09669bbf637fb999c0c85daca.png";
import jdiLogo from "../assets/6b48fcc9e0011be53738547ed5a3308144c386cb.png";
import { Trophy, Swords, Shield, BookOpen } from "lucide-react";

const experiences = [
  {
    logo: hasakiLogo,
    company: "Hasaki",
    subtitle: "Ecommerce",
    role: "Backend Developer",
    period: "Apr 2025 – Present",
    level: "EPIC QUEST",
    color: "from-yellow-400 to-orange-500",
    achievements: [
      "Developed and scaled high-concurrency APIs in Golang across order (~20000 orders per day), warranty, marketplace, and payment modules",
      "Implemented CQRS projections (Invoice, OMS) into Elasticsearch using Debezium and Kafka, reducing critical query response times to under 100ms",
      "Adopted event-sourcing in the payment service with snapshotting, reducing replay overhead by 80%",
      "Integrated Open Telemetry and Otel-Exporter for request tracing across microservices",
      "Integrated internal systems with major 3PLs and marketplaces via APIs, implementing Circuit Breaker pattern",
    ],
    learnings: [
      "Mastered Golang for building high-performance, concurrent systems handling large-scale traffic",
      "Understanding of CQRS and Event Sourcing patterns for scalable architecture",
      "Expertise in Kafka and Debezium for real-time data streaming and CDC",
      "Advanced knowledge of Elasticsearch for optimized search and analytics",
      "Proficient in implementing distributed tracing and observability in microservices",
      "Experience with Circuit Breaker pattern for resilient external API integrations",
    ],
  },
  {
    logo: avianLogo,
    company: "Avian Solutions",
    subtitle: "Private Jet Charter",
    role: "Backend Developer",
    period: "Apr 2024 – Mar 2025",
    level: "LEGENDARY",
    color: "from-purple-400 to-pink-500",
    achievements: [
      "Deployed and managed a development environment on EKS (VPC, NAT, Helm) with Karpenter for dynamic node scaling",
      "Integrated CI/CD using Bitbucket Pipelines and managed application deployments with Argo CD",
      "Improved application observability using Jaeger & Open Telemetry",
      "Delivered core aviation modules using NestJS and Golang: Booking Flow, Service Package, Partnership, Aircraft Price Verification, and Calendar",
      "Scaled background tasks efficiently using Bull MQ on Redis and integrated Firebase for real-time messaging",
    ],
    learnings: [
      "Hands-on experience with Kubernetes (EKS) and container orchestration",
      "Proficient in GitOps workflows using Argo CD and Helm for automated deployments",
      "Expertise in AWS services: VPC, NAT Gateway, EKS, and Terraform for infrastructure as code",
      "Advanced knowledge of NestJS framework for building scalable backend applications",
      "Experience with Karpenter for dynamic and cost-effective node scaling",
      "Skills in building real-time systems using Firebase and message queues (Bull MQ)",
    ],
  },
  {
    logo: jdiLogo,
    company: "JDI Tech",
    subtitle: "IT Outsourcing",
    role: "DevOps/Backend Intern",
    period: "Dec 2023 – Mar 2024",
    level: "STARTER",
    color: "from-green-400 to-emerald-500",
    achievements: [
      "Set up CI/CD pipelines, deployed production environments, and contributed backend code for multiple outsource projects",
      "NLS Project (AI/NLP): Contributed APIs using NodeJS, handle EC2 & CloudWatch deployment, Jenkins setup, and Salesforce API integration",
      "CNRST Project (Insurance): Deployed Backend & Frontend (Amplify/EC2) for staging and production",
    ],
    learnings: [
      "Fundamentals of CI/CD pipeline setup and automation",
      "Practical experience with AWS services: EC2, CloudWatch, and Amplify",
      "Knowledge of Jenkins for continuous integration and deployment",
      "Skills in Node.js for building RESTful APIs",
      "Experience with third-party API integrations (Salesforce)",
      "Understanding of staging and production environment management",
    ],
  },
];

export function Experience() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-purple-600 to-pink-600 border-2 md:border-4 border-purple-400 shadow-lg shadow-purple-500/50" style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
            }}>
              <Swords className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-2xl md:text-3xl text-white tracking-wider" style={{ fontFamily: 'monospace' }}>QUEST LOG</h2>
            </div>
          </div>
          <p className="text-gray-400 text-sm md:text-lg" style={{ fontFamily: 'monospace' }}>Career Adventures & Achievements</p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6 md:space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur border-2 md:border-4 border-purple-500/30 overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/30"
              style={{
                clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)'
              }}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              <div className="relative p-4 md:p-6 lg:p-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 mb-4 md:mb-6">
                  {/* Logo */}
                  <div className="flex-shrink-0 mx-auto sm:mx-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-white p-3 md:p-4 border-2 md:border-4 border-purple-500 shadow-lg group-hover:border-cyan-400 transition-colors" style={{
                      clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)'
                    }}>
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2 md:gap-3 mb-2">
                      <div className={`px-2 md:px-3 py-1 bg-gradient-to-r ${exp.color} text-xs text-white tracking-wider border border-white/30`}>
                        {exp.level}
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl text-white mb-1" style={{ fontFamily: 'monospace' }}>{exp.company}</h3>
                    <p className="text-purple-300 mb-2 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>{exp.subtitle}</p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 md:gap-3 text-cyan-400 text-sm md:text-base">
                      <span className="flex items-center gap-2" style={{ fontFamily: 'monospace' }}>
                        <Trophy className="w-4 h-4" />
                        {exp.role}
                      </span>
                      <span className="text-gray-500 hidden sm:inline">•</span>
                      <span style={{ fontFamily: 'monospace' }}>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-cyan-400 flex items-center justify-center sm:justify-start gap-2 mb-4 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>
                    <Shield className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Quest Achievements</span>
                  </h4>
                  <ul className="space-y-2 md:space-y-3">
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li
                        key={achievementIndex}
                        className="flex items-start gap-2 md:gap-3 text-gray-300 text-sm md:text-base"
                      >
                        <span className="flex-shrink-0 w-2 h-2 bg-cyan-400 mt-2"></span>
                        <span className="leading-relaxed" style={{ fontFamily: 'monospace' }}>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learnings */}
                {exp.learnings && exp.learnings.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-purple-500/30">
                    <h4 className="text-purple-400 flex items-center justify-center sm:justify-start gap-2 mb-4 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>
                      <BookOpen className="w-4 h-4 md:w-5 md:h-5" />
                      <span>Skills Learned</span>
                    </h4>
                    <ul className="space-y-2 md:space-y-3">
                      {exp.learnings.map((learning, learningIndex) => (
                        <li
                          key={learningIndex}
                          className="flex items-start gap-2 md:gap-3 text-gray-300 text-sm md:text-base"
                        >
                          <span className="flex-shrink-0 w-2 h-2 bg-purple-400 mt-2 rounded-full"></span>
                          <span className="leading-relaxed" style={{ fontFamily: 'monospace' }}>{learning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 8-bit decorative corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}