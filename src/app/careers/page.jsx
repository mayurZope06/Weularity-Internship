export const metadata = {
  title: "Careers at Weularity",
  description:
    "Collaborate with Weularity on selective web, design, and growth projects. We work with independent professionals and partners on a project basis.",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-24">
        {/* Header */}
        <section className="text-center">
          <h1 className="text-3xl md:text-6xl font-light tracking-tight mb-6">
            Careers at Weularity
          </h1>

          <p className="text-sm md:text-lg text-[#6f6f6f] max-w-2xl mx-auto">
            Weularity collaborates with independent professionals, developers,
            designers, and growth specialists on selective projects. We believe
            in clarity, ownership, and calm execution.
          </p>
        </section>

        {/* Philosophy */}
        <section className="mt-24 grid md:grid-cols-3 gap-8">
          <ValueCard
            title="Project-Based Collaboration"
            desc="We work on clearly scoped projects with defined outcomes. No chaos, no unnecessary meetings."
          />
          <ValueCard
            title="Quality Over Quantity"
            desc="We take up limited work and expect the same focus and accountability from collaborators."
          />
          <ValueCard
            title="Remote & Flexible"
            desc="All collaborations are remote-first and flexible, based on mutual availability and timelines."
          />
        </section>

        {/* Open Roles */}
        <section className="mt-28">
          <h2 className="text-2xl font-light mb-10 text-center">
            Current Collaboration Opportunities
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            <RoleCard
              role="Frontend Developer (Next.js)"
              details={[
                "Strong fundamentals in React & Next.js",
                "Experience with Tailwind CSS",
                "Ability to work independently on assigned modules",
              ]}
            />

            <RoleCard
              role="WordPress Developer"
              details={[
                "Theme customization & plugin configuration",
                "Performance & security basics",
                "Comfortable working with client-provided content",
              ]}
            />

            <RoleCard
              role="UI / Visual Designer"
              details={[
                "Web-first design mindset",
                "Experience with Figma or similar tools",
                "Ability to design clean, conversion-focused layouts",
              ]}
            />

            <RoleCard
              role="SEO / Growth Associate"
              details={[
                "On-page SEO fundamentals",
                "Content optimization experience",
                "Comfortable with monthly retainer-style work",
              ]}
            />
          </div>
        </section>

        {/* How to Apply */}
        <section className="mt-28 text-center">
          <h2 className="text-xl font-light mb-4">How to Collaborate</h2>

          <p className="text-[#a7a4a4] max-w-2xl mx-auto mb-8">
            If you’re interested in collaborating with Weularity, share your
            profile, portfolio, or past work. We’ll reach out when there’s a
            relevant opportunity and alignment.
          </p>

          <a
            href="mailto:weularity@weularity.com?subject=Collaboration with Weularity"
            className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-3 text-sm font-medium hover:bg-white/90 transition"
          >
            Send Your Profile
          </a>

          <p className="text-xs text-[#6f6f6f] mt-6 max-w-xl mx-auto">
            We do not hire urgently or in bulk. Collaborations are initiated
            based on project requirements and mutual fit.
          </p>
        </section>
      </div>
    </main>
  );
}

/* ---------- Components ---------- */

function ValueCard({ title, desc }) {
  return (
    <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
      <h3 className="text-lg font-light mb-2">{title}</h3>
      <p className="text-sm text-[#a7a4a4]">{desc}</p>
    </div>
  );
}

function RoleCard({ role, details }) {
  return (
    <div className="border border-white/10 rounded-2xl p-6 bg-white/5">
      <h3 className="text-lg font-light mb-4">{role}</h3>
      <ul className="list-disc list-inside space-y-2 text-sm text-[#a7a4a4]">
        {details.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
