import Link from "next/link";

export default function EditProfilePage() {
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
            <h1>Edit Profile</h1>
            <p>Update your photo and personal details.</p>
          </div>
        </header>

        <div className="compose-layout">
          <form className="panel form-panel">
            <label>Name</label>
            <input type="text" defaultValue="Alex Rivera" />

            <label>Title</label>
            <input type="text" defaultValue="Senior Product Designer" />

            <label>Office Location</label>
            <input type="text" defaultValue="San Francisco Atrium" />

            <label>Phone Number</label>
            <input type="text" defaultValue="+1 (555) 000-0000" />

            <label>Email</label>
            <input type="email" defaultValue="alex.rivera@zapconnect.com" />

            <label>Bio</label>
            <textarea rows={4} defaultValue="Designing the future of collaborative workspaces at ZapConnect. Passionate about minimalism, typography, and human-centered systems." />
          </form>

          <section className="panel form-panel">
            <h3>Security</h3>
            <label>Current Password</label>
            <input type="password" placeholder="Current password" />

            <label>New Password</label>
            <input type="password" placeholder="New password" />

            <label>Confirm New Password</label>
            <input type="password" placeholder="Confirm password" />

            <div className="form-actions">
              <Link href="/profile" className="ghost-button inline-btn">Cancel</Link>
              <button type="button" className="primary-button inline-btn">Save Changes</button>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
