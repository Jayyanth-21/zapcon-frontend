import Link from "next/link";

const activePosts = [
  {
    title: "Transitioning to Tailwind v4: Lessons from our latest sprint",
    meta: "favorite 48 - chat_bubble 12 - 2 Days Ago",
  },
  {
    title: "Austin HQ Hackathon: Team Zap is looking for a UI Designer!",
    meta: "favorite 24 - chat_bubble 8 - 4 Days Ago",
  },
];

const contributions = [
  "Resolved #402: Profile page latency issues - Oct 12",
  "Contributed to Future of Hybrid Work discussion - Sep 28",
  "Mentored 4 Junior Developers in Q3 - Sep 15",
];

export default function ProfilePage() {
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
        <header className="profile-header panel">
          <div>
            <h1>Alex Rivera</h1>
            <p>Senior Developer - Austin HQ</p>
          </div>
          <Link href="/edit-profile" className="pill-link">Edit Profile</Link>
        </header>

        <section className="profile-grid">
          <article className="panel">
            <h3>Account Settings</h3>
            <ul>
              <li>Email Address - alex.rivera@zapconnect.com</li>
              <li>Privacy - Only Employees</li>
              <li>Notifications - Push and Email</li>
            </ul>
          </article>

          <article className="panel">
            <h3>Engagement</h3>
            <p>124 Posts Published</p>
            <p>1.2k Appreciations</p>
          </article>

          <article className="panel">
            <h3>My Active Posts</h3>
            {activePosts.map((post) => (
              <div key={post.title} className="feed-item">
                <h4>{post.title}</h4>
                <p>{post.meta}</p>
              </div>
            ))}
          </article>

          <article className="panel">
            <h3>Past Contributions</h3>
            <ul>
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      </section>
    </main>
  );
}
