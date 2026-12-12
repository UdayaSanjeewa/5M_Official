'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Car,
  Zap,
  BatteryCharging,
  Leaf,
  ShieldCheck,
  Gauge,
  Users,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Star,
  Clock,
  Wallet,
  Snowflake,
  Music,
  KeyRound,
  Fuel,
  CreditCard,
  Route,
  CalendarDays
} from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/HomePageComponents/Navbar';
import Footer from '@/components/HomePageComponents/Footer';

const PHONE_DISPLAY = '076 461 1915';
const PHONE_TEL = '+94764611915';
const WHATSAPP_NUMBER = '94764611915';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CarHirePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pickupDate: '',
    tripType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I would like to hire the Nissan Leaf EV`,
      '_blank'
    );
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">

        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-emerald-500/10 to-yellow-500/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-full mb-6">
                  <Leaf className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-emerald-300">
                    100% Electric · Zero Emission
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  <span className="block text-white">Explore Sri Lanka</span>
                  <span className="block bg-gradient-to-r from-sky-400 via-emerald-400 to-yellow-400 bg-clip-text text-transparent">
                    with Comfort &amp; Silence
                  </span>
                </h1>

                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Hire our Nissan Leaf EV and travel more, pay less. Smooth,
                  silent, fuel-free rides — anywhere on the island.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white group text-lg px-8 py-6"
                    onClick={() =>
                      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    View Rates
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    asChild
                    className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-lg px-8 py-6"
                  >
                    <a href={`tel:${PHONE_TEL}`}>
                      <Phone className="mr-2 w-5 h-5" />
                      Call {PHONE_DISPLAY}
                    </a>
                  </Button>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <CreditCard className="w-5 h-5 text-emerald-400" />
                  <span>Card payments accepted — Visa &amp; Mastercard</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-6 bg-gradient-to-r from-sky-500/30 via-emerald-500/30 to-yellow-500/30 rounded-[2.5rem] blur-3xl" />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-3xl overflow-hidden"
                >
                  <Image
                    src="/nissan-leaf-hero.webp"
                    alt="Nissan Leaf EV — front three-quarter view"
                    width={1200}
                    height={720}
                    className="w-full h-auto drop-shadow-2xl"
                    priority
                  />
                </motion.div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-black/40 blur-2xl rounded-full" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Lifestyle banner — white Leaf by the sea */}
        <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
          <Image
            src="/nissan-leaf-coast.jpg"
            alt="Nissan Leaf parked by the coast — Sri Lanka road-trip ready"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="max-w-xl"
              >
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
                  Coast to <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">Hill Country</span>
                </h2>
                <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                  From Galle Face to Nuwara Eliya — the Nissan Leaf&apos;s smooth,
                  silent ride is made for Sri Lanka&apos;s most scenic drives.
                </p>
                <Button
                  size="lg"
                  onClick={handleWhatsApp}
                  className="bg-white text-slate-900 hover:bg-emerald-100 text-lg px-8 py-6"
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Plan My Trip
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing Highlight — matches flyer */}
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Hire <span className="text-emerald-400">Rates</span>
              </h2>
              <p className="text-xl text-gray-400">
                Travel More… Pay Less… — transparent per-km &amp; per-day pricing.
              </p>
            </motion.div>

            {/* Per-km cards */}
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {[
                {
                  label: 'Rides below 100 km',
                  price: 'Rs. 130',
                  unit: 'per km',
                  icon: Route,
                  highlight: false
                },
                {
                  label: 'Rides above 100 km',
                  price: 'Rs. 100',
                  unit: 'per km',
                  icon: Route,
                  highlight: true
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                >
                  <Card
                    className={`relative h-full overflow-hidden ${
                      item.highlight
                        ? 'bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 border-emerald-500'
                        : 'bg-gradient-to-br from-sky-500/10 to-blue-600/10 border-sky-500/60'
                    }`}
                  >
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                          item.highlight ? 'bg-emerald-500/20' : 'bg-sky-500/20'
                        }`}
                      >
                        <item.icon
                          className={`w-8 h-8 ${
                            item.highlight ? 'text-emerald-400' : 'text-sky-400'
                          }`}
                        />
                      </div>
                      <p className="text-gray-300 text-lg mb-3">{item.label}</p>
                      <p
                        className={`text-5xl sm:text-6xl font-extrabold mb-1 ${
                          item.highlight ? 'text-emerald-400' : 'text-sky-300'
                        }`}
                      >
                        {item.price}
                      </p>
                      <p className="text-gray-400">{item.unit}</p>
                      {item.highlight && (
                        <div className="mt-4 inline-block bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                          Best Value for Long Trips
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Per-day banner */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-r from-yellow-400/15 via-amber-400/15 to-yellow-400/15 border-yellow-400/50">
                <CardContent className="p-8 sm:p-10">
                  <div className="grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
                    <div className="flex flex-col items-center md:items-start">
                      <div className="w-16 h-16 rounded-full bg-yellow-400/20 flex items-center justify-center mb-3">
                        <CalendarDays className="w-8 h-8 text-yellow-300" />
                      </div>
                      <p className="text-gray-300 text-lg">Per Day Bookings</p>
                      <p className="text-sm text-gray-400">100 km included · 12 hours</p>
                    </div>
                    <div className="text-center">
                      <p className="text-5xl sm:text-6xl font-extrabold text-yellow-300">
                        Rs. 15,000
                      </p>
                      <p className="text-gray-400 mt-1">per day</p>
                    </div>
                    <div className="flex flex-col items-center md:items-end">
                      <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-6 py-4 text-center">
                        <p className="text-sm text-gray-300 uppercase tracking-wide">Extra km</p>
                        <p className="text-3xl font-bold text-red-300">Rs. 100</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* CTA row */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                asChild
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white text-lg px-8 py-6"
              >
                <a href={`tel:${PHONE_TEL}`}>
                  <Phone className="mr-2 w-5 h-5" />
                  Call {PHONE_DISPLAY}
                </a>
              </Button>
              <Button
                size="lg"
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6"
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                WhatsApp Booking
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/10 text-lg px-8 py-6"
                onClick={() =>
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Reserve Online
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Why hire an EV */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Why Choose the <span className="text-emerald-400">Nissan Leaf?</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Smooth, silent, spacious and sustainable — the smart way to travel Sri Lanka.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Fuel, title: 'No Fuel Costs', description: 'Zero petrol bills — just clean electric driving.' },
                { icon: Leaf, title: 'Zero Emission', description: 'Travel green across the island, guilt-free.' },
                { icon: Gauge, title: 'Smooth & Silent', description: 'Instant torque, whisper-quiet city rides.' },
                { icon: Wallet, title: 'Low Running Cost', description: 'Minimal maintenance — no oil, no gearbox.' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About the Car */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Meet Your <span className="text-emerald-400">Ride</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: BatteryCharging,
                  title: 'Battery & Range',
                  description: '40 kWh battery · up to ~200 km real-world range per charge.'
                },
                {
                  icon: Zap,
                  title: 'Quick Charging',
                  description: 'Charge at home overnight or top up at public DC fast chargers island-wide.'
                },
                {
                  icon: Users,
                  title: 'Comfort & Space',
                  description: '5 seats, generous boot, auto climate control and a silent drive.'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-emerald-500/50 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 flex items-center justify-center mb-4">
                        <item.icon className="w-8 h-8 text-emerald-400" />
                      </div>
                      <CardTitle className="text-white">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-400 text-base">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Car <span className="text-emerald-400">Features</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Snowflake, title: 'Auto Climate Control', description: 'Dual-zone cooling for Sri Lankan weather.' },
                { icon: Music, title: 'Bluetooth & Reverse Cam', description: 'Touchscreen infotainment and reverse camera.' },
                { icon: ShieldCheck, title: 'Full Insurance', description: 'Comprehensive insurance cover included.' },
                { icon: KeyRound, title: 'Smart Key & Push Start', description: 'Keyless entry and push-button start.' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                How It <span className="text-emerald-400">Works</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12">Three easy steps to your EV ride</p>
            </motion.div>

            <div className="relative">
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { step: '1', icon: Phone, title: 'Call or WhatsApp', description: `Reach us on ${PHONE_DISPLAY} — confirm date, distance and pickup.` },
                  { step: '2', icon: ShieldCheck, title: 'Verify & Confirm', description: 'Share NIC / licence copy and refundable security deposit.' },
                  { step: '3', icon: KeyRound, title: 'Drive & Explore', description: 'Collect the Leaf, or we deliver it to you — then hit the road.' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="relative"
                  >
                    <div className="text-center">
                      <div className="relative inline-block mb-6">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 flex items-center justify-center">
                          <item.icon className="w-12 h-12 text-emerald-400" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">
                          {item.step}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                    {index < 2 && (
                      <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Rental <span className="text-emerald-400">Requirements</span>
              </h2>
            </motion.div>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    'Valid Sri Lankan driving licence (min. 2 years)',
                    'International Driving Permit for foreign visitors',
                    'National Identity Card (NIC) or Passport copy',
                    'Minimum age: 23 years',
                    'Refundable security deposit',
                    'Card payments accepted — Visa & Mastercard'
                  ].map((req, idx) => (
                    <div key={idx} className="flex items-start text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Happy <span className="text-emerald-400">Drivers</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Dinesh Fernando',
                  role: 'Daily Commuter, Colombo',
                  image: '/maleAvatar.png',
                  rating: 5,
                  comment: 'Took the Leaf for a month. Smooth, silent, and I saved thousands on fuel! Will hire again.'
                },
                {
                  name: 'Priya Jayasinghe',
                  role: 'Weekend Traveller',
                  image: '/femaleAvatar.png',
                  rating: 5,
                  comment: 'Drove to Kandy and back — charging stations were easy to find and the range was more than enough.'
                },
                {
                  name: 'Michael Hughes',
                  role: 'Tourist from UK',
                  image: '/maleAvatar.png',
                  rating: 5,
                  comment: 'Clean car, zero paperwork hassle. Best way to explore Sri Lanka sustainably.'
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 h-full">
                    <CardHeader>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-600/20 flex items-center justify-center overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <CardTitle className="text-white text-lg">{testimonial.name}</CardTitle>
                          <CardDescription className="text-gray-400">{testimonial.role}</CardDescription>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 italic">&quot;{testimonial.comment}&quot;</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section id="book" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Reserve Your <span className="text-emerald-400">Leaf</span>
              </h2>
              <p className="text-xl text-gray-400">
                Fill in your details and we&apos;ll confirm within an hour.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-white mb-2 block font-medium">Name</label>
                        <Input
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-white mb-2 block font-medium">Phone</label>
                        <Input
                          type="tel"
                          placeholder="+94 XX XXX XXXX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-white mb-2 block font-medium">Email</label>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                        />
                      </div>
                      <div>
                        <label className="text-white mb-2 block font-medium">Pickup Date</label>
                        <Input
                          type="date"
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-white mb-2 block font-medium">Trip Type</label>
                      <Input
                        placeholder="e.g. Per-day booking / Point-to-point ride / Approx. km"
                        value={formData.tripType}
                        onChange={(e) => setFormData({ ...formData, tripType: e.target.value })}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-white mb-2 block font-medium">Message</label>
                      <Textarea
                        placeholder="Pickup location, destination, special requests, chauffeur needed, etc."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white"
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Submit Booking
                      </Button>
                      <Button
                        type="button"
                        onClick={handleWhatsApp}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        <MessageSquare className="w-5 h-5 mr-2" />
                        Chat on WhatsApp
                      </Button>
                    </div>
                  </form>

                  <div className="mt-8 pt-8 border-t border-slate-700">
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                      <div className="flex flex-col items-center">
                        <Phone className="w-6 h-6 text-emerald-400 mb-2" />
                        <p className="text-gray-400 text-sm">Call Us</p>
                        <a
                          href={`tel:${PHONE_TEL}`}
                          className="text-white font-semibold hover:text-emerald-300"
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </div>
                      <div className="flex flex-col items-center">
                        <CreditCard className="w-6 h-6 text-emerald-400 mb-2" />
                        <p className="text-gray-400 text-sm">Payment</p>
                        <p className="text-white font-semibold">Visa · Mastercard · Cash</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <MapPin className="w-6 h-6 text-emerald-400 mb-2" />
                        <p className="text-gray-400 text-sm">Operated By</p>
                        <p className="text-white font-semibold">5 Minutes Solution (Pvt) Ltd</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
