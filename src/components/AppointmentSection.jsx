"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Building2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Info,
  AlertCircle,
  RotateCcw,
  UserCheck,
  Stethoscope,
  FileText,
} from "lucide-react";
import MotionSection from "./MotionSection";
import MedicalIcon from "./MedicalIcon";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import { hospitalInfo } from "@/data/hospitalData";
import styles from "./AppointmentSection.module.css";

const PREFERRED_TIMES = [
  "Morning Preference (09:00 AM – 12:00 PM)",
  "Afternoon Preference (12:00 PM – 04:00 PM)",
  "Evening Preference (04:00 PM – 07:30 PM)",
  "Urgent / Earliest Available Guidance",
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function AppointmentSection({
  preselectedDoctorSlug = "",
  preselectedServiceSlug = "",
}) {
  const [step, setStep] = useState(1); // 1: Doctor, 2: Service, 3: Form, 4: Confirmation
  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState("");
  const [selectedServiceSlug, setSelectedServiceSlug] = useState("");

  const [formData, setFormData] = useState({
    patientName: "",
    mobile: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [referenceId, setReferenceId] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Sync external pre-selections (from DoctorCard, ServiceCard, or detail page URLs)
  useEffect(() => {
    if (preselectedDoctorSlug) {
      const doc = doctors.find((d) => d.slug === preselectedDoctorSlug);
      if (doc) {
        setSelectedDoctorSlug(doc.slug);
        setSelectedServiceSlug("");
        setStep(2);
      }
    }
  }, [preselectedDoctorSlug]);

  useEffect(() => {
    if (preselectedServiceSlug) {
      const svc = services.find((s) => s.slug === preselectedServiceSlug);
      if (svc) {
        setSelectedServiceSlug(svc.slug);
        const matchingDoc = doctors.find((d) =>
          d.serviceSlugs.includes(svc.slug)
        );
        if (matchingDoc) {
          setSelectedDoctorSlug(matchingDoc.slug);
          setStep(3);
        } else {
          setStep(1);
        }
      }
    }
  }, [preselectedServiceSlug]);

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.slug === selectedDoctorSlug) || null,
    [selectedDoctorSlug]
  );

  const doctorRelevantServices = useMemo(() => {
    if (!selectedDoctor) return services;
    return services.filter((s) => selectedDoctor.serviceSlugs.includes(s.slug));
  }, [selectedDoctor]);

  const selectedService = useMemo(
    () => services.find((s) => s.slug === selectedServiceSlug) || null,
    [selectedServiceSlug]
  );

  const handleDoctorPick = (slug) => {
    setSelectedDoctorSlug(slug);
    const doc = doctors.find((d) => d.slug === slug);
    if (doc && selectedServiceSlug && !doc.serviceSlugs.includes(selectedServiceSlug)) {
      setSelectedServiceSlug("");
    }
    setStep(2);
  };

  const handleServicePick = (slug) => {
    setSelectedServiceSlug(slug);
    setStep(3);
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.patientName.trim() || formData.patientName.trim().length < 2) {
      newErrors.patientName = "Please enter the patient's full name.";
    }
    const cleanPhone = formData.mobile.replace(/[\s\-+]/g, "");
    if (!/^\d{10,13}$/.test(cleanPhone)) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!selectedDoctorSlug) {
      newErrors.doctor = "Please select a doctor.";
    }
    if (!selectedServiceSlug) {
      newErrors.service = "Please select a treatment or service.";
    }
    if (!formData.preferredDate) {
      newErrors.preferredDate = "Please choose a preferred appointment date.";
    }
    if (!formData.preferredTime) {
      newErrors.preferredTime = "Please choose a preferred time window.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const demoCode = `SKY-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(demoCode);
    setSubmittedNotice(false);
    setStep(4);
  };

  const handleSubmitConfirmation = () => {
    setSubmittedNotice(true);
    const lines = [
      "Hello Sri Kyra Emergency & Trauma Center,",
      "I would like to confirm an appointment:",
      `Reference ID: ${referenceId}`,
      `Patient Name: ${formData.patientName}`,
      `Mobile: ${formData.mobile}`,
      `Email: ${formData.email}`,
      `Doctor: ${selectedDoctor?.name || ""}`,
      `Treatment / Service: ${selectedService?.title || ""}`,
      `Preferred Date: ${formData.preferredDate}`,
      `Preferred Time: ${formData.preferredTime}`,
      formData.message.trim() ? `Notes: ${formData.message.trim()}` : null,
    ].filter(Boolean);

    const phone = hospitalInfo.verifiedPhone
      ? `91${hospitalInfo.verifiedPhone.replace(/\D/g, "")}`
      : "919256725567";
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDoctorSlug("");
    setSelectedServiceSlug("");
    setFormData({
      patientName: "",
      mobile: "",
      email: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
    setErrors({});
    setReferenceId("");
    setSubmittedNotice(false);
  };

  const minDate = getTodayDateString();

  return (
    <MotionSection id="appointment" className="section section-shade-red">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <CalendarCheck size={15} />
            <span>Appointment Booking Preview</span>
          </div>
          <h2 className="section-title">Book an Appointment</h2>
          <p className="section-subtitle">
            Select a doctor, choose a relevant treatment or consultation, and
            prepare your appointment details in three simple steps.
          </p>
        </div>

        {/* Stepper */}
        <div className={styles.stepper} aria-label="Booking progress">
          {[
            { num: 1, label: "Select Doctor", icon: UserCheck },
            { num: 2, label: "Select Service", icon: Stethoscope },
            { num: 3, label: "Patient Details", icon: FileText },
            { num: 4, label: "Confirmation", icon: CheckCircle2 },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = step === item.num;
            const isDone = step > item.num;
            return (
              <div
                key={item.num}
                className={`${styles.stepItem} ${
                  isActive ? styles.stepActive : ""
                } ${isDone ? styles.stepDone : ""}`}
              >
                <span className={styles.stepCircle}>
                  {isDone ? <CheckCircle2 size={16} /> : <Icon size={16} />}
                </span>
                <span className={styles.stepLabel}>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className={styles.bookingShell}>
          {/* STEP 1: Select Doctor */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
                <div className={styles.stepHeader}>
                  <h3>Step 1: Choose a Specialist</h3>
                  <p>
                    Select a doctor below to view their specialty and relevant
                    orthopedic or trauma services.
                  </p>
                </div>

                <div className={styles.doctorGrid}>
                  {doctors.map((doc) => {
                    const isSelected = doc.slug === selectedDoctorSlug;
                    const isExternal = doc.affiliationType === "external";
                    return (
                      <button
                        key={doc.slug}
                        type="button"
                        className={`${styles.selectCard} ${
                          isSelected ? styles.selectCardActive : ""
                        }`}
                        onClick={() => handleDoctorPick(doc.slug)}
                      >
                        <div className={styles.selectCardTop}>
                          <span className={styles.docAvatar}>{doc.initials}</span>
                          <span
                            className={`badge ${
                              isExternal ? "badge-neutral" : "badge-blue"
                            }`}
                          >
                            {isExternal ? "External Hospital" : "Sri Kyra Center"}
                          </span>
                        </div>
                        <div className={styles.selectTitle}>{doc.name}</div>
                        {doc.qualifications && (
                          <div className={styles.selectQual}>
                            {doc.qualifications}
                          </div>
                        )}
                        <div className={styles.selectHospital}>
                          <Building2 size={13} />
                          <span>{doc.hospital}</span>
                        </div>
                        <p className={styles.selectDesc}>
                          {doc.specialtySummary}
                        </p>
                        <span className={styles.selectAction}>
                          Select Specialist <ArrowRight size={14} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Display Selected Doctor Specialty & Select Service */}
            {step === 2 && selectedDoctor && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className={styles.stepNavRow}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft size={15} />
                    <span>Change Doctor</span>
                  </button>
                </div>

                <div className={styles.selectedDoctorSummary}>
                  <div className={styles.docAvatarLg}>
                    {selectedDoctor.initials}
                  </div>
                  <div>
                    <span className="badge badge-blue">Selected Specialist</span>
                    <h3 className={styles.summaryName}>
                      {selectedDoctor.name}
                      {selectedDoctor.qualifications
                        ? ` — ${selectedDoctor.qualifications}`
                        : ""}
                    </h3>
                    <p className={styles.summaryHospital}>
                      <Building2 size={14} />
                      <span>{selectedDoctor.hospital}</span>
                    </p>
                    <p className={styles.summarySpecialty}>
                      <strong>Specialty Focus:</strong>{" "}
                      {selectedDoctor.specialtySummary}
                    </p>
                  </div>
                </div>

                <div className={styles.stepHeader}>
                  <h3>Step 2: Select a Treatment or Service</h3>
                  <p>
                    Relevant services aligned with {selectedDoctor.name}&apos;s
                    listed focus areas:
                  </p>
                </div>

                <div className={styles.serviceGrid}>
                  {doctorRelevantServices.map((svc) => {
                    const isSelected = svc.slug === selectedServiceSlug;
                    return (
                      <button
                        key={svc.slug}
                        type="button"
                        className={`${styles.serviceOption} ${
                          isSelected ? styles.selectCardActive : ""
                        }`}
                        onClick={() => handleServicePick(svc.slug)}
                      >
                        <span className={styles.svcIcon}>
                          <MedicalIcon name={svc.iconName} size={20} />
                        </span>
                        <div className={styles.svcContent}>
                          <strong>{svc.title}</strong>
                          <span>{svc.shortDescription}</span>
                        </div>
                        <ArrowRight size={16} className={styles.svcArrow} />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: Patient Form */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className={styles.stepNavRow}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setStep(2)}
                  >
                    <ArrowLeft size={15} />
                    <span>Back to Services</span>
                  </button>
                </div>

                <div className={styles.stepHeader}>
                  <h3>Step 3: Enter Patient &amp; Preferred Visit Details</h3>
                  <p>
                    Complete the required fields below to preview your
                    appointment summary.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className={styles.form}
                  noValidate
                >
                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label htmlFor="patientName">
                        Patient Name <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="patientName"
                        type="text"
                        placeholder="Enter patient's full name"
                        value={formData.patientName}
                        onChange={(e) =>
                          handleFieldChange("patientName", e.target.value)
                        }
                        className={errors.patientName ? styles.inputError : ""}
                      />
                      {errors.patientName && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.patientName}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="mobile">
                        Mobile Number <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        placeholder="e.g., 9876543210"
                        value={formData.mobile}
                        onChange={(e) =>
                          handleFieldChange("mobile", e.target.value)
                        }
                        className={errors.mobile ? styles.inputError : ""}
                      />
                      {errors.mobile && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.mobile}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="email">
                        Email Address <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="patient@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        className={errors.email ? styles.inputError : ""}
                      />
                      {errors.email && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.email}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="doctorSelect">
                        Select Doctor <span className={styles.req}>*</span>
                      </label>
                      <select
                        id="doctorSelect"
                        value={selectedDoctorSlug}
                        onChange={(e) => {
                          setSelectedDoctorSlug(e.target.value);
                          if (errors.doctor) {
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.doctor;
                              return next;
                            });
                          }
                        }}
                        className={errors.doctor ? styles.inputError : ""}
                      >
                        <option value="">-- Choose a doctor --</option>
                        {doctors.map((doc) => (
                          <option key={doc.slug} value={doc.slug}>
                            {doc.name} ({doc.hospital})
                          </option>
                        ))}
                      </select>
                      {errors.doctor && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.doctor}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="serviceSelect">
                        Select Treatment / Service{" "}
                        <span className={styles.req}>*</span>
                      </label>
                      <select
                        id="serviceSelect"
                        value={selectedServiceSlug}
                        onChange={(e) => {
                          setSelectedServiceSlug(e.target.value);
                          if (errors.service) {
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.service;
                              return next;
                            });
                          }
                        }}
                        className={errors.service ? styles.inputError : ""}
                      >
                        <option value="">-- Choose a service --</option>
                        {services.map((svc) => (
                          <option key={svc.slug} value={svc.slug}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.service}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="preferredDate">
                        Preferred Appointment Date{" "}
                        <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={minDate}
                        value={formData.preferredDate}
                        onChange={(e) =>
                          handleFieldChange("preferredDate", e.target.value)
                        }
                        className={
                          errors.preferredDate ? styles.inputError : ""
                        }
                      />
                      {errors.preferredDate && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.preferredDate}
                        </span>
                      )}
                    </div>

                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="preferredTime">
                        Preferred Time Window{" "}
                        <span className={styles.req}>*</span>
                      </label>
                      <select
                        id="preferredTime"
                        value={formData.preferredTime}
                        onChange={(e) =>
                          handleFieldChange("preferredTime", e.target.value)
                        }
                        className={
                          errors.preferredTime ? styles.inputError : ""
                        }
                      >
                        <option value="">
                          -- Select preferred time (subject to hospital
                          confirmation) --
                        </option>
                        {PREFERRED_TIMES.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <span className={styles.errorText}>
                          <AlertCircle size={13} /> {errors.preferredTime}
                        </span>
                      )}
                    </div>

                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="message">
                        Additional Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        placeholder="Briefly describe symptoms, injury context, or any helpful note..."
                        value={formData.message}
                        onChange={(e) =>
                          handleFieldChange("message", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className={styles.formFooter}>
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                    >
                      <CalendarCheck size={18} />
                      <span>Continue to Confirmation</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 4: Confirmation UI */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={styles.confirmationBox}
              >
                <div className={styles.confirmIcon}>
                  <CheckCircle2 size={36} />
                </div>

                <span className="badge badge-green">
                  Frontend Booking Preview Ready
                </span>
                <h3 className={styles.confirmTitle}>
                  Appointment Details Prepared
                </h3>
                <p className={styles.confirmSub}>
                  Reference Preview ID: <strong>{referenceId}</strong>
                </p>

                <div className={`info-banner info-banner-red ${styles.confirmNotice}`}>
                  <AlertCircle size={18} className={styles.bannerIcon} />
                  <p>
                    <strong>Important Notice:</strong> This is a frontend
                    demonstration only. Your request has{" "}
                    <strong>not been submitted</strong> to Sri Kyra Emergency
                    &amp; Trauma Center or any affiliated hospital. Please
                    contact or visit the respective hospital directly to
                    confirm your appointment.
                  </p>
                </div>

                <div className={styles.summaryTable}>
                  <div className={styles.summaryRow}>
                    <span>Patient Name</span>
                    <strong>{formData.patientName}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Mobile Number</span>
                    <strong>{formData.mobile}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Email Address</span>
                    <strong>{formData.email}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Selected Doctor</span>
                    <strong>
                      {selectedDoctor?.name} ({selectedDoctor?.hospital})
                    </strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Treatment / Service</span>
                    <strong>{selectedService?.title}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Preferred Date</span>
                    <strong>{formData.preferredDate}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Preferred Time</span>
                    <strong>{formData.preferredTime}</strong>
                  </div>
                  {formData.message.trim() && (
                    <div className={styles.summaryRow}>
                      <span>Additional Message</span>
                      <strong>{formData.message}</strong>
                    </div>
                  )}
                </div>

                <div className={styles.confirmActions}>
                  <button
                    type="button"
                    className={`btn btn-lg ${styles.submitConfirmBtn}`}
                    onClick={handleSubmitConfirmation}
                  >
                    <CheckCircle2 size={18} />
                    <span>Submit Confirmation</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                  >
                    <RotateCcw size={16} />
                    <span>Book Another Appointment</span>
                  </button>
                </div>

                {submittedNotice && (
                  <p className={styles.sentHint}>
                    WhatsApp opened with your appointment summary to{" "}
                    <strong>
                      {hospitalInfo.verifiedPhoneDisplay || "+91 92567 25567"}
                    </strong>{" "}
                    — tap Send in WhatsApp to share it directly with the
                    hospital desk.
                  </p>
                )}
              </motion.div>
            )}
        </div>
      </div>
    </MotionSection>
  );
}

