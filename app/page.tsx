'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { saveLead } from '../lib/firebase';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock4,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const whatsappLink = 'https://wa.me/YOURNUMBER?text=Hello%20TechBridge%20I%20need%20consultation';

const serviceCards = [
  {
    title: 'IT Consultancy',
    description: 'Align technology strategy with growth goals through software, cloud, and digital transformation expertise.',
    icon: Globe,
    items: ['Software consulting', 'Web development', 'App development', 'Cloud solutions', 'Digital transformation', 'Technology strategy']
  },
  {
    title: 'Non-IT Consultancy',
    description: 'Unlock operational strength with business advisory, HR optimization, and growth strategy services.',
    icon: Layers,
    items: ['Business consulting', 'Operations consulting', 'HR consulting', 'Process optimization', 'Growth strategy']
  },
  {
    title: 'Recruitment & Staffing',
    description: 'Find the right talent fast with permanent hiring, remote staffing, and executive recruitment solutions.',
    icon: Users,
    items: ['Permanent hiring', 'Contract staffing', 'Executive hiring', 'Talent acquisition', 'Remote staffing', 'Workforce solutions']
  }
];

const featureCards = [
  { title: 'Expert Consultants', icon: ShieldCheck },
  { title: 'Fast Hiring Process', icon: Clock4 },
  { title: 'Industry Specialists', icon: Briefcase },
  { title: 'Scalable Solutions', icon: Layers },
  { title: 'Reliable Support', icon: MessageCircle },
  { title: 'Professional Team', icon: UserCheck }
];

const timelineSteps = ['Requirement Analysis', 'Candidate Screening', 'Interview Process', 'Successful Placement'];

const testimonials = [
  {
    name: 'Priya Sharma',
    company: 'NovaVentures',
    rating: 5,
    text: 'TechBridge helped us hire exceptional leaders and transformed our recruitment pipeline with speed and precision.'
  },
  {
    name: 'Ankit Mehta',
    company: 'Aurea Solutions',
    rating: 5,
    text: 'Their consultants delivered a crystal-clear growth roadmap and provided hands-on support for our digital transformation.'
  },
  {
    name: 'Elena Roy',
    company: 'CrestEdge',
    rating: 5,
    text: 'From talent acquisition to strategic advisory, TechBridge feels like an extension of our executive team.'
  }
];

const faqItems = [
  {
    question: 'How quickly can you deliver staffing solutions?',
    answer: 'Our process is designed for efficiency: requirement analysis, candidate screening, interviews, and placement in rapid cycles.'
  },
  {
    question: 'Do you cover both IT and non-IT roles?',
    answer: 'Yes, we support IT, non-IT, executive, contract, and remote staffing assignments across global industries.'
  },
  {
    question: 'Can you support enterprise-scale digital transformations?',
    answer: 'Our consultancy teams build scalable transformation programs that align technology, operations, and talent strategy.'
  }
];

const stats = [
  { value: '320+', label: 'Clients Served' },
  { value: '1.2K+', label: 'Successful Placements' },
  { value: '540+', label: 'Projects Completed' },
  { value: '15+', label: 'Years of Experience' }
];

function Counter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = target / (duration / 40);
    const timer = window.setInterval(() => {
      start += increment;
      if (start >= target) {
        window.clearInterval(timer);
        setCount(target);
      } else {
        setCount(Math.floor(start));
      }
    }, 40);

    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-glow backdrop-blur-xl">
      <p className="text-4xl font-semibold text-white">{count.toLocaleString()}+</p>
      <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-300">{label}</p>
    </div>
  );
}

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');

  const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
  const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
  const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTestimonial((index) => (index + 1) % testimonials.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('pending');
    setFormMessage('Sending your request…');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      full_name: formData.get('fullName')?.toString() || '',
      company_name: formData.get('companyName')?.toString() || '',
      email: formData.get('email')?.toString() || '',
      phone: formData.get('phone')?.toString() || '',
      service: formData.get('service')?.toString() || '',
      message: formData.get('message')?.toString() || ''
    };

    try {
      if (emailServiceId && emailTemplateId && emailPublicKey) {
        await emailjs.send(emailServiceId, emailTemplateId, payload, emailPublicKey);
      }

      await saveLead({
        name: payload.full_name,
        company: payload.company_name,
        email: payload.email,
        phone: payload.phone,
        service: payload.service,
        message: payload.message
      });

      setFormStatus('success');
      setFormMessage('Your message has been delivered. We will contact you shortly.');
      form.reset();
    } catch (error) {
      console.error(error);
      setFormStatus('error');
      setFormMessage('Something went wrong. Please contact us via WhatsApp.');
    }
  };

  return (
    <main className="relative overflow-hidden min-h-screen px-6 py-6 text-slate-100 md:px-10 lg:px-16">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(61,139,255,0.16),transparent_28%)] blur-3xl" />
      <div className="mx-auto flex max-w-7xl flex-col gap-14">
        <header className="sticky top-4 z-40 rounded-full border border-white/10 bg-slate-950/85 px-5 py-4 shadow-glow backdrop-blur-xl">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-sky-500 text-slate-950 shadow-glow">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold tracking-[0.18em] text-slate-100">TechBridge</p>
                <p className="text-xs uppercase text-slate-400">Consulting & Talent</p>
              </div>
            </a>
            <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a href="#services" className="transition hover:text-white">Services</a>
              <a href="#process" className="transition hover:text-white">Process</a>
              <a href="#testimonials" className="transition hover:text-white">Clients</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-electric px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-105">
              <PhoneCall className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </header>

        <section id="top" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-16">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-electric/20 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-glow backdrop-blur-xl">
              <span className="mr-3 inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-electric" />
              Premium enterprise consulting for talent, technology, and business growth.
            </div>
            <div className="max-w-2xl space-y-6">
              <h1 className="text-heading font-bold leading-tight tracking-[-0.05em] text-white">
                Bridging Talent, Technology & Business Success
              </h1>
              <p className="text-content leading-8 text-slate-300">
                TechBridge helps businesses grow through expert IT consultancy, non-IT consultancy, recruitment, and staffing solutions.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full bg-electric px-6 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                Book Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm text-slate-100 transition hover:bg-white/10">
                Chat on WhatsApp <PhoneCall className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -4, boxShadow: '0 25px 80px rgba(61, 139, 255, 0.25)' }}
                  className="group relative rounded-3xl overflow-hidden p-8 text-center cursor-pointer transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-electric/15 via-slate-950 to-slate-900/95 border border-electric/30 rounded-3xl" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(61,139,255,0.2),transparent_50%)]" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-electric/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 space-y-3">
                    <p className="text-4xl font-bold bg-gradient-to-r from-white to-sky-200 bg-clip-text text-transparent">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-300 font-semibold">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(61,139,255,0.18),transparent_36%)]" />
            <div className="relative flex h-full flex-col gap-8">
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/90 p-5 shadow-xl">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-sky-300">Trusted by leaders</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Talent. Strategy. Growth.</h2>
                </div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-electric to-sky-500 text-slate-950 shadow-glow">
                  <Sparkles className="h-6 w-6" />
                </div>
              </div>
              <div className="grid gap-5 rounded-[28px] border border-white/10 bg-slate-950/95 p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-3xl bg-gradient-to-br from-electric to-sky-500 p-3 text-slate-950">
                    <Briefcase className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Executive search</p>
                    <p className="mt-1 text-lg font-semibold text-white">Senior talent acquisition delivered.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-3xl bg-white/10 p-3 text-electric">
                    <Globe className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Digital advisory</p>
                    <p className="mt-1 text-lg font-semibold text-white">Cloud, web, and transformation blueprints.</p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950/90 via-slate-950 to-slate-900/95 p-6 shadow-2xl">
                <div className="absolute -right-8 top-10 h-28 w-28 rounded-full bg-electric/20 blur-3xl" />
                <div className="absolute left-6 top-14 h-20 w-20 rounded-full border border-electric/10 bg-white/5" />
                <div className="relative z-10 space-y-4">
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Recruitment solutions</p>
                  <h3 className="text-heading font-bold text-white">Launch smarter hiring campaigns.</h3>
                  <p className="max-w-xl text-slate-300">Our team blends recruitment intelligence and business consulting to fill critical roles with speed and precision.</p>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {['Permanent talent', 'Remote staffing', 'Contract expertise', 'Executive hiring'].map((item) => (
                    <div key={item} className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                      <div className="flex items-center gap-3 text-electric">
                        <CheckCircle2 className="h-5 w-5" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">About TechBridge</p>
            <h2 className="text-heading font-bold text-white">A thoughtful consultancy built for enterprise momentum.</h2>
            <p className="max-w-2xl text-content text-slate-300 leading-8\">TechBridge partners with ambitious organizations to solve talent gaps, streamline operations, and unlock growth with a premium consultancy experience across IT, non-IT, and staffing services.</p>\n
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                'Mission-driven advisory for business resilience.',
                'Industry expertise across technology, HR, and operations.',
                'Recruitment excellence with proven placement success.',
                'Client-centric solutions designed to accelerate growth.'
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-100 shadow-glow backdrop-blur-xl">
                  <p className="text-content text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                className="group relative rounded-[32px] overflow-hidden p-8 text-center cursor-pointer transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-electric/20 via-slate-950 to-slate-900/90 border border-electric/40 rounded-[32px]" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(61,139,255,0.25),transparent_50%)]" />
                <div className="absolute top-0 right-0 w-28 h-28 bg-electric/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 space-y-3">
                  <p className="text-4xl font-bold bg-gradient-to-r from-white to-sky-200 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-300 font-semibold">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="services" className="space-y-8">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">What we deliver</p>
            <h2 className="text-heading font-bold text-white">Premium services for modern businesses.</h2>
            <p className="mx-auto max-w-3xl text-content text-slate-300\">From consulting to recruitment and staffing, TechBridge combines strategic judgment with practical hiring expertise to accelerate enterprise outcomes.</p>\n
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} whileHover={{ y: -6 }} className="glass-card p-8 transition duration-300 hover:-translate-y-1">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-electric/10 text-electric shadow-glow">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-heading font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-content text-slate-300\">{service.description}</p>\n
                  <ul className="mt-6 space-y-2 text-sm text-slate-300">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-electric" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-electric transition hover:text-sky-200">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="space-y-8 bg-slate-950/80 p-8 rounded-[36px] border border-white/10 shadow-glow backdrop-blur-xl">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">Why choose TechBridge</p>
            <h2 className="text-heading font-bold text-white">Built for fast-moving teams that need results.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-6">
            {featureCards.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} whileHover={{ scale: 1.02 }} className="glass-card p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-electric/10 text-electric shadow-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="font-semibold text-white">{item.title}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="process" className="space-y-8">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">Recruitment process</p>
            <h2 className="text-heading font-bold text-white">A streamlined process that delivers with confidence.</h2>
          </div>
          <div className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute inset-x-10 top-1/2 h-px bg-slate-700/60 md:inset-x-32 md:top-1/2" />
            {timelineSteps.map((step, index) => (
              <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="relative z-10 space-y-4 rounded-[28px] border border-white/10 bg-white/5 p-8 text-center shadow-glow backdrop-blur-xl">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-electric/20 bg-slate-950/90 text-electric">
                  <span className="text-lg font-semibold">{index + 1}</span>
                </div>
                <h3 className="text-heading font-bold text-white">{step}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-8">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">Client success stories</p>
            <h2 className="text-heading font-bold text-white">Trusted by ambitious organizations.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.55fr]">
            <motion.div key={activeTestimonial} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="glass-card p-10 shadow-glow">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-electric/10 text-electric">
                  <UserCheck className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{testimonials[activeTestimonial].name}</p>
                  <p className="text-sm text-slate-400">{testimonials[activeTestimonial].company}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex gap-1 text-amber-300">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="text-content leading-8 text-slate-200">"{testimonials[activeTestimonial].text}"</p>\n
              </div>
            </motion.div>
            <div className="grid gap-4">
              {testimonials.map((testimonial, index) => (
                <button key={testimonial.name} type="button" onClick={() => setActiveTestimonial(index)} className={`rounded-3xl border px-6 py-5 text-left transition ${activeTestimonial === index ? 'border-electric/50 bg-electric/10 text-white' : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="mt-2 text-sm text-slate-400">{testimonial.company}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[36px] bg-gradient-to-r from-electric/10 via-slate-950/70 to-slate-950/90 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-electric">Need a fast response?</p>
              <h2 className="mt-3 text-heading font-bold text-white">Looking for the Right Talent or Business Solutions?</h2>
              <p className="mt-4 max-w-2xl text-content text-slate-300">Request a callback from a dedicated TechBridge specialist and start planning your next phase of growth.</p>
            </div>
            <div className="flex items-center justify-center">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl transition hover:brightness-105">
                Request Callback <PhoneCall className="h-5 w-5 text-emerald-600" />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="grid gap-10 lg:grid-cols-[0.95fr_0.75fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">Contact TechBridge</p>
            <h2 className="text-heading font-bold text-white">Start your next growth engagement.</h2>
            <p className="max-w-2xl text-content text-slate-300">Complete the form and our consultants will reach out with a tailored recruitment or consulting plan.</p>
            <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-200">
                  Full Name
                  <input name="fullName" required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10" />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  Company Name
                  <input name="companyName" required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-200">
                  Email
                  <input type="email" name="email" required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10" />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  Phone Number
                  <input type="tel" name="phone" required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10" />
                </label>
              </div>
              <label className="space-y-2 text-sm text-slate-200 block">
                Service Interested In
                <select name="service" required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10">
                  <option value="IT Consultancy">IT Consultancy</option>
                  <option value="Non-IT Consultancy">Non-IT Consultancy</option>
                  <option value="Recruitment & Staffing">Recruitment & Staffing</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-slate-200 block">
                Message
                <textarea name="message" rows={5} required className="w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-electric/50 focus:ring-2 focus:ring-electric/10" />
              </label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-7 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-105">
                  {formStatus === 'pending' ? 'Sending…' : 'Send Request'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                {formMessage && (
                  <p className={`text-sm ${formStatus === 'success' ? 'text-emerald-300' : 'text-amber-300'}`}>{formMessage}</p>
                )}
              </div>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
              <div className="flex items-center gap-4 text-slate-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-electric text-slate-950">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-electric">Email</p>
                  <p className="mt-1 text-lg text-white">contact@techbridge.com</p>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
              <div className="flex items-center gap-4 text-slate-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-electric">
                  <PhoneCall className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-electric">Chat</p>
                  <p className="mt-1 text-lg text-white">+1 234 567 890</p>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
              <div className="flex items-center gap-4 text-slate-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-electric">
                  <Globe className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-electric">Office</p>
                  <p className="mt-1 text-lg text-white">Mumbai, India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="space-y-8">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-electric">Frequently asked questions</p>
            <h2 className="text-heading font-bold text-white">Answers to common consulting and hiring questions.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {faqItems.map((item, index) => (
              <div key={item.question} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
                <button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 text-left text-lg font-semibold text-white">
                  {item.question}
                  <span className="text-electric">{activeFaq === index ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {activeFaq === index ? (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="mt-4 overflow-hidden text-slate-300">
                      {item.answer}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-[36px] border border-white/10 bg-slate-950/80 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.9fr_0.9fr]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 text-white">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-sky-500 text-slate-950">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">TechBridge</p>
                  <p className="text-sm text-slate-400">Enterprise consultancy and talent acquisition.</p>
                </div>
              </div>
              <p className="max-w-md text-slate-300">Delivering premium consulting and staffing solutions for ambitious businesses worldwide.</p>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-electric">Quick Links</p>
              <div className="grid gap-2 text-sm text-slate-300">
                <a href="#services" className="transition hover:text-white">Services</a>
                <a href="#process" className="transition hover:text-white">Process</a>
                <a href="#contact" className="transition hover:text-white">Contact</a>
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-electric">Contact</p>
              <div className="grid gap-2 text-sm text-slate-300">
                <span>contact@techbridge.com</span>
                <span>+1 234 567 890</span>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-electric transition hover:text-sky-200">WhatsApp Chat</a>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
            © 2026 TechBridge. All rights reserved.
          </div>
        </footer>
      </div>

      <a href={whatsappLink} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-4 text-sm font-semibold text-slate-950 shadow-xl transition hover:scale-105">
        <PhoneCall className="h-5 w-5" /> Chat on WhatsApp
      </a>
    </main>
  );
}
