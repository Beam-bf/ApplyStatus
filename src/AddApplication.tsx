import { useRef } from "react";
import { hasMatchingApplication, type ApplicationDetails } from "./applicationDetails";

export default function AddApplication({
  applications,
  today,
  refreshToday,
  onAdd,
}: {
  applications: readonly ApplicationDetails[];
  today: string;
  refreshToday: () => string;
  onAdd: (details: ApplicationDetails) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);

  function openForm() {
    const date = dateInput.current;
    if (!date) return;
    date.value = refreshToday();
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" className="primary-button" onClick={openForm}>
        + Add application
      </button>
      <dialog
        ref={dialog}
        className="application-modal"
        aria-labelledby="add-title"
        onClose={() => dateInput.current?.form?.reset()}
      >
        <div className="modal-header">
          <h2 id="add-title">Add application</h2>
        </div>
        <form
          method="dialog"
          onSubmit={(event) => {
            const fields = new FormData(event.currentTarget);
            const draft = {
              company: String(fields.get("company")).trim(),
              role: String(fields.get("role")).trim(),
              date: String(fields.get("date")),
            };
            if (
              hasMatchingApplication(applications, draft) &&
              !window.confirm(
                "You already logged this company and job title for this date. Save another application?"
              )
            ) {
              event.preventDefault();
              return;
            }
            onAdd(draft);
          }}
        >
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            required
            pattern=".*\S.*"
            title="Enter a company name"
          />
          <label htmlFor="role">Job title</label>
          <input
            id="role"
            name="role"
            required
            pattern=".*\S.*"
            title="Enter a job title"
          />
          <label htmlFor="date">Date applied</label>
          <input id="date" name="date" type="date" max={today} ref={dateInput} required />
          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => dialog.current?.close()}
            >
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Save application
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
