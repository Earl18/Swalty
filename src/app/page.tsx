'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Leaf, Star, Shield, Heart, ChevronDown, Play, Pause,
  MapPin, Phone, Mail, Instagram, Facebook, Menu, X,
  Sparkles, Award, Clock, Users, ArrowRight, CheckCircle2,
  Zap, Globe, Package, Quote, ChevronLeft, ChevronRight,
  Volume2, VolumeX, ArrowUp, Send, Flame, Droplets, Wheat,
  CircleDot, MessageCircle, ShoppingBag, Minus, Plus, Loader2, Crown, Gift, Bot
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

/* ─────────── Data ─────────── */
const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Video', href: '#video' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Products', href: '#products' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const FEATURES = [
  {
    icon: Leaf,
    title: '100% Real Bananas',
    description: 'Made from carefully selected premium bananas grown in the tropical farms of Cebu, Philippines.',
    color: 'from-green-400 to-emerald-600',
  },
  {
    icon: Shield,
    title: 'No Artificial Additives',
    description: 'Zero artificial flavors or preservatives. Just pure, natural goodness in every bite.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: Zap,
    title: 'Crispy Perfection',
    description: 'Sliced thin and cooked to crispy perfection. Every chip delivers a satisfying crunch.',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    icon: Heart,
    title: 'For All Ages',
    description: 'A delicious snack everyone can enjoy — from kids to grandparents. Perfect for any occasion.',
    color: 'from-rose-400 to-pink-600',
  },
  {
    icon: Globe,
    title: 'Proudly Filipino',
    description: 'Made with love in Minglanilla, Cebu. Supporting local farmers and communities.',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    icon: Package,
    title: 'Eco-Friendly Packaging',
    description: 'Food-grade multi-layer paper packaging that\'s safe, oil-resistant, and environmentally conscious.',
    color: 'from-teal-400 to-cyan-600',
  },
]

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Harvest',
    description: 'Premium bananas are carefully hand-picked from tropical farms in Cebu at peak ripeness.',
    icon: '🌴',
  },
  {
    step: 2,
    title: 'Select',
    description: 'Only the finest bananas pass our quality control — ensuring consistent taste and texture.',
    icon: '✅',
  },
  {
    step: 3,
    title: 'Slice',
    description: 'Each banana is precision-sliced thin for that perfect, satisfying crunch in every chip.',
    icon: '🔪',
  },
  {
    step: 4,
    title: 'Cook',
    description: 'Cooked to golden crispy perfection in premium vegetable oil with natural sea salt seasoning.',
    icon: '🍳',
  },
  {
    step: 5,
    title: 'Pack',
    description: 'Sealed fresh in eco-friendly packaging to lock in flavor and crunch until you\'re ready to enjoy.',
    icon: '📦',
  },
]

const REVIEWS = [
  {
    name: 'Maria Santos',
    location: 'Cebu City',
    rating: 5,
    text: 'The best banana chips I\'ve ever tasted! Perfectly crispy and not too sweet. My whole family loves them.',
    avatar: '👩',
  },
  {
    name: 'Juan Dela Cruz',
    location: 'Manila',
    rating: 5,
    text: 'Finally, banana chips that taste like home. Swalty reminds me of my grandmother\'s cooking. Absolutely delicious!',
    avatar: '👨',
  },
  {
    name: 'Ana Reyes',
    location: 'Davao',
    rating: 5,
    text: 'I love that there are no artificial flavors. Clean ingredients and amazing taste — what more could you ask for?',
    avatar: '👩‍🦱',
  },
  {
    name: 'Marco Lim',
    location: 'Cagayan de Oro',
    rating: 5,
    text: 'These are my go-to snack for movie nights. The crunch is so satisfying! Will definitely order again.',
    avatar: '🧑',
  },
  {
    name: 'Rosa Villanueva',
    location: 'Iloilo',
    rating: 5,
    text: 'Bought these as pasalubong and everyone loved them! The packaging is great and the taste is even better.',
    avatar: '👩‍🦰',
  },
  {
    name: 'Carlo Mendoza',
    location: 'Baguio',
    rating: 5,
    text: 'Perfect with coffee or tea. Not greasy at all unlike other brands. This is now a staple in our pantry!',
    avatar: '🧔',
  },
]

const GALLERY_IMAGES = [
  { src: '/images/promo.jpg', alt: 'Swalty Banana Chips Promotional', caption: 'Crispy. Fresh. Irresistible.' },
  { src: '/images/banana-chips-flatlay.png', alt: 'Banana Chips Flat Lay', caption: 'Artisanal Quality' },
  { src: '/images/product-label.jpg', alt: 'Product Label', caption: 'Premium Ingredients' },
  { src: '/images/chips-closeup.png', alt: 'Chips Close-up', caption: 'Golden Perfection' },
  { src: '/images/lifestyle.png', alt: 'Lifestyle', caption: 'Enjoy Anytime' },
  { src: '/images/logo.jpg', alt: 'Swalty Logo', caption: 'Proudly Filipino' },
]

const FAQ_ITEMS = [
  {
    q: 'What ingredients are in Swalty Banana Chips?',
    a: 'Our banana chips contain just four simple ingredients: fresh bananas, premium vegetable oil, a touch of sugar, and iodized salt. No artificial flavors, colors, or preservatives — ever.',
  },
  {
    q: 'Are Swalty Banana Chips suitable for children?',
    a: 'Absolutely! Our chips are made with natural ingredients and are suitable for all ages. They\'re a great alternative to heavily processed snacks. Just keep in mind they contain natural sugars from bananas.',
  },
  {
    q: 'How should I store my banana chips?',
    a: 'Store in a cool, dry place away from direct sunlight. Once opened, consume within a few days for the best crunch. Reseal the pack tightly to maintain freshness.',
  },
  {
    q: 'Do you offer nationwide shipping?',
    a: 'Yes! We ship anywhere in the Philippines. For Cebu-based orders, we also offer local delivery. Contact us directly for bulk orders and special arrangements.',
  },
  {
    q: 'Is the packaging eco-friendly?',
    a: 'Yes! We use food-grade multi-layer paper packaging that is safe for food contact, oil-resistant, and designed with environmental consciousness in mind.',
  },
  {
    q: 'Can I order in bulk for events or reselling?',
    a: 'Definitely! We offer special pricing for bulk and wholesale orders. Reach out to us via phone or email, and we\'ll work out the best deal for you.',
  },
]

const PRODUCT_VARIANTS = [
  {
    name: 'Regular Pack',
    price: '₱35',
    description: 'Perfect for snacking solo. A generous handful of crispy goodness in a convenient pocket-sized pack.',
    icon: '🍌',
    features: ['Single serve', 'On-the-go size', 'Resealable pack'],
    popular: false,
  },
  {
    name: 'Family Pack',
    price: '₱65',
    description: 'Ideal for sharing with loved ones. Double the chips, double the joy — perfect for movie nights and bonding.',
    icon: '👨‍👩‍👧‍👦',
    features: ['Family size', 'Great for sharing', 'Best value'],
    popular: true,
  },
  {
    name: 'Party Bundle',
    price: '₱120',
    description: 'The ultimate bundle for celebrations, fiestas, and barkada hangouts. Nobody goes home without a crunch!',
    icon: '🎉',
    features: ['3 packs included', 'Party-ready', 'Bulk savings'],
    popular: false,
  },
]

const NUTRITION_FACTS = [
  { label: 'Calories', value: '150', unit: 'kcal', icon: Flame },
  { label: 'Total Fat', value: '8', unit: 'g', icon: Droplets },
  { label: 'Carbohydrates', value: '18', unit: 'g', icon: Wheat },
  { label: 'Protein', value: '1', unit: 'g', icon: Shield },
]

/* ─────────── Animation Helpers ─────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

/* ─────────── Animated Counter ─────────── */
function AnimatedCounter({ target, suffix = '', duration = 2 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const step = target / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─────────── Section Wrapper ─────────── */
function AnimatedSection({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  )
}

/* ─────────── Floating Banana Chips ─────────── */
function FloatingChips() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl md:text-4xl opacity-10"
          initial={{
            x: `${10 + Math.random() * 80}%`,
            y: '-10%',
            rotate: Math.random() * 360,
          }}
          animate={{
            y: '110%',
            rotate: Math.random() * 720,
            x: `${10 + Math.random() * 80}%`,
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 2.5,
          }}
        >
          🍌
        </motion.div>
      ))}
    </div>
  )
}

/* ─────────── Sparkle Particles ─────────── */
function SparkleParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-400/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

/* ─────────── Back to Top Button ─────────── */
function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-yellow-400 text-amber-900 shadow-xl shadow-amber-400/30 hover:shadow-amber-400/50 flex items-center justify-center transition-shadow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Navbar ─────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-amber-900/5 border-b border-amber-100/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-yellow-400/60 shadow-md">
              <img src="/images/logo.jpg" alt="Swalty" className="w-full h-full object-cover" />
            </div>
            <span className={`text-xl md:text-2xl font-extrabold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-amber-800' : 'text-white'
            }`}>
              Swalty
            </span>
          </motion.button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-amber-400/20 ${
                  scrolled ? 'text-amber-900 hover:text-amber-700' : 'text-white/90 hover:text-white'
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => scrollTo('#contact')}
              className="ml-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full text-sm font-bold shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-shadow"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Now
            </motion.button>
          </div>

          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled ? 'text-amber-800 hover:bg-amber-50' : 'text-white hover:bg-white/10'
            }`}
            whileTap={{ scale: 0.9 }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-amber-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(item.href)}
                  className="block w-full text-left px-4 py-3 rounded-xl text-amber-900 font-medium hover:bg-amber-50 transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.04 }}
                onClick={() => scrollTo('#contact')}
                className="w-full mt-2 px-5 py-3 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-xl text-sm font-bold"
              >
                Order Now 🍌
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

/* ─────────── Hero Section ─────────── */
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} id="hero" className="relative h-screen min-h-[600px] max-h-[1000px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/70 via-amber-900/50 to-amber-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/40 to-transparent" />
      </motion.div>

      <FloatingChips />
      <SparkleParticles />

      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
        style={{ y: textY, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <motion.div
            className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-yellow-400/60 shadow-2xl shadow-yellow-400/20 mx-auto"
            animate={{ boxShadow: ['0 25px 50px -12px rgba(250,204,21,0.15)', '0 25px 50px -12px rgba(250,204,21,0.35)', '0 25px 50px -12px rgba(250,204,21,0.15)'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <img src="/images/logo.jpg" alt="Swalty Logo" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Badge className="mb-4 bg-yellow-400/20 text-yellow-300 border-yellow-400/30 backdrop-blur-sm px-4 py-1.5 text-sm">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Proudly Made in the Philippines
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight"
        >
          <span className="bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
            Swalty
          </span>
          <br />
          <span className="text-white/90">Banana Chips</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 md:mt-6 text-lg sm:text-xl md:text-2xl text-amber-100/80 max-w-2xl font-light"
        >
          Crispy. Fresh. Irresistible.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-2 text-sm sm:text-base text-amber-200/60 max-w-xl"
        >
          Made from 100% real bananas — no artificial flavors, no preservatives, just pure crunchy goodness.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <Button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 hover:from-amber-600 hover:to-yellow-500 font-bold px-8 py-6 text-base rounded-full shadow-xl shadow-amber-400/25 hover:shadow-amber-400/40 transition-all"
          >
            Order Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-6 text-base rounded-full"
          >
            Explore
            <ChevronDown className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 md:mt-16 flex items-center gap-8 md:gap-12"
        >
          {[
            { value: 100, suffix: '%', label: 'Real Bananas', color: 'text-yellow-400' },
            { value: 0, suffix: '', label: 'Preservatives', color: 'text-green-400' },
            { value: 5, suffix: '★', label: 'Customer Rating', color: 'text-yellow-400' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className={`text-2xl md:text-3xl font-bold ${stat.color}`}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm mt-0.5 text-white/60">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <button
          onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-white/50 hover:text-white/80 transition-colors"
        >
          <ChevronDown size={32} />
        </button>
      </motion.div>
    </section>
  )
}

/* ─────────── About Section ─────────── */
function AboutSection() {
  return (
    <AnimatedSection id="about" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-100/50 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-100/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div variants={fadeUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/10 group">
              <img
                src="/images/banana-chips-flatlay.png"
                alt="Swalty Banana Chips"
                className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl p-4 shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.05, rotate: -2 }}
            >
              <Leaf className="w-6 h-6 mb-1" />
              <div className="text-sm font-bold">Natural</div>
              <div className="text-xs opacity-80">Ingredients</div>
            </motion.div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-400/20 rounded-full border-2 border-yellow-400/30" />
          </motion.div>

          <div>
            <motion.div variants={fadeUp}>
              <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
                <span className="inline-block mr-1">🍌</span>
                Our Story
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
              Crafted with Love
              <br />
              <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
                from Cebu
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-gray-600 leading-relaxed">
              Swalty Banana Chips are made from carefully selected bananas, sliced thin and cooked to crispy perfection.
              A delicious, crunchy snack packed with natural goodness!
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-gray-500 leading-relaxed">
              Born in the heart of Minglanilla, Cebu, our banana chips celebrate the rich agricultural heritage
              of the Philippines. Every chip carries the warmth of tropical sunshine and the dedication of local farmers.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: CheckCircle2, text: '100% Real Bananas' },
                { icon: Shield, text: 'No Preservatives' },
                { icon: Heart, text: 'All Ages Friendly' },
                { icon: Leaf, text: 'Eco-Friendly Pack' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group/check">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center group-hover/check:bg-amber-200 transition-colors">
                    <item.icon className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium text-amber-900">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Button
                onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-amber-900 hover:bg-amber-800 text-white rounded-full px-6 group"
              >
                Discover More
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Features Section ─────────── */
function FeaturesSection() {
  return (
    <AnimatedSection id="features" className="relative py-20 md:py-32 bg-gradient-to-b from-amber-50/50 to-white overflow-hidden">
      <div className="absolute top-20 right-10 text-[12rem] opacity-5 select-none pointer-events-none">🍌</div>
      <SparkleParticles />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
              <Award className="w-3.5 h-3.5 mr-1" />
              Why Choose Us
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            What Makes Us
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Special</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500">
            100% real bananas, zero preservatives, and handcrafted with Filipino pride.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURES.map((feature, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="group relative overflow-hidden border-0 shadow-lg shadow-amber-900/5 hover:shadow-xl hover:shadow-amber-900/10 transition-all duration-500 hover:-translate-y-2 bg-white rounded-2xl">
                <CardContent className="p-6 md:p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-amber-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
                </CardContent>
                <div className="absolute inset-0 bg-gradient-to-t from-amber-50/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Nutrition Section ─────────── */
function NutritionSection() {
  return (
    <AnimatedSection id="nutrition" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text + Nutrition */}
          <div>
            <motion.div variants={fadeUp}>
              <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
                <Wheat className="w-3.5 h-3.5 mr-1" />
                Nutrition & Ingredients
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
              Simple &<br />
              <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Transparent</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-gray-600 leading-relaxed">
              We believe you deserve to know exactly what you're eating. Our ingredients are simple, natural, and clearly listed.
            </motion.p>

            {/* Ingredients List */}
            <motion.div variants={fadeUp} className="mt-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-100">
              <h4 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                <span className="text-lg">📋</span> Ingredients
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Fresh Bananas', 'Vegetable Oil', 'Sugar', 'Iodized Salt'].map((item, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white rounded-full text-sm font-medium text-amber-800 shadow-sm border border-amber-100">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Nutrition Cards */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
            {NUTRITION_FACTS.map((fact, i) => (
              <Card key={i} className="border-0 shadow-lg shadow-amber-900/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl bg-gradient-to-br from-white to-amber-50/30">
                <CardContent className="p-5 md:p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mx-auto mb-3">
                    <fact.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="text-3xl font-extrabold text-amber-900">
                    {fact.value}<span className="text-base font-medium text-amber-600">{fact.unit}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">{fact.label}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">per serving</div>
                </CardContent>
              </Card>
            ))}
            {/* Extra: Allergen-free badge */}
            <div className="col-span-2 p-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-green-900">Allergen-Friendly</div>
                <div className="text-xs text-green-700">No nuts, dairy, or gluten-containing ingredients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Gallery Section ─────────── */
function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [currentImg, setCurrentImg] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) setItemsPerView(1)
      else if (window.innerWidth < 1024) setItemsPerView(2)
      else setItemsPerView(3)
    }
    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const maxIndex = Math.max(0, GALLERY_IMAGES.length - itemsPerView)
  const nextSlide = () => setCurrentImg((p) => Math.min(p + 1, maxIndex))
  const prevSlide = () => setCurrentImg((p) => Math.max(p - 1, 0))

  return (
    <AnimatedSection id="gallery" className="relative py-20 md:py-32 bg-gradient-to-b from-white to-amber-50/30 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Gallery
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            A Feast for
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> the Eyes</span>
          </motion.h2>
        </div>

        <motion.div variants={fadeUp} className="relative">
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              className="flex"
              animate={{ x: `-${currentImg * (100 / itemsPerView)}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {GALLERY_IMAGES.map((img, i) => (
                <div key={i} className="flex-shrink-0 px-2" style={{ width: `${100 / itemsPerView}%` }}>
                  <motion.div
                    className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-[4/3]"
                    whileHover={{ scale: 0.97 }}
                    onClick={() => setSelectedIndex(i)}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-semibold text-sm">{img.caption}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={prevSlide} disabled={currentImg === 0} className="rounded-full border-amber-200 hover:bg-amber-50 disabled:opacity-30">
              <ChevronLeft className="w-5 h-5 text-amber-700" />
            </Button>
            <div className="flex gap-2">
              {GALLERY_IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImg(Math.min(i, maxIndex))}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === currentImg ? 'bg-amber-500 w-8' : 'bg-amber-200 hover:bg-amber-300'
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextSlide} disabled={currentImg >= maxIndex} className="rounded-full border-amber-200 hover:bg-amber-50 disabled:opacity-30">
              <ChevronRight className="w-5 h-5 text-amber-700" />
            </Button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              src={GALLERY_IMAGES[selectedIndex].src}
              alt={GALLERY_IMAGES[selectedIndex].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={() => setSelectedIndex(null)} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors">
              <X size={32} />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
              {GALLERY_IMAGES[selectedIndex].caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  )
}

/* ─────────── Video Section ─────────── */
function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) videoRef.current.pause()
    else videoRef.current.play()
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <AnimatedSection id="video" className="relative py-20 md:py-32 bg-gradient-to-b from-amber-900 to-amber-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[8rem]">🍌</div>
        <div className="absolute bottom-10 right-10 text-[10rem]">🍌</div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-400/20 text-amber-300 border-amber-400/30">
              <Play className="w-3.5 h-3.5 mr-1" />
              Watch
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            See the
            <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent"> Crunch</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-amber-200/60 text-lg">
            Watch how we craft Swalty Banana Chips — from farm to pack
          </motion.p>
        </div>

        <motion.div variants={fadeUp} className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 group/video">
          <video
            ref={videoRef}
            src="/video/promo.mp4"
            muted={isMuted}
            loop
            playsInline
            className="w-full aspect-video object-cover bg-black"
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          <AnimatePresence>
            {!isPlaying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                onClick={togglePlay}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-2xl"
                >
                  <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="white" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {isPlaying && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex items-center justify-between opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
              <button onClick={togglePlay} className="text-white/80 hover:text-white transition-colors">
                <Pause className="w-6 h-6" />
              </button>
              <button onClick={toggleMute} className="text-white/80 hover:text-white transition-colors">
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Process Section ─────────── */
function ProcessSection() {
  return (
    <AnimatedSection id="process" className="relative py-20 md:py-32 bg-gradient-to-b from-amber-50/30 to-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
              <Clock className="w-3.5 h-3.5 mr-1" />
              Our Process
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            From Farm to
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Your Hands</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500">
            Every step of our process is designed to deliver the freshest, crispiest banana chips.
          </motion.p>
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-200" />
          <div className="space-y-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="relative flex items-start gap-5 pl-2">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-400/30 text-white font-bold text-xs z-10">
                  {step.step}
                </div>
                <Card className="flex-1 border-0 shadow-lg shadow-amber-900/5 hover:shadow-xl transition-shadow duration-300 rounded-2xl bg-white">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{step.icon}</span>
                      <h3 className="text-lg font-bold text-amber-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop: Alternating Timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-200 -translate-x-1/2" />
          <div className="space-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`relative flex items-center gap-12 ${
                  i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <Card className="inline-block border-0 shadow-lg shadow-amber-900/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl bg-white">
                    <CardContent className="p-6 md:p-8">
                      <div className="text-3xl mb-3">{step.icon}</div>
                      <div className="text-xs font-bold text-amber-500 tracking-widest mb-1">STEP {step.step}</div>
                      <h3 className="text-xl font-bold text-amber-900 mb-2">{step.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-400/30 text-white font-bold text-sm z-10 ring-4 ring-white">
                  {step.step}
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Reviews Section ─────────── */
function ReviewsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((p) => (p + 1) % REVIEWS.length)
  const prev = () => setCurrent((p) => (p - 1 + REVIEWS.length) % REVIEWS.length)

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatedSection id="reviews" className="relative py-20 md:py-32 bg-amber-50/50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-100 text-amber-700 border-amber-200">
              <Star className="w-3.5 h-3.5 mr-1" />
              Reviews
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            Loved by
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Thousands</span>
          </motion.h2>
        </div>

        <motion.div variants={fadeUp} className="relative overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {REVIEWS.map((review, i) => (
              <div key={i} className="flex-shrink-0 w-full md:w-1/2 px-3">
                <Card className="h-full border-0 shadow-lg shadow-amber-900/5 rounded-2xl bg-white hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6 md:p-8 flex flex-col h-full">
                    <Quote className="w-8 h-8 text-amber-300 mb-4" />
                    <p className="text-gray-600 leading-relaxed flex-1">{review.text}</p>
                    <div className="flex items-center gap-1 mt-4">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-amber-100">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                        {review.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-amber-900 text-sm">{review.name}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {review.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prev} className="rounded-full border-amber-200 hover:bg-amber-50">
              <ChevronLeft className="w-5 h-5 text-amber-700" />
            </Button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-amber-500 w-8' : 'bg-amber-200 hover:bg-amber-300'
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={next} className="rounded-full border-amber-200 hover:bg-amber-50">
              <ChevronRight className="w-5 h-5 text-amber-700" />
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── FAQ Section ─────────── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <AnimatedSection id="faq" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-100/30 rounded-full blur-3xl" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
              <CircleDot className="w-3.5 h-3.5 mr-1" />
              FAQ
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            Frequently Asked
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div key={i} variants={fadeUp}>
              <div
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openIndex === i
                    ? 'border-amber-200 shadow-lg shadow-amber-900/5 bg-amber-50/50'
                    : 'border-gray-100 bg-white hover:border-amber-100 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                >
                  <span className={`font-semibold pr-4 transition-colors ${
                    openIndex === i ? 'text-amber-900' : 'text-gray-800'
                  }`}>
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      openIndex === i ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-600'
                    }`}>
                      <X className="w-4 h-4" />
                    </div>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 md:px-6 pb-5 md:pb-6 text-gray-600 leading-relaxed text-sm border-t border-amber-100 pt-4">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Newsletter Section ─────────── */
function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
    } catch {
      // Still show success for UX
    }
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <AnimatedSection id="newsletter" className="relative py-16 md:py-24 bg-gradient-to-r from-amber-500 to-yellow-400 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-[20%] text-[10rem]">🍌</div>
        <div className="absolute bottom-0 right-[15%] text-[8rem]">🍌</div>
      </div>
      <SparkleParticles />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h3 variants={fadeUp} className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-amber-900">
          Stay in the Loop
        </motion.h3>
        <motion.p variants={fadeUp} className="mt-3 text-amber-800/70 max-w-lg mx-auto">
          Get exclusive offers, new flavor announcements, and banana chip tips delivered straight to your inbox.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-amber-900 font-semibold">Thanks for subscribing!</span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/90 border-0 rounded-full px-5 py-3 text-amber-900 placeholder:text-amber-400/60 focus:ring-2 focus:ring-amber-300"
                />
                <Button
                  type="submit"
                  className="bg-amber-900 hover:bg-amber-800 text-white rounded-full px-6 py-3 font-bold shadow-lg shadow-amber-900/20 group"
                >
                  Subscribe
                  <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── CTA / Contact Section ─────────── */
function ContactSection() {
  return (
    <AnimatedSection id="contact" className="relative py-20 md:py-32 bg-gradient-to-b from-amber-900 to-amber-950 overflow-hidden">
      <FloatingChips />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div variants={fadeUp}>
              <Badge className="mb-4 bg-yellow-400/20 text-yellow-300 border-yellow-400/30">
                <Package className="w-3.5 h-3.5 mr-1" />
                Order Now
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Get Your
              <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent"> Swalty Fix</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-amber-200/60 text-lg leading-relaxed">
              Ready to experience the crunch? Contact us to place your order.
              We offer local delivery across Cebu and shipping nationwide.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 space-y-4">
              <a href="tel:09282403319" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-amber-200/50">Call or Text</div>
                  <div className="text-white font-semibold">0928-240-3319</div>
                </div>
              </a>

              <a href="mailto:swaltybananachips@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-amber-200/50">Email</div>
                  <div className="text-white font-semibold">swaltybananachips@gmail.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-amber-200/50">Location</div>
                  <div className="text-white font-semibold text-sm">Vizkaya Zen Residences, Calajoan, Minglanilla, Cebu 6046</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 group">
              <img
                src="/images/promo.jpg"
                alt="Swalty Banana Chips"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/50 to-transparent" />
            </div>

            <motion.div
              className="absolute -top-4 -right-4 md:top-6 md:right-6 bg-gradient-to-br from-amber-400 to-yellow-500 text-amber-900 rounded-2xl p-5 shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.05, rotate: 3 }}
            >
              <div className="text-xs font-bold uppercase tracking-wider">Starting at</div>
              <div className="text-3xl font-extrabold">₱35</div>
              <div className="text-xs opacity-70">per pack</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Product Variants Section ─────────── */
function ProductVariantsSection() {
  const [selectedVariant, setSelectedVariant] = useState(1)
  const [quantities, setQuantities] = useState([1, 1, 1])

  return (
    <AnimatedSection id="products" className="relative py-20 md:py-32 bg-gradient-to-b from-amber-50/30 to-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp}>
            <Badge className="mb-4 bg-amber-50 text-amber-700 border-amber-200">
              <ShoppingBag className="w-3.5 h-3.5 mr-1" />
              Products
            </Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 tracking-tight">
            Choose Your
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Crunch</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500">
            Whether you&apos;re snacking solo or feeding a crowd, we&apos;ve got the perfect pack for you.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {PRODUCT_VARIANTS.map((variant, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card
                className={`relative overflow-hidden rounded-2xl transition-all duration-500 cursor-pointer group ${
                  selectedVariant === i
                    ? 'border-2 border-amber-400 shadow-xl shadow-amber-400/20 scale-[1.02]'
                    : 'border border-gray-100 shadow-lg shadow-amber-900/5 hover:shadow-xl hover:border-amber-200'
                }`}
                onClick={() => setSelectedVariant(i)}
              >
                {variant.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 border-0 font-bold shadow-md">
                      <Crown className="w-3 h-3 mr-1" />
                      Best Value
                    </Badge>
                  </div>
                )}
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="text-5xl mb-4">{variant.icon}</div>
                  <h3 className="text-xl font-bold text-amber-900 mb-2">{variant.name}</h3>
                  <div className="text-4xl font-extrabold text-amber-600 mb-3">{variant.price}</div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{variant.description}</p>

                  <div className="space-y-2 mb-6">
                    {variant.features.map((feat, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-amber-800">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setQuantities((q) => q.map((v, idx) => idx === i ? Math.max(1, v - 1) : v))
                      }}
                      className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-4 h-4 text-amber-700" />
                    </button>
                    <span className="text-lg font-bold text-amber-900 w-8 text-center">{quantities[i]}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setQuantities((q) => q.map((v, idx) => idx === i ? Math.min(10, v + 1) : v))
                      }}
                      className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4 text-amber-700" />
                    </button>
                  </div>

                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className={`w-full rounded-full font-bold ${
                      selectedVariant === i
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 shadow-lg shadow-amber-400/25'
                        : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                    }`}
                  >
                    Order Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Chatbot Widget ─────────── */
function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Hi there! 🍌 I\'m Swalty\'s assistant. Ask me anything about our banana chips!' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(-6),
        }),
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I couldn\'t process that.' }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Oops! Something went wrong. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-yellow-400 text-amber-900 shadow-xl shadow-amber-400/30 hover:shadow-amber-400/50 flex items-center justify-center transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat with us"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 left-6 z-40 w-[340px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl shadow-amber-900/10 border border-amber-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-amber-900" />
              </div>
              <div>
                <div className="font-bold text-amber-900 text-sm">Swalty Assistant</div>
                <div className="text-amber-800/70 text-xs">Ask about our banana chips!</div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-br-sm'
                      : 'bg-amber-50 text-amber-900 rounded-bl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-amber-50 px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-amber-100">
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage() }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Swalty..."
                  className="flex-1 bg-amber-50/50 border-amber-100 focus:ring-amber-300 text-sm"
                  disabled={loading}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={loading || !input.trim()}
                  className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 hover:from-amber-600 hover:to-yellow-500 rounded-xl flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ─────────── Footer ─────────── */
function Footer() {
  return (
    <footer className="bg-amber-950 border-t border-amber-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-yellow-400/40">
                <img src="/images/logo.jpg" alt="" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-extrabold text-white">Swalty</span>
            </div>
            <p className="text-amber-200/40 text-sm leading-relaxed">
              Crispy. Fresh. Irresistible. Made with 100% real bananas from Cebu, Philippines.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-amber-200/80 mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-left text-amber-200/40 hover:text-amber-300 transition-colors text-sm py-1"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-amber-200/80 mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Mail, label: 'Email' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-amber-200/40 hover:text-amber-300 transition-colors"
                  whileHover={{ y: -2 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-amber-200/40 text-sm">
              <span>🇵🇭</span>
              <span>Made in the Philippines</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-amber-900/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-amber-200/30 text-xs">
            &copy; {new Date().getFullYear()} Swalty Banana Chips. All rights reserved.
          </p>
          <p className="text-amber-200/20 text-xs">
            Vizkaya Zen Residences, Calajoan, Minglanilla, Cebu 6046, Philippines
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────── Main Page ─────────── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <NutritionSection />
        <GallerySection />
        <VideoSection />
        <ProcessSection />
        <ReviewsSection />
        <FAQSection />
        <ProductVariantsSection />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTopButton />
      <ChatbotWidget />
    </div>
  )
}
