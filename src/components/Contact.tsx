import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  MessageCircle,
  Facebook,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Ho Chi Minh City, Vietnam",
    color: "from-red-400 to-pink-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+84 971308623",
    href: "tel:+84971308623",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: Mail,
    label: "Email",
    value: "banhhaotoan2002@gmail.com",
    href: "mailto:banhhaotoan2002@gmail.com",
    color: "from-blue-400 to-cyan-500",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/bhtoan2204",
    href: "https://linkedin.com/in/bhtoan2204",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/bhtoan2204",
    href: "https://github.com/bhtoan2204",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "facebook.com/bhtoan2204",
    href: "https://facebook.com/banhhaotoan/",
    color: "from-blue-500 to-blue-600",
  }
];

export function Contact() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-4">
            <div
              className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-cyan-600 to-blue-600 border-2 md:border-4 border-cyan-400 shadow-lg shadow-cyan-500/50"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)",
              }}
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2
                className="text-2xl md:text-3xl text-white tracking-wider"
                style={{ fontFamily: "monospace" }}
              >
                CONNECT
              </h2>
            </div>
          </div>
          <p
            className="text-gray-400 text-sm md:text-lg"
            style={{ fontFamily: "monospace" }}
          >
            Let's team up for the next quest!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-12">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            const content = (
              <>
                <div
                  className={`p-2 md:p-3 bg-gradient-to-br ${contact.color} shadow-lg border-2 border-white/30`}
                >
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div
                    className="text-xs md:text-sm text-gray-400 mb-1"
                    style={{ fontFamily: "monospace" }}
                  >
                    {contact.label}
                  </div>
                  <div
                    className="text-white text-sm md:text-base break-all"
                    style={{ fontFamily: "monospace" }}
                  >
                    {contact.value}
                  </div>
                </div>
              </>
            );

            return contact.href ? (
              <a
                key={index}
                href={contact.href}
                target={
                  contact.href.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  contact.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-3 md:gap-4 bg-slate-800/50 backdrop-blur border-2 border-purple-500/30 p-3 md:p-4 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 group"
                style={{
                  clipPath:
                    "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                {content}
              </a>
            ) : (
              <div
                key={index}
                className="flex items-center gap-3 md:gap-4 bg-slate-800/50 backdrop-blur border-2 border-purple-500/30 p-3 md:p-4"
                style={{
                  clipPath:
                    "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
                }}
              >
                {content}
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div
            className="inline-block p-6 md:p-8 bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 md:border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20"
            style={{
              clipPath:
                "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)",
            }}
          >
            <p
              className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-4"
              style={{ fontFamily: "monospace" }}
            >
              Ready to join forces?
            </p>
            <p
              className="text-gray-300 text-sm md:text-base mb-6"
              style={{ fontFamily: "monospace" }}
            >
              Looking for challenging projects and opportunities
              to grow as a Solution Architect
            </p>
            <a
              href="mailto:banhhaotoan2002@gmail.com"
              className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 hover:scale-105 border-2 border-white/30 text-sm md:text-base"
              style={{
                clipPath:
                  "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
              }}
            >
              <Mail className="w-4 h-4 md:w-5 md:h-5" />
              <span
                className="tracking-wider"
                style={{ fontFamily: "monospace" }}
              >
                START A CONVERSATION
              </span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-gray-500 text-sm md:text-base">
            <div className="w-2 h-2 bg-green-400 animate-pulse"></div>
            <span style={{ fontFamily: "monospace" }}>
              Currently Online & Available
            </span>
          </div>
          <p
            className="text-gray-600 mt-4 text-xs md:text-sm"
            style={{ fontFamily: "monospace" }}
          >
            © 2025 Banh Hao Toan. Crafted with passion & code.
          </p>
        </div>
      </div>
    </section>
  );
}