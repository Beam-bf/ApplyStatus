import { useRef } from "react";

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

type ApplicationDetails = { company: string; role: string; date: string };

export default function AddApplication({
  onAdd,
}: {
  onAdd: (details: ApplicationDetails) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);

  function openForm() {
    const date = dateInput.current;
    if (!date) return;
    date.max = localToday();
    date.value = date.max;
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
            onAdd({
              company: String(fields.get("company")).trim(),
              role: String(fields.get("role")).trim(),
              date: String(fields.get("date")),
            });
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
          <input id="date" name="date" type="date" ref={dateInput} required />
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
