"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Award,
  Star,
  CheckCircle,
  BookOpen,
  Building,
  MessageCircle,
  ExternalLink,
  ArrowRight,
  Info,
} from "lucide-react";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 15,
      duration: 0.5,
    },
  },
};

const iconVariants = {
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: { type: "spring", stiffness: 400, damping: 17 },
  },
};

const affiliates = [
  // {
  //   name: "SMS Higher Education Group",
  //   service:
  //     "SMS Higher Education Group (SMS HEG) has extensive experience supporting students who aspire to study in the UK. Collaborating with a wide network of institutions offering diverse courses, the organisation focuses on a student-first approach that shapes its role as a trusted education consultancy.",
  //   logo: "/affiliates/sms.png",
  //   link: "https://smsheg.co.uk/",
  // },
  // {
  //   name: "IEEUK",
  //   service:
  //     "International Education Exchange (IEE) works with leading UK colleges and universities to place the right people in the right opportunities, both locally and internationally. The organisation values openness, with friendly service at its core, and is committed to building strong, effective relationships with all stakeholders and partners. IEE has supported students across Europe in achieving British degrees.",
  //   logo: "/affiliates/icare.png",
  //   link: "https://ieeuk.com/",
  // },
  // {
  //   name: "Medicare",
  //   service:
  //     "Medicare Training delivers accredited, flexible courses for individuals and organisations in health and social care. Through workshops, virtual classrooms, and online learning, the organisation provides engaging, compliant training on topics such as medicine administration, safeguarding, infection control, and equality. With expert tutors and accessible formats, Medicare Training has supported hundreds of learners in gaining essential qualifications.",
  //   logo: "/affiliates/medicare.png",
  //   link: "https://medicaretraining.co.uk/",
  // },
  {
    name: "Care Square",
    service:
      "Care Square is a work placement and employer partner of Watney College, providing healthcare students with practical experience in supported living environments across East London.",
    logo: "/affiliates/caresquare.png",
    link: "https://caresquare.org.uk/",
  }, {
    name: "ICare Resource",
    service:
      "ICare Resource Limited delivers trusted homecare and supported living services, promoting independence, dignity, and personalised care across the UK.",
    logo: "/affiliates/icaresourceltd.png",
    link: "https://icareresourceltd.com/",
  },
  {
    name: "Caremax Support Services Ltd",
    service:
      "Caremax Support Services Ltd provides specialist residential and supported living services for individuals with autism, epilepsy, mental health needs, and learning disabilities. ",
    logo: "/affiliates/caremax_caring.png",
    link: "https://caremaxsupport.co.uk/",
  },
  {
    name: "Medicare Link",
    service:
      "Medicare Link is a London-based care provider delivering person-centred domiciliary and live-in care services to older adults and individuals with diverse support needs. The organisation offers tailored care plans, trained and vetted carers, and flexible 24/7 support to promote independence, dignity, and overall wellbeing in clients’ own homes.",
    logo: "/affiliates/medicare-link.png",
    link: "https://medicarelink.co.uk/",
  },
  {
    name: "Everycare Romford",
    service:
      "We believe that the elders in any society are the most precious members of our community. They have endured world wars and have the most life experiences that we can only learn from, hence they should be given the respect they deserve, with a person-centered approach that focuses on the individual and their own distinctive personality.",
    logo: "/affiliates/everycare.png",
    link: "https://everycare.co.uk/romford/",
  },
 
  {
    name: "Elizabeth Court Rest Home",
    service:
      "Elizabeth Court Rest Home (ECRH) is a residential care facility located in Bexhill-on-Sea, East Sussex. It provides personalized care for seniors, ranging from standard residential support to specialized dementia and end-of-life care.",
    logo: "/affiliates/ECRH.png",
    link: "https://ecrh.co.uk/",
  },
];
 export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-20 bg-ocean-breeze overflow-hidden">
          <div className="absolute right-[322px] top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-180 z-10"></div>
          <div className="absolute left-[322px] top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-0  z-10"></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <Users className="w-16 h-16 text-watney-blue-primary mx-auto mb-6" />
            <div className="mb-6">

            <h1 className="text-5xl md:text-6xl font-black mb-2 text-black">
              Building Futures Together with{" "}
            </h1>
              <span className="text-watney-blue-primary text-5xl md:text-6xl font-black ">Watney College</span>
            </div>
            <p className="text-lg text-black leading-relaxed mx-auto">
              Partner with us to bridge education and industry. As a valued
              employer or partner, you’ll help shape the next generation of
              skilled professionals through collaboration, internships, and
              real-world learning experiences.
            </p>
          </div>
        </section>

        <section id="affiliates" className="py-20 bg-gray-50 relative">
          <div className="absolute right-[322px] top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-180 z-10"></div>
          <div className="absolute left-[322px] top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-0  z-10"></div>
          <div className="container mx-auto px-4">
            <motion.div
              className=" mx-auto text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Trusted Partners in{" "}
                <span className="text-gradient-watney">
                  Education & Healthcare
                </span>
              </h2>
              <p className="text-lg text-black leading-relaxed">
                Watney College collaborates with leading organizations to
                provide comprehensive support to our students.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 z-50">
              {affiliates.map((affiliate, index) => (
                <motion.div
                  key={affiliate.name}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex z-50"
                >
                  <div className="w-full">
                    <div className="bg-white hover:shadow-md rounded-xl p-6 cursor-pointer transition-all h-full flex flex-col items-center text-center">
                      {/* Logo */}
                      <div
                        className={`${
                          affiliate.name === "SMS Higher Education Group" ||
                          affiliate.name === "Medicare Link"
                            ? "w-40 h-28"
                            : "w-32 h-24"
                        } mb-4 relative flex items-center justify-center`}
                      >
                        <Image
                          src={affiliate.logo}
                          alt={`${affiliate.name} logo`}
                          fill
                          className="object-contain"
                        />
                      </div>

                      {/* Service */}
                      <p className="text-black text-justify mb-4 flex-grow">
                        {affiliate.service}
                      </p>

                      {/* Learn More Button */}
                      <Button asChild className="">
                        <a
                          href={affiliate.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          Read More
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 bg-soft-sky">
          {/* Background Patterns */}
          <div className="absolute left-72 top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none z-0"></div>
          <div className="absolute right-72 top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-180 z-0"></div>

          <div className="container mx-auto px-4 text-center relative z-10">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
              Partner With{" "}
              <span className="text-gradient-watney">Watney College</span>
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-black mb-8 max-w-3xl mx-auto px-2">
              If your organisation would like to offer work placements,
              co-deliver training, or recruit Watney College graduates, we’d
              love to collaborate with you.
            </p>

            {/* Contact Info */}
            <div className="mb-8 space-y-2 text-black text-sm sm:text-base">
              <p>
                📧{" "}
                <a
                  href="mailto:info@watneycollege.co.uk"
                  className="text-primary font-medium underline"
                >
                  info@watneycollege.co.uk
                </a>
              </p>
              <p>
                📞{" "}
                <a
                  href="tel:+442080046463"
                  className="text-primary font-medium underline"
                >
                  +44 (0)20 8004 6463
                </a>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="btn-watney-primary w-full sm:w-auto flex items-center justify-center"
                >
                  Partner With Us
                </Button>
              </Link>

              <Link href="/courses" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="btn-outline-watney w-full sm:w-auto flex items-center justify-center"
                >
                  Explore Courses
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {/* <section className="py-20 bg-soft-sky text-white text-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl text-black font-bold mb-6">
                Become an Affiliate Today!
              </h2>
              <p className="text-xl mb-8 text-black  ">
                Partner with Watney College to reach a growing community of
                students and professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
                <Button
                  size="lg"
                  variant="outline"
                  className="btn-outline-watney text-primary hover:bg-primary hover:text-white"
                  asChild
                >
                  <Link href="/contact">
                    Contact Us <Info className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section> */}
      </div>
    </div>
  );
}
