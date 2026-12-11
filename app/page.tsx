import styles from "./page.module.css";

type Note = {
  id: string;
  title: string;
  body: string;
  created_at: string;
};

const mockNotes: Note[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    title: "Project kickoff",
    body: "Define the MVP and agree on team responsibilities.",
    created_at: "2026-12-11T06:00:00Z",
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    title: "Development setup",
    body: "Prepare a consistent local development environment.",
    created_at: "2026-12-10T09:00:00Z",
  },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>Tiny Notes</h1>
          <p>A simple place for your notes.</p>
        </header>

        <section className={styles.panel}>
          <h2>Create a note</h2>

          <p className={styles.notice}>
            Static preview — note actions are not enabled yet.
          </p>

          <form className={styles.form}>
            <fieldset disabled className={styles.fields}>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Note title"
                maxLength={100}
                required
              />

              <label htmlFor="body">Body</label>
              <textarea
                id="body"
                name="body"
                placeholder="Write your note..."
                maxLength={1000}
                rows={4}
              />

              <button type="button" className={styles.primaryButton}>
                Add note
              </button>
            </fieldset>
          </form>
        </section>

        <section className={styles.notesSection}>
          <div className={styles.sectionHeader}>
            <h2>Your notes</h2>
            <span>{mockNotes.length} notes</span>
          </div>

          <ul className={styles.notesList}>
            {mockNotes.map((note) => (
              <li key={note.id} className={styles.noteCard}>
                <article>
                  <h3>{note.title}</h3>
                  <p className={styles.noteBody}>{note.body}</p>

                  <footer className={styles.noteFooter}>
                    <time dateTime={note.created_at}>
                      {dateFormatter.format(new Date(note.created_at))} UTC
                    </time>

                    <div className={styles.actions}>
                      <button type="button" disabled>
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        disabled
                      >
                        Delete
                      </button>
                    </div>
                  </footer>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
