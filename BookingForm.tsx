import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, CalendarDays } from "lucide-react";
import { supabase, type BookingInput } from "../lib/supabase";
import { services, serviceSlugs } from "../data/services";

interface BookingFormProps {
  preselectedService?: string;
}

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

const today = new Date().toISOString().split("T")[0];

export default function BookingForm({ preselectedService }: BookingFormProps) {
  const [form, setForm] = useState<BookingInput>({
    service: preselectedService ?? "",
    appointment_date: "",
    appointment_time: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const allServices = serviceSlugs.flatMap((slug) =>
    services[slug].services.map((s) => `${slug.charAt(0).toUpperCase()}${slug.slice(1)} — ${s.name}`)
  );

  const update = (field: keyof BookingInput, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const { error } = await supabase.from("bookings").insert({
      service: form.service,
      appointment_date: form.appointment_date,
      appointment_time: form.appointment_time,
      name: form.name,
      email: form.email,
      phone: form.phone,
      notes: form.notes || null,
      status: "pending",
    });

    if (error) {
      setStatus("error");
      setErrorMessage(
        "We couldn't submit your request just now. Please try again or call us on +251 91 123 4567."
      );
      return;
    }

    setStatus("success");
  };

  const reset = () => {
    setForm({
      service: "",
      appointment_date: "",
      appointment_time: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
    });
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className="booking-confirm" role="status">
        <div className="booking-confirm__icon">
          <CheckCircle2 size={40} strokeWidth={1.5} />
        </div>
        <h3>Request received</h3>
        <p>
          Thank you, {form.name.split(" ")[0] || "dear guest"}. We've received your
          booking request for <strong>{form.service}</strong> on{" "}
          <strong>{form.appointment_date}</strong> at{" "}
          <strong>{form.appointment_time}</strong>. A confirmation email will
          arrive shortly at {form.email}.
        </p>
        <button className="btn btn--outline" onClick={reset}>
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="booking-form__row">
        <label className="field">
          <span className="field__label">Service</span>
          <select
            className="field__input"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            required
          >
            <option value="" disabled>
              Choose a service
            </option>
            {allServices.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="booking-form__row booking-form__row--split">
        <label className="field">
          <span className="field__label">Date</span>
          <input
            type="date"
            className="field__input"
            min={today}
            value={form.appointment_date}
            onChange={(e) => update("appointment_date", e.target.value)}
            required
          />
        </label>
        <label className="field">
          <span className="field__label">Time</span>
          <select
            className="field__input"
            value={form.appointment_time}
            onChange={(e) => update("appointment_time", e.target.value)}
            required
          >
            <option value="" disabled>
              Select a time
            </option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="booking-form__row booking-form__row--split">
        <label className="field">
          <span className="field__label">Full name</span>
          <input
            type="text"
            className="field__input"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
            placeholder="Jane Doe"
          />
        </label>
        <label className="field">
          <span className="field__label">Phone</span>
          <input
            type="tel"
            className="field__input"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
            placeholder="+251 91 123 4567"
          />
        </label>
      </div>

      <div className="booking-form__row">
        <label className="field">
          <span className="field__label">Email</span>
          <input
            type="email"
            className="field__input"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            required
            placeholder="you@email.com"
          />
        </label>
      </div>

      <div className="booking-form__row">
        <label className="field">
          <span className="field__label">Notes (optional)</span>
          <textarea
            className="field__input field__input--area"
            rows={3}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Inspiration, allergies, occasion details…"
          />
        </label>
      </div>

      {status === "error" && (
        <p className="booking-form__error" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        className="btn btn--primary booking-form__submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="spin" /> Sending
          </>
        ) : (
          <>
            <CalendarDays size={16} /> Request Appointment
          </>
        )}
      </button>
    </form>
  );
}
