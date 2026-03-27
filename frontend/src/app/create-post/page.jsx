import Link from "next/link";

export default function CreatePostPage() {
  return (
    <main className="workspace-shell">
      <aside className="workspace-sidebar">
        <h2>ZapConnect</h2>
        <p>Employee Community</p>
        <nav>
          <Link href="/dashboard">Home</Link>
          <Link href="/create-post">Create</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/post-details">My Posts</Link>
        </nav>
      </aside>

      <section className="workspace-content">
        <header className="workspace-header">
          <div>
            <h1>Create Post</h1>
            <p>Connect with your coworkers and share what is on your mind.</p>
          </div>
        </header>

        <div className="compose-layout">
          <form className="panel form-panel">
            <label>What are you looking for?</label>
            <textarea rows={5} placeholder="Share details, time, and who should join." />

            <label>Tag</label>
            <select>
              <option>Carpool</option>
              <option>Sports</option>
              <option>LunchGroup</option>
              <option>GameNight</option>
            </select>

            <label>Maximum Members (Optional)</label>
            <input type="number" placeholder="e.g. 4" />

            <label>Location</label>
            <input type="text" value="Near North Creek Bldg A" readOnly />

            <div className="form-actions">
              <Link href="/dashboard" className="ghost-button inline-btn">Cancel</Link>
              <button type="button" className="primary-button inline-btn">Post Now</button>
            </div>
          </form>

          <aside className="panel tips-panel">
            <h3>Detected Area</h3>
            <p>North Creek Campus</p>

            <h4>Quick Tip</h4>
            <p>Groups for sports or commutes fill up faster when you set a member limit.</p>

            <h4>Posting Guidelines</h4>
            <ul>
              <li>Be respectful and collaborative</li>
              <li>Keep it relevant to work culture</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
