import React from "react";
import "../styles/Homepage.css";

export default function Home() {
  return (
    <div className="home-root relative min-h-screen bg-white text-[#0b0c17]">

      {/* grid (behind content) */}
      <div className="grid-wrapper">
        <div className="grid-background" />
      </div>

      {/* page content (above grid) */}
      <div className="page-content relative z-10">

        {/* header */}
        <header className="site-header max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="logo flex items-center gap-3 cursor-pointer" onClick={() => (window.location.href = "/")}>

            <div className="site-name font-semibold text-lg" style={{color:"3390ec"}}> <strong>ChainChat</strong>  </div>
          </div>

          <nav className="nav flex items-center gap-3">
            <button onClick={() => (window.location.href = "/login")} className="btn-outline">
              Login
            </button>
            <button onClick={() => (window.location.href = "/register")} className="btn-primary">
              Register
            </button>
          </nav>
        </header>

        {/* HERO */}
        <section className="hero max-w-6xl mx-auto px-6 text-center pt-8 pb-14">
          <h1 className="hero-title">
            Messaging built for Web3. <span className="hero-accent">fast, secure, and real-time</span>
          </h1>

          <p className="hero-sub mt-6">
            ChainChat unifies <strong>on-chain group messaging</strong> with <strong>instant direct chats</strong> and secure Xion identity ,
            a clean, modern messaging experience for communities, teams, and everyday use.
          </p>

          <div className="hero-ctas mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => (window.location.href = "/register")} className="btn-primary large">
              Create account
            </button>
            <button onClick={() => (window.location.href = "/login")} className="btn-outline large">
              Open app
            </button>
          </div>

          {/* single hero mockup placeholder */}
          <img src="../images/chat-3d.png" style={{width:"300px",display:"block",margin:"0 auto"}}/> 
        </section>

        {/* Main content (reduced placeholders, focused content) */}
        <main className="max-w-5xl mx-auto px-4 space-y-14 pb-28">

          {/* Why */}
          <section className="section-card">
            <h2 className="section-title">Why ChainChat</h2>
            <p className="section-text">
              ChainChat blends the speed of Web2 messaging with the trust of Web3 so you can communicate with confidence.
            </p>

            <ul className="section-list">
              <li>On-chain group messaging (smart contracts)</li>
              <li>Real-time direct messaging via WebSockets</li>
              <li>Secure identity using meta_account & xion_address</li>
              <li>Lightweight, privacy-focused, and fast</li>
            </ul>
          </section>

          {/* Use cases + one feature mockup */}
          <section className="section-card feature-grid flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1">
              <h3 className="section-title">For groups, teams & private chats</h3>
              <p className="section-text">
                Use ChainChat to run communities, coordinate teams, or just message friends. Group conversations can be verified on-chain while DMs stay instant.
              </p>

              <ul className="section-list mt-4">
                <li>Create and manage groups via smart contracts</li>
                <li>Promote admins, add/remove members, and audit messages</li>
                <li>Get instant updates using sockets and real-time events</li>
              </ul>
            </div>

            <div className="flex-1"> 
              <img src="../images/6e55a5d9-2e48-4968-9c57-04765adbaaed.jpeg" style={{width:"200px",display:"block",margin:"0 auto"}}/> 
            </div>
          </section>

          {/* Identity & privacy */}
          <section className="section-card">
            <h3 className="section-title">Privacy & Identity</h3>
            <p className="section-text">
              Authenticate with your meta_account; messages are tied to your xion_address. Mnemonics are used only for signing, keep them secure.
            </p>
          </section>

          {/* final CTA */}
          <section className="section-card text-center">
            <h3 className="section-title">Start using ChainChat</h3>
            <p className="section-text max-w-2xl mx-auto">
              Create an account, join a group, or start a direct chat in seconds. Your messages, your control.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <button onClick={() => (window.location.href = "/register")} className="btn-primary large">
                Create account
              </button>
              <button onClick={() => (window.location.href = "/login")} className="btn-outline large">
                Login
              </button>
            </div>
          </section>

        </main>

      </div>
    </div>
  );
}
