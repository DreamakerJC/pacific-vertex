import { Link } from 'react-router-dom';

export default function AuthorizedAgent() {
  return (
    <section className="min-h-screen bg-navy px-6 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-5 text-4xl font-bold sm:text-5xl">AI Procurement</h1>
        <p className="max-w-2xl text-lg text-white/65">Pacific Vertex helps teams identify AI models and scope token allocations for their workloads.</p>
        <div className="my-9 grid gap-4 sm:grid-cols-2">
          <div className="glass rounded-2xl p-6"><h2 className="mb-2 text-xl font-semibold">Model selection</h2><p className="text-white/60">Tell us which model, region and estimated input and output volumes you need.</p></div>
          <div className="glass rounded-2xl p-6"><h2 className="mb-2 text-xl font-semibold">Quote and activation terms</h2><p className="text-white/60">Request confirmation of availability, pricing, usage conditions and the activation process for your allocation.</p></div>
        </div>
        <Link to="/tokens" className="inline-flex rounded-xl bg-gold-brand px-6 py-3 font-semibold text-navy">Explore AI Token Desk</Link>
      </div>
    </section>
  );
}
