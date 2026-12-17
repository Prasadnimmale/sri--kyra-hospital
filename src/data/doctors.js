export const doctors = [
  {
    slug: "dr-t-venkata-bhargav",
    name: "Dr. T. Venkata Bhargav",
    qualifications: "MBBS, MS (Orthopaedics)",
    hospital: "Sri Kyra Emergency & Trauma Center",
    affiliationType: "sri-kyra",
    affiliationBadge: "Sri Kyra Emergency & Trauma Center",
    specialtySummary:
      "Joint replacement, sports injuries, arthroscopy (keyhole surgery), and 24/7 emergency trauma care.",
    focusAreas: [
      "Joint Replacement Surgery",
      "Sports Injuries",
      "Arthroscopy (Keyhole Surgery)",
      "24/7 Emergency Trauma Care",
      "Knee Replacements & Complex Fractures",
    ],
    bio: "Dr. T. Venkata Bhargav (MBBS, MS Orthopaedics) focuses on joint replacement, sports injuries, arthroscopy (keyhole surgery), and 24/7 emergency trauma care at Sri Kyra Emergency & Trauma Center. Patient feedback also highlights his expertise in knee replacements, chronic back pain relief, and complex fracture surgeries.",
    serviceSlugs: [
      "joint-replacement-surgery",
      "knee-surgery",
      "sports-injury-treatment",
      "arthroscopy-keyhole-surgery",
      "emergency-trauma-care",
      "fracture-treatment-surgery",
      "wrist-ankle-fracture-surgery",
      "complex-fracture-management",
      "spine-back-pain-care",
      "orthopedic-consultation",
    ],
    initials: "VB",
    accentTone: "blue",
  },
  {
    slug: "dr-niroopa-karri",
    name: "Dr. Niroopa Karri",
    qualifications: "MBBS, MS (Orthopaedics)",
    hospital: "Sri Kyra Emergency & Trauma Center",
    affiliationType: "sri-kyra",
    affiliationBadge: "Sri Kyra Emergency & Trauma Center",
    specialtySummary:
      "Orthopedic and rheumatology consultation, fractures, meniscus tears, rotator cuff injuries, and spinal conditions.",
    focusAreas: [
      "Orthopedic & Rheumatology Consultation",
      "Fracture Care",
      "Meniscus Tears",
      "Rotator Cuff Injuries",
      "Spinal Conditions",
    ],
    bio: "Dr. Niroopa Karri (MBBS, MS Orthopaedics) provides specialized orthopedic and rheumatology consultation alongside focused care for fractures, meniscus tears, rotator cuff injuries, and spinal conditions at Sri Kyra Emergency & Trauma Center.",
    serviceSlugs: [
      "orthopedic-consultation",
      "fracture-treatment-surgery",
      "meniscus-tear-treatment",
      "rotator-cuff-injury-treatment",
      "spine-back-pain-care",
    ],
    initials: "NK",
    accentTone: "green",
  },
];

export function getDoctorBySlug(slug) {
  return doctors.find((doc) => doc.slug === slug) || null;
}
