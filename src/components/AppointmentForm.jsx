import { useState, useEffect } from 'react';
import {
  CalendarCheck,
  MessageCircle,
  Copy,
  Check,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { clinicConfig, dentalServices } from '../config/clinicConfig';

/**
 * Validates Pakistani (+92 / 03XX) and US (+1) demo phone numbers.
 */
export function isValidPakistaniPhone(value) {
  const cleaned = value.replace(/[\s\-()]/g, '');
  const pkMobileRegex = /^(\+92|0092|92|0)?3\d{9}$/;
  const pkLandlineRegex = /^(\+92|0092|92|0)?[2-9]\d{8,9}$/;
  const usPhoneRegex = /^(\+1|1)?[2-9]\d{9}$/;
  return pkMobileRegex.test(cleaned) || pkLandlineRegex.test(cleaned) || usPhoneRegex.test(cleaned);
}

export function normalizePakistaniPhone(value) {
  const cleaned = value.replace(/[\s\-()]/g, '');
  if (cleaned.startsWith('+1') && cleaned.length === 12) {
    return cleaned;
  }
  if (cleaned.startsWith('1') && cleaned.length === 11) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith('0092')) {
    return `+92${cleaned.slice(4)}`;
  }
  if (cleaned.startsWith('92') && cleaned.length >= 11) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith('0') && cleaned.length >= 10) {
    return `+92${cleaned.slice(1)}`;
  }
  if (/^3\d{9}$/.test(cleaned)) {
    return `+92${cleaned}`;
  }
  return value.trim();
}

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function AppointmentForm({
  initialService = '',
  compact = false,
  onSubmitRequest,
  onDone,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    service: initialService || dentalServices[0].title,
    preferredDate: '',
    preferredTime: clinicConfig.preferredTimeSlots[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter a Pakistani phone number (e.g., +92 300 1234567).';
    } else if (!isValidPakistaniPhone(formData.phone)) {
      nextErrors.phone =
        'Enter a valid Pakistani number such as +92 300 1234567 or 0300 1234567.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a dental service.';
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please choose your preferred visit date.';
    } else if (formData.preferredDate < getTodayIsoDate()) {
      nextErrors.preferredDate = 'Please select today or a future date.';
    }
    if (!formData.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildWhatsAppMessage = (payload) => {
    const lines = [
      `Assalam-o-Alaikum, I would like to request a dental appointment at ${clinicConfig.clinicName}:`,
      `• Name: ${payload.fullName}`,
      `• Phone: ${payload.normalizedPhone}`,
      `• Service: ${payload.service}`,
      `• Preferred Date: ${payload.preferredDate}`,
      `• Preferred Time: ${payload.preferredTime}`,
    ];
    if (payload.message) {
      lines.push(`• Notes: ${payload.message}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      fullName: formData.fullName.trim(),
      phoneInput: formData.phone.trim(),
      normalizedPhone: normalizePakistaniPhone(formData.phone),
      service: formData.service,
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      message: formData.message.trim(),
      createdAt: new Date().toISOString(),
    };

    // Future API / database integration hook
    if (typeof onSubmitRequest === 'function') {
      onSubmitRequest(payload);
    }

    setSubmittedPayload(payload);
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(submittedPayload));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setCopied(false);
  };

  if (submittedPayload) {
    const waText = encodeURIComponent(buildWhatsAppMessage(submittedPayload));
    const hasWhatsApp = Boolean(clinicConfig.whatsappNumber);
    const waUrl = hasWhatsApp
      ? `https://wa.me/${clinicConfig.whatsappNumber}?text=${waText}`
      : null;

    return (
      <div className="rounded-2xl bg-[#F5F8FA] border border-[#159A9A]/30 p-5 sm:p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-base sm:text-lg font-bold text-[#12304A]">
              Appointment Request Prepared
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#71808D] leading-relaxed">
              Your details have been validated and formatted below. Because no online scheduling
              server is connected yet, this request is not automatically booked — please send it
              via WhatsApp (once configured) or contact the reception desk directly.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl bg-white border border-[#E4EDF1] p-4 text-xs sm:text-sm mb-4">
          <div>
            <dt className="text-[#71808D] text-xs">Patient Name</dt>
            <dd className="font-semibold text-[#12304A]">{submittedPayload.fullName}</dd>
          </div>
          <div>
            <dt className="text-[#71808D] text-xs">Phone (+92)</dt>
            <dd className="font-semibold text-[#12304A]">{submittedPayload.normalizedPhone}</dd>
          </div>
          <div>
            <dt className="text-[#71808D] text-xs">Selected Service</dt>
            <dd className="font-semibold text-[#12304A]">{submittedPayload.service}</dd>
          </div>
          <div>
            <dt className="text-[#71808D] text-xs">Preferred Schedule</dt>
            <dd className="font-semibold text-[#12304A]">
              {submittedPayload.preferredDate} • {submittedPayload.preferredTime}
            </dd>
          </div>
          {submittedPayload.message && (
            <div className="sm:col-span-2">
              <dt className="text-[#71808D] text-xs">Additional Message</dt>
              <dd className="text-[#263746]">{submittedPayload.message}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {hasWhatsApp ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#159A9A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#118282] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleCopySummary}
              className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#159A9A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#118282] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Request Details Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Request Summary</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE6EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#12304A] hover:bg-[#E8F6F3] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Edit Details</span>
          </button>

          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-transparent px-4 py-2.5 text-sm font-medium text-[#71808D] hover:text-[#12304A] cursor-pointer"
            >
              Close
            </button>
          )}
        </div>

        {!hasWhatsApp && (
          <p className="mt-3 text-[11px] sm:text-xs text-[#71808D]">
            WhatsApp submission activates automatically once a clinic +92 WhatsApp number is added
            in <code className="text-[#12304A] font-medium">clinicConfig.js</code>.
          </p>
        )}
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl border bg-white px-3.5 text-sm text-[#263746] placeholder:text-[#71808D]/75 focus:outline-none focus:ring-2 focus:ring-[#159A9A]/30 focus:border-[#159A9A] transition-colors';
  const inputHeight = compact ? 'py-2' : 'py-2.5 sm:py-3';
  const spacing = compact ? 'space-y-3' : 'space-y-4';

  return (
    <form onSubmit={handleSubmit} noValidate className={spacing}>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-3' : 'gap-4'}`}>
        {/* Full Name */}
        <div>
          <label
            htmlFor={compact ? 'modal-fullName' : 'page-fullName'}
            className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
          >
            Full Name <span className="text-[#159A9A]">*</span>
          </label>
          <input
            id={compact ? 'modal-fullName' : 'page-fullName'}
            type="text"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            placeholder="e.g., Ayesha Tariq"
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBase} ${inputHeight} ${
              errors.fullName ? 'border-red-500' : 'border-[#DCE6EC]'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Phone Number (+92) */}
        <div>
          <label
            htmlFor={compact ? 'modal-phone' : 'page-phone'}
            className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
          >
            Phone Number (+92) <span className="text-[#159A9A]">*</span>
          </label>
          <input
            id={compact ? 'modal-phone' : 'page-phone'}
            type="tel"
            inputMode="tel"
            value={formData.phone}
            onChange={handleChange('phone')}
            placeholder="+92 300 1234567"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${inputHeight} ${
              errors.phone ? 'border-red-500' : 'border-[#DCE6EC]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      {/* Dental Service */}
      <div>
        <label
          htmlFor={compact ? 'modal-service' : 'page-service'}
          className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
        >
          Select Dental Service <span className="text-[#159A9A]">*</span>
        </label>
        <select
          id={compact ? 'modal-service' : 'page-service'}
          value={formData.service}
          onChange={handleChange('service')}
          aria-invalid={Boolean(errors.service)}
          className={`${inputBase} ${inputHeight} ${
            errors.service ? 'border-red-500' : 'border-[#DCE6EC]'
          }`}
        >
          <option value="General Consultation">General Consultation</option>
          {dentalServices.map((srv) => (
            <option key={srv.id} value={srv.title}>
              {srv.title}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.service}</span>
          </p>
        )}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-3' : 'gap-4'}`}>
        {/* Preferred Date */}
        <div>
          <label
            htmlFor={compact ? 'modal-date' : 'page-date'}
            className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
          >
            Preferred Date <span className="text-[#159A9A]">*</span>
          </label>
          <input
            id={compact ? 'modal-date' : 'page-date'}
            type="date"
            min={getTodayIsoDate()}
            value={formData.preferredDate}
            onChange={handleChange('preferredDate')}
            aria-invalid={Boolean(errors.preferredDate)}
            className={`${inputBase} ${inputHeight} ${
              errors.preferredDate ? 'border-red-500' : 'border-[#DCE6EC]'
            }`}
          />
          {errors.preferredDate && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor={compact ? 'modal-time' : 'page-time'}
            className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
          >
            Preferred Time <span className="text-[#159A9A]">*</span>
          </label>
          <select
            id={compact ? 'modal-time' : 'page-time'}
            value={formData.preferredTime}
            onChange={handleChange('preferredTime')}
            aria-invalid={Boolean(errors.preferredTime)}
            className={`${inputBase} ${inputHeight} ${
              errors.preferredTime ? 'border-red-500' : 'border-[#DCE6EC]'
            }`}
          >
            {clinicConfig.preferredTimeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredTime}</span>
            </p>
          )}
        </div>
      </div>

      {/* Additional Message */}
      <div>
        <label
          htmlFor={compact ? 'modal-message' : 'page-message'}
          className="block text-xs sm:text-[13px] font-semibold text-[#12304A] mb-1"
        >
          Additional Message <span className="font-normal text-[#71808D]">(Optional)</span>
        </label>
        <textarea
          id={compact ? 'modal-message' : 'page-message'}
          rows={compact ? 2 : 3}
          value={formData.message}
          onChange={handleChange('message')}
          placeholder="Any tooth concern, questions, or scheduling notes..."
          className={`${inputBase} py-2 resize-none border-[#DCE6EC]`}
        />
      </div>

      <button
        type="submit"
        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#159A9A] px-5 ${
          compact ? 'min-h-[44px] py-2.5' : 'min-h-[48px] py-3'
        } text-sm sm:text-[15px] font-semibold text-white shadow-sm shadow-[#159A9A]/25 hover:bg-[#118282] active:scale-[0.99] transition-all cursor-pointer`}
      >
        <CalendarCheck className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
        <span>Request Appointment</span>
      </button>
    </form>
  );
}
