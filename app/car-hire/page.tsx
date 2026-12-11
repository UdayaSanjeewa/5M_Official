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
  Fuel
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/HomePageComponents/Navbar';
import Footer from '@/components/HomePageComponents/Footer';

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
    duration: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/1234567890?text=Hi, I would like to hire the Nissan Leaf EV',
      '_blank'
    );
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">

        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-blue-500/10" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'url(https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=1920)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.18
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="block text-white">Hire the</span>
                <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Nissan Leaf EV
                </span>
              </h1>

              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                Silent, smooth and smart. Rent our fully electric Nissan Leaf for
                daily commutes, weekend getaways or long-term use — save on fuel
                and drive green across Sri Lanka.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                  variant="outline"
                  className="border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/10 text-lg px-8 py-6"
                  onClick={() =>
                    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-emerald-500/50 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2"
              />
            </motion.div>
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
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                The Nissan Leaf is one of the world&apos;s best-selling electric
                cars — spacious, reliable and a joy to drive. No fuel. No emission.
                No hassle.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: BatteryCharging,
                  title: 'Battery & Range',
                  description:
                    '40 kWh battery · up to ~200 km real-world range per full charge. Plenty for city runs and day trips.'
                },
                {
                  icon: Zap,
                  title: 'Quick Charging',
                  description:
                    'Charge at home overnight, or top up at any public DC fast charger around the island in under an hour.'
                },
                {
                  icon: Users,
                  title: 'Comfort & Space',
                  description:
                    '5 seats, generous boot, auto climate control and a smooth, silent drive even in Colombo traffic.'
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
                { icon: Music, title: 'Bluetooth & Reverse Cam', description: 'Touchscreen infotainment and 360° view.' },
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

        {/* Pricing */}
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
                Transparent, market-competitive pricing in Sri Lankan Rupees.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                All prices include insurance. Fuel-free — you only pay for charging.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Daily Hire',
                  price: 'LKR 12,500',
                  unit: '/ day',
                  features: [
                    'Self-drive available',
                    '100 km free mileage / day',
                    'Full insurance included',
                    'Min. hire: 2 days',
                    'Free pickup within Colombo',
                    'Extra km: LKR 50 / km'
                  ],
                  popular: false
                },
                {
                  title: 'Weekly Hire',
                  price: 'LKR 75,000',
                  unit: '/ week',
                  features: [
                    'Save LKR 12,500 vs daily',
                    '700 km free mileage / week',
                    'Full insurance included',
                    '24/7 roadside assistance',
                    'Free pickup & drop (Colombo)',
                    'Extra km: LKR 45 / km'
                  ],
                  popular: true
                },
                {
                  title: 'Monthly Hire',
                  price: 'LKR 195,000',
                  unit: '/ month',
                  features: [
                    'Best value — long-term lease',
                    '3,000 km free mileage / month',
                    'Full insurance + service',
                    'Island-wide delivery',
                    'Free replacement vehicle',
                    'Extra km: LKR 40 / km'
                  ],
                  popular: false
                }
              ].map((pkg, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card
                    className={`relative h-full ${
                      pkg.popular
                        ? 'bg-gradient-to-br from-emerald-500/10 to-cyan-600/10 border-emerald-500'
                        : 'bg-slate-800/50 border-slate-700'
                    } hover:scale-105 transition-transform duration-300`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-white text-2xl">{pkg.title}</CardTitle>
                      <CardDescription className="mt-2">
                        <span className="text-3xl font-bold text-emerald-400">
                          {pkg.price}
                        </span>
                        <span className="text-gray-400 ml-1">{pkg.unit}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-gray-300">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full mt-6 ${
                          pkg.popular
                            ? 'bg-emerald-500 hover:bg-emerald-600'
                            : 'bg-slate-700 hover:bg-slate-600'
                        } text-white`}
                        onClick={() =>
                          document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                        }
                      >
                        Book This Plan
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Add-ons */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
              className="mt-12"
            >
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                    Optional Add-ons
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { label: 'Chauffeur / Driver', price: 'LKR 5,000 / day' },
                      { label: 'Airport Transfer (CMB)', price: 'LKR 7,500 / trip' },
                      { label: 'Extra Driver', price: 'LKR 1,500 / day' },
                      { label: 'Island-wide Delivery', price: 'From LKR 4,000' }
                    ].map((addon, idx) => (
                      <div key={idx} className="text-center">
                        <p className="text-gray-400 text-sm mb-1">{addon.label}</p>
                        <p className="text-emerald-400 font-semibold">{addon.price}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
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
                Why Hire the <span className="text-emerald-400">Nissan Leaf?</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Fuel, title: 'No Fuel Costs', description: 'Save up to 80% on fuel — just plug in and go.' },
                { icon: Leaf, title: 'Zero Emission', description: 'Drive guilt-free. Zero tailpipe emissions.' },
                { icon: Gauge, title: 'Smooth & Silent', description: 'Instant torque, whisper-quiet city driving.' },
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
              <p className="text-xl text-gray-400 mb-12">Three easy steps to your EV adventure</p>
            </motion.div>

            <div className="relative">
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { step: '1', icon: Car, title: 'Choose Your Plan', description: 'Pick daily, weekly, or monthly — book online or on WhatsApp.' },
                  { step: '2', icon: ShieldCheck, title: 'Verify & Sign', description: 'Submit driving licence, NIC and refundable security deposit.' },
                  { step: '3', icon: KeyRound, title: 'Collect & Drive', description: 'Free pickup within Colombo, or we deliver to your doorstep.' }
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
                    'Refundable security deposit: LKR 50,000',
                    'Rental agreement signing on handover'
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
                  comment: 'Took the Leaf for a month. Smooth, silent and I saved thousands on fuel! Will hire again.'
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
                  comment: 'Airport pickup, clean car, zero paperwork hassle. Best way to explore Sri Lanka sustainably.'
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
                          required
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
                      <label className="text-white mb-2 block font-medium">Duration</label>
                      <Input
                        placeholder="e.g. 3 days / 2 weeks / 1 month"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-white mb-2 block font-medium">Message</label>
                      <Textarea
                        placeholder="Pickup location, special requests, chauffeur needed, etc."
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
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-cyan-700 hover:from-emerald-700 hover:to-cyan-800 text-white"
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
                        <p className="text-white font-semibold">+94 XX XXX XXXX</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <Mail className="w-6 h-6 text-emerald-400 mb-2" />
                        <p className="text-gray-400 text-sm">Email Us</p>
                        <p className="text-white font-semibold">hire@5msolutions.lk</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <MapPin className="w-6 h-6 text-emerald-400 mb-2" />
                        <p className="text-gray-400 text-sm">Visit Us</p>
                        <p className="text-white font-semibold">Colombo, Sri Lanka</p>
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
