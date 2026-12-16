import React from "react";
import { type CertificateType } from "./../../types/Certificate";
import { motion } from "framer-motion";

export default function CertificateCard({
  certificate,
}: {
  certificate: CertificateType;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      id="projects-overview"
      className="w-full max-w-2xl bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden flex flex-col md:flex-row transition-all duration-300 hover:shadow-xl"
    >
      <div className="w-full md:w-1/3 bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100 relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500 to-transparent"></div>

        <img
          src={certificate.image}
          alt={`${certificate.aquiredBy} logo`}
          className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-sm relative z-10"
        />
      </div>

      <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
        <div className="flex justify-between items-center mb-3">
          <span className="px-3 py-1 text-[10px] font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 rounded-full">
            {certificate.field}
          </span>
          <span className="text-xs text-gray-400 font-medium">
            {certificate.date}
          </span>
        </div>

        <div className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-2">
            {certificate.name}
          </h3>
          <p className="text-sm text-gray-500">
            Issued by{" "}
            <span className="font-semibold text-gray-700">
              {certificate.aquiredBy}
            </span>
            <span className="mx-1.5 text-gray-300">•</span>
            via{" "}
            <span className="font-semibold text-gray-700">
              {certificate.grantedFrom}
            </span>
          </p>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          {certificate.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
              Verified
            </span>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
              Final Score
            </span>
            <span className="text-lg font-bold text-gray-800 leading-none mt-0.5">
              {certificate.degree}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
