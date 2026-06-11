export function OptionA() {
  return (
    <div className="min-h-screen w-full overflow-hidden" style={{ background: "#07090f", fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#1A7FC1" }}>
            <span className="text-white font-black text-sm">B</span>
          </div>
          <span className="font-bold text-white text-lg tracking-tight">Boron Rubbers India</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
          <span className="hover:text-white cursor-pointer transition-colors">Products</span>
          <span className="hover:text-white cursor-pointer transition-colors">Industries</span>
          <span className="hover:text-white cursor-pointer transition-colors">Technical</span>
          <span className="hover:text-white cursor-pointer transition-colors">About</span>
        </div>
        <button className="px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "#1A7FC1" }}>
          Request Quote
        </button>
      </nav>

      {/* Hero - split layout */}
      <div className="flex min-h-[calc(100vh-73px)]">

        {/* Left */}
        <div className="flex flex-col justify-center px-16 py-20 flex-1 max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full w-fit text-xs font-semibold tracking-widest uppercase"
            style={{ background: "rgba(26,127,193,0.12)", color: "#2A95D8", border: "1px solid rgba(26,127,193,0.3)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1A7FC1", display: "inline-block" }} />
            NABL Accredited · ISO 9001:2015
          </div>

          <h1 className="font-black leading-[1.02] text-white mb-6"
            style={{ fontSize: 58, letterSpacing: "-0.03em" }}>
            The Right Rubber<br />
            for Any<br />
            <span style={{ color: "#1A7FC1" }}>Application.</span>
          </h1>

          <p className="text-lg mb-10 leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.6)" }}>
            Precision-engineered elastomers for 11 critical industries. 40+ grades, factory-direct pricing, NABL-accredited lab. Manufactured in India, supplied globally.
          </p>

          <div className="flex gap-4 mb-14">
            <button className="px-8 py-3.5 rounded-full font-bold text-white text-sm" style={{ background: "#1A7FC1" }}>
              Find My Rubber →
            </button>
            <button className="px-8 py-3.5 rounded-full font-semibold text-sm" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)" }}>
              View Products
            </button>
          </div>

          {/* Stats row */}
          <div className="flex gap-10">
            {[
              { value: "40+", label: "Rubber Grades" },
              { value: "30+", label: "Years Mfg." },
              { value: "11", label: "Industries" },
              { value: "2", label: "NABL Plants" },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-black text-white mb-0.5">{s.value}</div>
                <div className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — product visual panel */}
        <div className="flex-1 relative flex items-center justify-center p-10">
          {/* Background glow */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse at 60% 40%, rgba(26,127,193,0.25) 0%, transparent 65%)",
          }} />
          {/* Grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }} />

          {/* Product card */}
          <div className="relative z-10 rounded-2xl overflow-hidden" style={{
            border: "1px solid rgba(26,127,193,0.25)",
            background: "rgba(255,255,255,0.03)",
            width: 460, padding: 32,
            boxShadow: "0 0 80px rgba(26,127,193,0.2)",
          }}>
            <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#1A7FC1" }}>Featured Grade</div>
            <h3 className="text-xl font-bold text-white mb-6">VITON® / FKM Rubber Sheet</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: "Temp Range", val: "−20°C to +230°C" },
                { label: "Thickness", val: "0.5 – 10 mm" },
                { label: "Hardness", val: "40–80 Shore A" },
                { label: "Compliance", val: "ASTM D2000" },
              ].map(r => (
                <div key={r.label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>{r.label}</div>
                  <div className="text-sm font-semibold text-white">{r.val}</div>
                </div>
              ))}
            </div>

            <div className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
              Resistance: <span style={{ color: "rgba(255,255,255,0.7)" }}>Fuel · Oil · Chemicals · Acids</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Automotive", "Aerospace", "Oil & Gas", "Chemical"].map(t => (
                <span key={t} className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: "rgba(26,127,193,0.15)", color: "#2A95D8", border: "1px solid rgba(26,127,193,0.2)" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute top-16 left-10 z-10 rounded-xl px-4 py-3"
            style={{ background: "rgba(7,9,15,0.9)", border: "1px solid rgba(26,127,193,0.25)", backdropFilter: "blur(8px)" }}>
            <div className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: "#1A7FC1" }}>Certification</div>
            <div className="text-sm font-bold text-white">NABL · BARC · ISO</div>
          </div>

          <div className="absolute bottom-20 right-10 z-10 rounded-xl px-4 py-3"
            style={{ background: "rgba(7,9,15,0.9)", border: "1px solid rgba(26,127,193,0.25)", backdropFilter: "blur(8px)" }}>
            <div className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: "#1A7FC1" }}>Delivery</div>
            <div className="text-sm font-bold text-white">Pan-India · Export</div>
          </div>
        </div>
      </div>
    </div>
  );
}
