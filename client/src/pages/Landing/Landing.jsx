import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Swords, Trophy, Flame, Dumbbell, LineChart, Award, Check, ArrowRight, Shield, Zap, Star,
} from 'lucide-react';
import { APP_NAME } from '../../constants';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5 },
};

const features = [
  { icon: Zap, title: 'XP System', desc: 'Earn XP for every workout, quest, and habit. Watch your power grow.' },
  { icon: Swords, title: 'Daily Quests', desc: 'Curated daily missions tailored to your fitness goal.' },
  { icon: Shield, title: 'Leveling & Ranks', desc: 'Rise from E-rank to SSS. Every rep counts toward awakening.' },
  { icon: Dumbbell, title: 'Workout Tracking', desc: 'Strength, cardio, mobility — all logged in one place.' },
  { icon: LineChart, title: 'Progress Analytics', desc: 'Beautiful charts that turn data into motivation.' },
  { icon: Award, title: 'Achievements', desc: 'Unlock badges that prove your discipline is real.' },
];

const stats = [
  { value: '24K+', label: 'Active Hunters' },
  { value: '1.2M', label: 'Quests Completed' },
  { value: '480M', label: 'Total XP Earned' },
  { value: '4.9★', label: 'App Rating' },
];

const testimonials = [
  { name: 'Aiko M.', role: 'A-Rank Hunter', quote: 'Ascend turned the gym into the most addictive game I have ever played. Hit my first pull-up in week 3.' },
  { name: 'Daniel K.', role: 'D-Rank Hunter', quote: 'I never stuck with a tracker. The XP and rank loop changed that — 47-day streak and counting.' },
  { name: 'Priya S.', role: 'S-Rank Hunter', quote: 'The progress charts are gorgeous. I love watching the curves bend.' },
];

const faqs = [
  { q: 'Is Ascend free?', a: 'Yes — the core experience is free forever. Premium unlocks AI-personalized quests and deep analytics.' },
  { q: 'Do I need a gym?', a: 'No. Workouts span bodyweight, gym, and cardio. Pick what fits your life.' },
  { q: 'How does XP work?', a: 'Every quest and workout awards XP. Stack enough XP and your level rises — eventually unlocking a new rank.' },
  { q: 'Can I track custom workouts?', a: 'Absolutely. Build your own plans or pick from the curated library.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg text-white overflow-hidden">
      {/* Nav */}
      <header className="relative z-20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-grad-primary grid place-items-center shadow-glow">
              <Swords className="h-5 w-5 text-white" />
            </div>
            <span className="heading text-xl">{APP_NAME}</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost">Sign in</Link>
            <Link to="/signup" className="btn-primary">Get started</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-grad-radial pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-28 text-center relative">
          <motion.div {...fadeUp} className="inline-flex items-center gap-2 chip mb-6">
            <Star className="h-3.5 w-3.5 text-amber-400" /> The fitness RPG you've been waiting for
          </motion.div>
          <motion.h1 {...fadeUp} transition={{ duration: 0.6 }} className="heading text-5xl md:text-7xl leading-[1.05]">
            Become the strongest
            <br />
            <span className="bg-grad-primary bg-clip-text text-transparent">version of yourself.</span>
          </motion.h1>
          <motion.p {...fadeUp} transition={{ delay: 0.1, duration: 0.6 }} className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            Ascend turns your training into a real-life RPG. Complete quests, earn XP, climb the ranks — from E to SSS.
          </motion.p>
          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/signup" className="btn-primary text-base px-6 py-3">Start Your Journey <ArrowRight className="h-4 w-4" /></Link>
            <a href="#features" className="btn-outline text-base px-6 py-3">Explore features</a>
          </motion.div>

          {/* RPG showcase */}
          <motion.div {...fadeUp} transition={{ delay: 0.3 }} className="mt-16 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: Shield, label: 'Character Level', value: 'Lv 27' },
              { icon: Trophy, label: 'Rank', value: 'B-Rank' },
              { icon: Zap, label: 'XP This Week', value: '+2,480' },
            ].map((x) => (
              <div key={x.label} className="glass p-5 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-white/50">{x.label}</span>
                  <x.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-2 heading text-2xl">{x.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <h2 className="heading text-3xl md:text-4xl">Everything you need to level up.</h2>
          <p className="mt-3 text-white/60">A complete fitness OS — built for discipline, designed for delight.</p>
        </motion.div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ delay: i * 0.05 }} className="glass p-6 hover:border-primary/40 transition">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="heading text-lg mt-4">{f.title}</h3>
              <p className="text-sm text-white/60 mt-1.5">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <motion.div key={s.label} {...fadeUp}>
              <div className="heading text-3xl md:text-4xl bg-grad-primary bg-clip-text text-transparent">{s.value}</div>
              <div className="text-xs uppercase tracking-wider text-white/50 mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.h2 {...fadeUp} className="heading text-3xl md:text-4xl max-w-2xl">Hunters who awakened.</motion.h2>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} {...fadeUp} transition={{ delay: i * 0.05 }} className="glass p-6">
              <div className="flex gap-1 text-amber-400">{[...Array(5)].map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-current" />)}</div>
              <p className="mt-4 text-white/80 leading-relaxed">“{t.quote}”</p>
              <div className="mt-5">
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-white/50">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-24">
        <motion.div {...fadeUp} className="text-center">
          <h2 className="heading text-3xl md:text-4xl">Simple, fair pricing.</h2>
          <p className="mt-3 text-white/60">Start free. Upgrade when you're ready to awaken.</p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          <motion.div {...fadeUp} className="glass p-8">
            <h3 className="heading text-xl">Free</h3>
            <div className="mt-2 heading text-4xl">$0<span className="text-base text-white/50">/mo</span></div>
            <p className="text-sm text-white/60 mt-2">Everything you need to start.</p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {['Daily & weekly quests', 'Workout library', 'XP & ranks', 'Basic analytics'].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {x}</li>
              ))}
            </ul>
            <Link to="/signup" className="btn-outline w-full mt-8">Get started free</Link>
          </motion.div>
          <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="glass p-8 border-primary/50 relative shadow-glow">
            <span className="absolute -top-3 left-6 chip bg-grad-primary border-transparent">Most popular</span>
            <h3 className="heading text-xl">Premium</h3>
            <div className="mt-2 heading text-4xl">$9<span className="text-base text-white/50">/mo</span></div>
            <p className="text-sm text-white/60 mt-2">For serious hunters.</p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {['Everything in Free', 'AI-personalized quests', 'Advanced analytics', 'Exclusive badges & ranks', 'Priority support'].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {x}</li>
              ))}
            </ul>
            <Link to="/signup" className="btn-primary w-full mt-8">Start free trial</Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-24">
        <motion.h2 {...fadeUp} className="heading text-3xl md:text-4xl text-center">Frequently asked questions</motion.h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <motion.details key={f.q} {...fadeUp} transition={{ delay: i * 0.05 }} className="glass p-5 group">
              <summary className="cursor-pointer flex items-center justify-between font-medium">{f.q}
                <span className="text-white/50 group-open:rotate-45 transition">+</span>
              </summary>
              <p className="text-sm text-white/60 mt-3">{f.a}</p>
            </motion.details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp} className="glass p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grad-radial" />
          <Flame className="h-10 w-10 text-primary mx-auto relative" />
          <h2 className="heading text-3xl md:text-4xl mt-4 relative">Your story begins today.</h2>
          <p className="text-white/60 mt-3 relative">Awaken. Train. Ascend.</p>
          <Link to="/signup" className="btn-primary mt-8 text-base px-6 py-3 relative">Start your journey <ArrowRight className="h-4 w-4" /></Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-sm text-white/50">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-grad-primary grid place-items-center"><Swords className="h-3.5 w-3.5" /></div>
            <span>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
