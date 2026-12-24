import logo from '../assets/cloud_mri_logo_design.png';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl">

      {/* Background glow */}
      <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-blue-500/20 to-emerald-400/10 blur-2xl" />

      {/* Card container */}
      <div className="group relative overflow-hidden rounded-[28px] border border-white/50 bg-white/60 shadow-soft backdrop-blur">

        {/* Image FULL COVER */}
        <img
          src={logo}
          alt="Cloud MRI Logo"
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
        />

        {/* Overlay Glow Effect */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-emerald-400/10 opacity-0 transition duration-500 group-hover:opacity-100" />

      </div>
    </div>
  );
}