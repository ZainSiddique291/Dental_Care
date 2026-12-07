import { useEffect } from 'react';
import { X, CalendarCheck } from 'lucide-react';
import AppointmentForm from './AppointmentForm';

export default function AppointmentModal({ isOpen, onClose, initialService }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#12304A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[94svh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white border border-[#DCE6EC] shadow-2xl p-4 sm:p-6 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 pb-3 mb-3.5 border-b border-[#E6EEF2]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
              <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="appointment-modal-title"
                className="font-heading text-base sm:text-lg font-bold text-[#12304A] leading-tight"
              >
                Book Your Dental Appointment
              </h2>
              <p className="text-xs text-[#71808D]">
                Quick request • Pakistani +92 phone format supported
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment popup"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCE6EC] bg-[#F5F8FA] text-[#12304A] hover:bg-[#E8F6F3] transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <AppointmentForm initialService={initialService} compact onDone={onClose} />
      </div>
    </div>
  );
}
