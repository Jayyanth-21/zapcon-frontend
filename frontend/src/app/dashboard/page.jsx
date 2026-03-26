import Link from "next/link";

const requests = [
  {
    title: "Morning commute to Downtown HQ?",
    body: "Looking for 2 people to join my carpool starting Monday. Leaves from North Creek around 8:15 AM.",
    tag: "Carpool",
    distance: "500m",
    author: "Alex Rivera",
  },
  {
    title: "Tennis Partner Wanted",
    body: "Intermediate level. Usually play at West Park courts after 6 PM.",
    tag: "Sports",
    distance: "1.2km",
    author: "Sarah J.",
  },
  {
    title: "New Vegan Spot Check?",
    body: "Checking out The Green Leaf tomorrow at noon. Anyone want to tag along?",
    tag: "LunchGroup",
    distance: "800m",
    author: "Marcus T.",
  },
  {
    title: "Friday Board Game Mix",
    body: "Hosting a night of Catan and social deduction games. Pizza included!",
    tag: "GameNight",
    distance: "3.5km",
    author: "Nina K.",
  },
];

export default function DashboardPage() {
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
            <h1>Nearby Requests</h1>
            <p>Find colleagues looking to connect near you.</p>
          </div>
          <div className="header-actions">
            <Link href="/create-post" className="pill-link">Create Post</Link>
            <Link href="/profile" className="pill-link muted">Profile</Link>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="panel">
            <h3>Trending Tags</h3>
            <div className="chip-row">
              <span>#LunchGroup 24 posts</span>
              <span>#Carpool 18 posts</span>
              <span>#GameNight 12 posts</span>
              <span>#CoffeeBreak 9 posts</span>
            </div>

            <h3>Live Near You</h3>
            <ul className="nearby-list">
              <li>Elena Vance - Software Engineer - 200m</li>
              <li>David Chen - Product Designer - 450m</li>
            </ul>
            <button type="button" className="ghost-button">View Community Map</button>
          </div>

          <div className="panel">
            {requests.map((item) => (
              <article key={item.title} className="request-card">
                <div className="request-meta">
                  <span>{item.tag}</span>
                  <span>{item.distance} away</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <footer>
                  <strong>{item.author}</strong>
                  <Link href="/post-details">Respond</Link>
                </footer>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
