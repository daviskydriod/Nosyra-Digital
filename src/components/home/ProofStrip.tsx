import { Link } from "@/lib/navigation";
import { ArrowUpRight } from "lucide-react";

const stats = [
  { value: "19", label: "Web projects" },
  { value: "8", label: "Content kits" },
  { value: "27", label: "Total projects" },
  { value: "NG · GH · KE", label: "Markets served" },
];

const ProofStrip = () => (
  <section aria-label="Nosyra Digital proof" className="bg-[#16324F] text-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto] lg:items-center lg:px-10">
      {stats.map((s) => (
        <div key={s.label} className="border-l-2 border-[#29B6E8] pl-4">
          <p className="text-3xl font-semibold tracking-tight lg:text-4xl">{s.value}</p>
          <p className="mt-1 text-sm text-white/70">{s.label}</p>
        </div>
      ))}
      <Link to="/portfolio" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#29B6E8] px-5 py-3 text-sm font-semibold text-[#16324F] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16324F]">
        See the work <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  </section>
);

export default ProofStrip;
