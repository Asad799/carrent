import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import CTA from "../components/CTA.jsx";
import NotFound from "./NotFound.jsx";
import { blogs } from "../data/blogs.js";

export function BlogIndex() {
  return <>
    <SEO title="Travel & Transport Blog Islamabad | Asad Rent a Car" description="Practical guides to pick and drop, airport transfers and road trips from Islamabad by Asad Rent a Car." path="/blog" />
    <PageHero eyebrow="TRAVEL GUIDES" crumb="Blog" title="Travel & Transport Guides" description="Practical advice for planning journeys in and around Islamabad." />
    <section className="section section--steel"><div className="container"><div className="grid grid-3">
      {blogs.map((post) => <article className="card" key={post.slug} style={{ padding: "30px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
        <span style={{ color: "#81601c", fontWeight: 700, fontSize: 12, letterSpacing: ".08em" }}>{post.category}</span>
        <h2 style={{ fontSize: 23, lineHeight: 1.3 }}><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
        <p style={{ flex: 1 }}>{post.description}</p>
        <Link className="btn btn-outline-dark" to={`/blog/${post.slug}`}>Read Guide →</Link>
      </article>)}
    </div></div></section>
  </>;
}

export function BlogPost() {
  const { slug } = useParams();
  const post = blogs.find((item) => item.slug === slug);
  if (!post) return <NotFound />;
  return <>
    <SEO title={`${post.title} | Asad Rent a Car`} description={post.description} path={`/blog/${post.slug}`} />
    <PageHero eyebrow={post.category} crumb="Travel Guides" title={post.title} description={post.description} />
    <section className="section"><article className="container" style={{ maxWidth: 820 }}>
      <p className="lede" style={{ marginBottom: 36 }}>{post.intro}</p>
      {post.sections.map((section) => <section key={section.heading} style={{ marginBottom: 36 }}>
        <h2 style={{ fontSize: "clamp(23px, 3vw, 29px)", marginBottom: 16 }}>{section.heading}</h2>
        {section.paragraphs?.map((text) => <p key={text} style={{ lineHeight: 1.8, marginBottom: 16 }}>{text}</p>)}
        {section.bullets && <ul style={{ paddingLeft: 22, listStyle: "disc", lineHeight: 1.8 }}>{section.bullets.map((text) => <li key={text} style={{ marginBottom: 8 }}>{text}</li>)}</ul>}
      </section>)}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}><Link className="btn btn-dark" to={post.servicePath}>{post.serviceLabel}</Link><Link className="btn btn-outline-dark" to="/blog">All Travel Guides</Link></div>
    </article></section>
    <section className="section section--steel"><div className="container"><CTA title="Tell Us About Your Journey" description="Share your route and travel details to check availability and request a quote." /></div></section>
  </>;
}
