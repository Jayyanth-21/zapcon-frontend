import Link from "next/link";

export default function PostDetailsPage() {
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
        <article className="panel detail-panel">
          <p className="detail-badge">Carpooling - Downtown Hub to North Campus - 8:30 AM Daily</p>
          <h1>Looking for 2 people for a carpool starting Monday</h1>
          <p>
            Hi everyone! I am looking to organize a carpool starting next Monday to reduce our carbon footprint and save on parking fees.
            I have space for 2 more people in my SUV.
          </p>
          <p>
            I usually leave from Downtown Hub around 8:15 AM to reach North Campus by 8:45 AM. On the way back, I leave around 5:30 PM.
          </p>

          <h3>Requirements</h3>
          <ul>
            <li>Punctuality is key</li>
            <li>Shared fuel costs</li>
          </ul>

          <h3>Interested in joining?</h3>
          <p>Sarah usually replies within 2 hours.</p>
          <div className="form-actions">
            <button type="button" className="primary-button inline-btn">Connect</button>
            <button type="button" className="ghost-button inline-btn">View Route Map</button>
          </div>
        </article>

        <aside className="panel related-panel">
          <h3>Responses</h3>
          <article>
            <h4>Evening Carpool: South Side</h4>
            <p>By Michael Chen</p>
          </article>
          <article>
            <h4>Bus Pass Exchange Program</h4>
            <p>By HR Team</p>
          </article>
        </aside>
      </section>
    </main>
  );
}
