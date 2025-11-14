import { Zap, Shield, Cpu, Database, Cloud, Boxes } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Zap,
    color: "from-yellow-400 to-orange-500",
    skills: ["Golang (primary)", "Node.js", "Java"],
  },
  {
    title: "Databases & Data",
    icon: Database,
    color: "from-green-400 to-emerald-500",
    skills: ["SQL", "NoSQL", "Elasticsearch", "Redis", "Apache Kafka", "Debezium"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "from-blue-400 to-cyan-500",
    skills: ["Linux", "AWS", "Docker", "Kubernetes", "Terraform", "Argo CD", "Ansible", "CI/CD"],
  },
  {
    title: "Systems & Concepts",
    icon: Boxes,
    color: "from-purple-400 to-pink-500",
    skills: ["Microservices", "gRPC", "DDD", "EDD", "CQRS & Event Sourcing", "Clean Architecture", "Observability"],
  },
];

export function Skills() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-cyan-600 to-purple-600 border-2 md:border-4 border-cyan-400 shadow-lg shadow-cyan-500/50" style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
            }}>
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-2xl md:text-3xl text-white tracking-wider" style={{ fontFamily: 'monospace' }}>SKILL TREE</h2>
            </div>
          </div>
          <p className="text-gray-400 text-sm md:text-lg" style={{ fontFamily: 'monospace' }}>Unlocked Abilities & Technologies</p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group relative bg-slate-800/30 backdrop-blur border-2 md:border-4 border-purple-500/30 p-4 md:p-6 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
                style={{
                  clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)'
                }}
              >
                {/* 8-bit Corner Decorations */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>

                {/* Category Header */}
                <div className="flex items-center gap-2 md:gap-3 mb-4">
                  <div className={`p-2 md:p-3 bg-gradient-to-br ${category.color} shadow-lg border-2 border-white/30`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl text-white" style={{ fontFamily: 'monospace' }}>{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 md:px-3 py-1 bg-slate-700/50 text-cyan-300 text-xs md:text-sm border border-purple-500/30 hover:border-cyan-400 hover:bg-slate-700 transition-colors"
                      style={{ fontFamily: 'monospace' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}