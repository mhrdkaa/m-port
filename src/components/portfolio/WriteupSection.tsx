"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const writeups = [
  {
    title: "Hardcoded Credentials Lead to Internal Data Exposure & a $300 Bounty",
    description:
      "Menemukan kredensial yang di-hardcode dalam aplikasi yang mengakibatkan eksposur data internal. Kerentanan ini memungkinkan akses tidak sah ke sistem internal perusahaan, berujung pada bounty sebesar $300.",
    bounty: "$300",
    severity: "High",
    severityColor: "from-orange-500 to-red-500",
    tags: ["Hardcoded Credentials", "Data Exposure", "Information Disclosure"],
    platform: "Bug Bounty",
    url: "https://medium.com/@mhrdkaa._/a-couples-hunt-hardcoded-credentials-lead-to-internal-data-exposure-a-300-bounty-933db89ac98c",
    gradient: "from-red-500 to-orange-500",
    icon: "solar:key-bold",
  },
  {
    title: "How I Made €200 Bypassing Cross-Portal Access Control",
    description:
      "Mengidentifikasi celah pada access control antar portal yang memungkinkan bypass otorisasi lintas sistem. Eksploitasi ini membuktikan bahwa pengguna dari satu portal dapat mengakses resource di portal lain tanpa izin yang semestinya.",
    bounty: "€200",
    severity: "Medium",
    severityColor: "from-yellow-500 to-orange-500",
    tags: ["Access Control", "Authorization Bypass", "Cross-Portal"],
    platform: "Bug Bounty",
    url: "https://medium.com/@mhrdkaa._/how-i-made-200-bypassing-cross-portal-access-control-209644918546",
    gradient: "from-blue-500 to-cyan-500",
    icon: "solar:shield-keyhole-bold",
  },
];

export default function WriteupSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      x: [-5, 5, -5],
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.section
      id="writeups"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="mb-16 md:mb-24 lg:mb-32 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="absolute top-5 md:top-20 right-2 md:right-16 w-12 sm:w-16 md:w-32 h-12 sm:h-16 md:h-32 bg-gradient-to-br from-red-400/15 md:from-red-400/20 to-orange-400/15 md:to-orange-400/20 rounded-full blur-xl md:blur-4xl"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: "2s" }}
          className="absolute bottom-5 md:bottom-20 left-2 md:left-16 w-16 sm:w-20 md:w-40 h-16 sm:h-20 md:h-40 bg-gradient-to-br from-cyan-400/10 md:from-cyan-400/15 to-blue-400/10 md:to-blue-400/15 rounded-full blur-xl md:blur-2xl"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: "4s" }}
          className="hidden lg:block absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-br from-amber-400/20 to-yellow-400/20 rounded-full blur-xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10"
      >
        {/* Section Header */}
        <SectionHeader
          tagText="Security Research"
          tagIcon="solar:shield-check-bold"
          heading="Bug Bounty Writeups"
          description="Dokumentasi temuan kerentanan keamanan dari program bug bounty yang telah dipublikasikan."
          showUnderline={true}
          centered={true}
        />

        {/* Writeup Cards */}
        <div className="max-w-7xl mx-auto px-3 md:px-4 space-y-8 md:space-y-12 lg:space-y-16">
          {writeups.map((writeup, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group"
            >
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl md:rounded-3xl border border-white/30 dark:border-gray-700/40 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-500 overflow-hidden shadow-lg md:shadow-xl hover:shadow-xl md:hover:shadow-2xl">

                {/* Writeup Header with Gradient */}
                <div className={`relative bg-gradient-to-br ${writeup.gradient} p-4 sm:p-6 md:p-8 lg:p-10`}>
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[length:20px_20px] md:bg-[length:30px_30px]" />
                  </div>

                  {/* Floating security icons - hidden on mobile */}
                  <div className="hidden md:block absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                    {[
                      { icon: "solar:shield-bold", pos: { top: "15%", left: "80%" } },
                      { icon: "solar:lock-bold", pos: { top: "60%", right: "4%" } },
                      { icon: "solar:bug-bold", pos: { bottom: "20%", left: "75%" } },
                      { icon: "solar:key-bold", pos: { top: "25%", right: "15%" } },
                      { icon: "solar:danger-triangle-bold", pos: { bottom: "30%", left: "85%" } },
                      { icon: "solar:eye-bold", pos: { top: "40%", right: "20%" } },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-white text-2xl md:text-3xl"
                        style={item.pos}
                        animate={{
                          y: [0, -8, 0],
                          rotate: [0, 5, 0],
                        }}
                        transition={{
                          duration: 4 + i * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Icon icon={item.icon} width={24} height={24} className="md:w-8 md:h-8" />
                      </motion.div>
                    ))}
                  </div>

                  <div className="relative z-10">
                    {/* Meta Badges */}
                    <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6">
                      <motion.span
                        className="px-2.5 py-1.5 md:px-4 md:py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xs md:text-sm font-semibold flex items-center gap-1 md:gap-2"
                        whileHover={{ scale: 1.05 }}
                      >
                        <Icon icon="solar:medal-ribbons-star-bold" width={14} height={14} className="md:w-4 md:h-4" />
                        {writeup.platform}
                      </motion.span>

                      <motion.span
                        className={`px-2.5 py-1.5 md:px-4 md:py-2 bg-gradient-to-r ${writeup.severityColor} backdrop-blur-sm border border-white/30 rounded-full text-white text-xs md:text-sm font-semibold flex items-center gap-1 md:gap-2`}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Icon icon="solar:danger-triangle-bold" width={12} height={12} className="md:w-4 md:h-4" />
                        {writeup.severity}
                      </motion.span>

                      <motion.span
                        className="px-2.5 py-1.5 md:px-4 md:py-2 bg-green-500/20 backdrop-blur-sm border border-green-400/30 text-green-200 rounded-full text-xs md:text-sm font-bold flex items-center gap-1 md:gap-2"
                        whileHover={{ scale: 1.05 }}
                      >
                        <Icon icon="solar:wallet-money-bold" width={14} height={14} className="md:w-4 md:h-4" />
                        {writeup.bounty}
                      </motion.span>
                    </div>

                    {/* Title & Icon */}
                    <div className="flex items-start gap-4 md:gap-6 mb-4 md:mb-6">
                      <motion.div
                        className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl flex items-center justify-center border border-white/30"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Icon icon={writeup.icon} className="text-white" width={28} height={28} />
                      </motion.div>
                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                          {writeup.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mb-6 md:mb-8">
                      {writeup.description}
                    </p>

                    {/* Read on Medium Button */}
                    <Link
                      href={writeup.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 md:gap-3 px-4 py-2.5 md:px-6 md:py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg md:rounded-xl hover:bg-white/30 transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl active:scale-95"
                    >
                      <Icon icon="ant-design:medium-outlined" width={20} height={20} className="md:w-6 md:h-6" />
                      <span>Read on Medium</span>
                      <Icon icon="solar:arrow-right-up-bold" width={16} height={16} className="md:w-5 md:h-5" />
                    </Link>
                  </div>
                </div>

                {/* Tags Section */}
                <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                  <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                    <div className="p-1.5 md:p-2 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg md:rounded-xl">
                      <Icon icon="solar:tag-bold" className="text-white w-[18px] h-[18px] md:w-6 md:h-6" />
                    </div>
                    <span>Vulnerability Tags</span>
                  </h4>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {writeup.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tagIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: tagIndex * 0.05 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-2.5 py-1.5 md:px-4 md:py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-700 dark:text-gray-300 rounded-lg md:rounded-xl text-xs md:text-sm font-medium border border-gray-200 dark:border-gray-600 hover:shadow-md md:hover:shadow-lg transition-all duration-200"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
