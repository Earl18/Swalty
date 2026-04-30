'use client'

import { useEffect, useRef, useState, useCallback, useMemo, createContext, useContext } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Leaf, Star, Shield, Heart, ChevronDown, ChevronUp, Play, Pause,
  MapPin, Phone, Mail, Instagram, Facebook, Menu, X,
  Sparkles, Award, Clock, Users, ArrowRight, CheckCircle2,
  Zap, Globe, Package, Quote, ChevronLeft, ChevronRight,
  Volume2, VolumeX, ArrowUp, Send, Flame, Droplets, Wheat,
  CircleDot, MessageCircle, ShoppingBag, Minus, Plus, Loader2, Crown, Gift, Bot,
  Share2, Copy, Check, TrendingUp, Store, Sun, Moon, Maximize2, Minimize2, ExternalLink,
  Coffee, Utensils, Cherry, Timer, Eye, ThumbsUp, Map, RotateCcw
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
  { label: 'Contact', href: '#contact' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  { icon: Leaf, title: '100% Real Bananas', description: 'Made from carefully selected premium bananas grown in the tropical farms of Cebu, Philippines.', color: 'from-green-400 to-emerald-600' },
  { icon: Shield, title: 'No Artificial Additives', description: 'Zero artificial flavors or preservatives. Just pure, natural goodness in every bite.', color: 'from-amber-400 to-orange-500' },
  { icon: Zap, title: '2 Flavors: Salty & Sweet', description: 'Choose your vibe — classic Salty with sea salt or Sweet with caramelized banana goodness. Both irresistible!', color: 'from-yellow-400 to-amber-500' },
  { icon: Heart, title: 'For All Ages', description: 'A delicious snack everyone can enjoy — from kids to grandparents. Perfect for any occasion.', color: 'from-rose-400 to-pink-600' },
  { icon: Globe, title: 'Proudly Filipino', description: 'Made with love in Minglanilla, Cebu. Supporting local farmers and communities.', color: 'from-teal-400 to-cyan-600' },
  { icon: Package, title: 'Eco-Friendly Packaging', description: 'Food-grade multi-layer paper packaging that\'s safe, oil-resistant, and environmentally conscious.', color: 'from-teal-400 to-cyan-600' },
]

const PROCESS_STEPS_SWEET = [
  { step: 1, title: 'Wash & Peel', description: 'Wash the bananas thoroughly to remove dirt and impurities. Peel them carefully using a knife.', icon: '🧼' },
  { step: 2, title: 'Soak', description: 'Immediately soak the peeled bananas in clean water to avoid browning.', icon: '💧' },
  { step: 3, title: 'Slice Thin', description: 'Using a mandoline slicer, cut the bananas vertically into thin, uniform slices to ensure consistent cooking.', icon: '🔪' },
  { step: 4, title: 'Mix Glaze', description: 'In a bowl, combine ½ cup vinegar (helps extend shelf life) and 8 tablespoons white sugar. Mix well until fully dissolved.', icon: '🥣' },
  { step: 5, title: 'Heat Oil', description: 'Pour vegetable oil into a frying pan and heat it on high until it reaches the ideal frying temperature (hot enough for crisping).', icon: '🔥' },
  { step: 6, title: 'Fry in Batches', description: 'Add the banana slices into the hot oil in small batches to avoid overcrowding.', icon: '🍳' },
  { step: 7, title: 'Add Glaze', description: 'While frying, gradually add about 4 tablespoons of the vinegar-sugar mixture into the pan.', icon: '🍯' },
  { step: 8, title: 'Lower Heat', description: 'Lower the heat to medium to prevent burning and allow even cooking.', icon: '⬇️' },
  { step: 9, title: 'Caramelize', description: 'Continue frying until the sugar caramelizes and the chips turn golden brown and crispy.', icon: '✨' },
  { step: 10, title: 'Drain', description: 'Remove the banana chips using a strainer and transfer them to a bowl or tray lined with paper towels.', icon: '🫕' },
  { step: 11, title: 'Cool & Dry', description: 'Allow the chips to cool completely and dry to achieve maximum crispiness.', icon: '🧊' },
  { step: 12, title: 'Weigh & Pack', description: 'Using a weighing scale, portion the banana chips into 120 grams per pack, then seal them in your packaging.', icon: '📦' },
]

const PROCESS_STEPS_SALTY = [
  { step: 1, title: 'Wash & Peel', description: 'Wash the bananas thoroughly to remove dirt and impurities. Peel them carefully using a knife.', icon: '🧼' },
  { step: 2, title: 'Soak', description: 'Immediately soak the peeled bananas in clean water to avoid browning.', icon: '💧' },
  { step: 3, title: 'Slice Thin', description: 'Using a mandoline slicer, cut the bananas vertically into thin, uniform slices to ensure consistent cooking.', icon: '🔪' },
  { step: 4, title: 'Heat Oil', description: 'Pour vegetable oil into a frying pan and heat it on high until it reaches the ideal frying temperature (hot enough for crisping).', icon: '🔥' },
  { step: 5, title: 'Fry in Batches', description: 'Add the banana slices into the hot oil in small batches to avoid overcrowding.', icon: '🍳' },
  { step: 6, title: 'Lower Heat', description: 'Lower the heat to medium to prevent burning and allow even cooking.', icon: '⬇️' },
  { step: 7, title: 'Cook Golden', description: 'Continue frying until the chips turn golden brown and crispy.', icon: '✨' },
  { step: 8, title: 'Drain', description: 'Remove the banana chips using a strainer and transfer them to a bowl or tray lined with paper towels.', icon: '🫕' },
  { step: 9, title: 'Season with Salt', description: 'Transfer the freshly fried banana chips into a clean bowl. While still warm, evenly sprinkle iodized salt over the chips and gently toss to ensure all pieces are well-coated.', icon: '🧂' },
  { step: 10, title: 'Weigh & Pack', description: 'Using a weighing scale, portion the banana chips into 120 grams per pack, then seal them in your packaging.', icon: '📦' },
]

const INGREDIENTS_LIST = ['Raw Saba Banana', 'Vegetable Oil', 'White Sugar', 'Vinegar', 'Iodized Salt']



const GALLERY_IMAGES = [
  { src: '/images/promo.jpg', alt: 'Swalty Banana Chips Promotional', caption: 'Crispy. Fresh. Irresistible.' },
  { src: '/images/banana-chips-flatlay.png', alt: 'Banana Chips Flat Lay', caption: 'Artisanal Quality' },
  { src: '/images/product-label.jpg', alt: 'Product Label', caption: 'Premium Ingredients' },
  { src: '/images/chips-closeup.png', alt: 'Chips Close-up', caption: 'Golden Perfection' },
  { src: '/images/raw-banana-slices.png', alt: 'Raw Banana Slices', caption: 'Fresh & Ready' },
  { src: '/images/crispy-banana-chips.png', alt: 'Crispy Banana Chips', caption: 'Golden & Crunchy' },
]

const FAQ_ITEMS = [
  { q: 'What ingredients are in Swalty Banana Chips?', a: 'Our banana chips are made with simple, natural ingredients: raw Saba banana, vegetable oil, white sugar, vinegar, and iodized salt. No artificial flavors, colors, or preservatives — ever.' },
  { q: 'Are Swalty Banana Chips suitable for children?', a: 'Absolutely! Our chips are made with natural ingredients and are suitable for all ages. They\'re a great alternative to heavily processed snacks. Just keep in mind they contain natural sugars from bananas.' },
  { q: 'How should I store my banana chips?', a: 'Store in a cool, dry place away from direct sunlight. Once opened, consume within a few days for the best crunch. Reseal the pack tightly to maintain freshness.' },
  { q: 'Do you offer delivery or shipping?', a: 'We currently operate on a walk-in basis only. Visit us at University of Cebu South Campus, New Building, 9th Floor, Room 901 to grab your Swalty fix! For bulk inquiries, contact us directly.' },
  { q: 'Is the packaging eco-friendly?', a: 'Yes! We use food-grade multi-layer paper packaging that is safe for food contact, oil-resistant, and designed with environmental consciousness in mind.' },
  { q: 'What flavors do you offer?', a: 'We have 2 delicious flavors: Salty (our original — perfectly seasoned with sea salt) and Sweet (a delightful twist with caramelized banana sweetness). Both are made from the same premium bananas!' },
  { q: 'Can I buy in bulk for events or reselling?', a: 'Definitely! We offer special pricing for bulk and wholesale purchases. Visit us at UC South Campus, Room 901 or reach out via phone or email, and we\'ll work out the best deal for you.' },
]

const FLAVORS = [
  { name: 'Salty', icon: '🧂', color: 'from-amber-500 to-orange-500', description: 'Classic savory crunch with the perfect touch of sea salt', tag: 'Original' },
  { name: 'Sweet', icon: '🍯', color: 'from-yellow-400 to-amber-500', description: 'Delightfully sweet with a hint of caramelized banana goodness', tag: 'New' },
]

const PRODUCT_VARIANTS = [
  { name: '1 Pack', price: '₱35', weight: '120g', description: 'The perfect snack size. One pack of crispy goodness — available in Salty or Sweet!', icon: '🍌', features: ['120g per pack', '2 flavors: Salty & Sweet', 'Resealable pack', 'Perfect for solo snacking'], popular: false },
  { name: '3 Packs', price: '₱100', weight: '360g', description: 'Save ₱5! Three packs of crunch — mix & match Salty and Sweet flavors!', icon: '👨‍👩‍👧‍👦', features: ['3 × 120g packs', '2 flavors: Salty & Sweet', 'Save ₱5', 'Great for sharing'], popular: true },
  { name: '6 Packs', price: '₱190', weight: '720g', description: 'Save ₱20! Half a dozen packs — perfect for parties, fiestas, and barkada hangouts!', icon: '🎉', features: ['6 × 120g packs', '2 flavors: Salty & Sweet', 'Save ₱20', 'Best value for groups'], popular: false },
]

const NUTRITION_FACTS = [
  { label: 'Calories', value: '150', unit: 'kcal', icon: Flame },
  { label: 'Total Fat', value: '8', unit: 'g', icon: Droplets },
  { label: 'Carbohydrates', value: '18', unit: 'g', icon: Wheat },
  { label: 'Protein', value: '1', unit: 'g', icon: Shield },
]

const STATS_DATA = [
  { value: 10000, suffix: '+', label: 'Chips Sold', icon: ShoppingBag, color: 'from-amber-400 to-yellow-500' },
  { value: 15, suffix: 'M+', label: 'Revenue', icon: TrendingUp, color: 'from-emerald-400 to-green-500', decimal: true, prefix: '₱' },
  { value: 49, suffix: '', label: 'Avg Rating', icon: Star, color: 'from-yellow-400 to-amber-500', decimal: true },
  { value: 100, suffix: '%', label: 'Natural', icon: Leaf, color: 'from-green-400 to-emerald-500' },
]

const STORE_LOCATIONS = [
  { name: 'Swalty @ UC South Campus', address: 'University of Cebu South Campus, New Building, 9th Floor, Room 901, Cebu City', status: 'Open Daily', statusColor: 'bg-green-500', online: false, link: '' },
]

const RECIPE_PAIRINGS = [
  { name: 'Morning Coffee Swalty', description: 'Pair with your favorite brew for the perfect breakfast combo. The salty-sweet crunch complements rich coffee beautifully.', icon: Coffee, color: 'from-amber-700 to-yellow-800', emoji: '☕' },
  { name: 'Tropical Sundae Top', description: 'Crush over vanilla ice cream with fresh mango slices for a Filipino-inspired sundae that hits every note.', icon: Cherry, color: 'from-pink-400 to-rose-500', emoji: '🍨' },
  { name: 'Merienda Platter', description: 'Serve alongside dried mangoes, polvoron, and peanuts for the ultimate Filipino snack spread.', icon: Utensils, color: 'from-emerald-500 to-green-600', emoji: '🍽️' },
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

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

/* ─────────── Toast System ─────────── */
type ToastItem = { id: number; title: string; description: string; type: 'success' | 'error' | 'info' }
let toastListeners: Array<(toasts: ToastItem[]) => void> = []
let toastState: ToastItem[] = []
let toastIdCounter = 0

function toast(item: Omit<ToastItem, 'id'>) {
  const newToast = { ...item, id: ++toastIdCounter }
  toastState = [...toastState, newToast]
  toastListeners.forEach((fn) => fn([...toastState]))
  setTimeout(() => {
    toastState = toastState.filter((t) => t.id !== newToast.id)
    toastListeners.forEach((fn) => fn([...toastState]))
  }, 3000)
}

function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    toastListeners.push(setToasts)
    return () => { toastListeners = toastListeners.filter((fn) => fn !== setToasts) }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-[70] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} initial={{ opacity: 0, x: 80, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 80, scale: 0.9 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className={`pointer-events-auto min-w-[280px] max-w-sm px-4 py-3 rounded-xl shadow-xl border backdrop-blur-xl flex items-start gap-3 ${t.type === 'success' ? 'bg-green-50/95 dark:bg-green-900/90 border-green-200 dark:border-green-800' : t.type === 'error' ? 'bg-red-50/95 dark:bg-red-900/90 border-red-200 dark:border-red-800' : 'bg-amber-50/95 dark:bg-amber-900/90 border-amber-200 dark:border-amber-800'}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'success' ? 'bg-green-100 dark:bg-green-800' : t.type === 'error' ? 'bg-red-100 dark:bg-red-800' : 'bg-amber-100 dark:bg-amber-800'}`}>
              {t.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" /> : t.type === 'error' ? <X className="w-4 h-4 text-red-600 dark:text-red-400" /> : <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{t.title}</p>
              {t.description && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.description}</p>}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ─────────── Magnetic Button ─────────── */
function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.15, y: y * 0.15 })
  }

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 })

  return (
    <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} animate={position} transition={{ type: 'spring', stiffness: 150, damping: 15 }} className={className}>
      {children}
    </motion.div>
  )
}

/* ─────────── Spotlight Card ─────────── */
function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div onMouseMove={handleMouseMove} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className={className} style={{ position: 'relative' }}>
      {isHovered && (
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(245,158,11,0.08), transparent)`, pointerEvents: 'none', zIndex: 1, borderRadius: 'inherit' }} />
      )}
      {children}
    </div>
  )
}

/* ─────────── Parallax Layer ─────────── */
function ParallaxLayer({ children, speed = 0.5, className = '' }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * -100])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}

/* ─────────── Confetti Particle ─────────── */
function ConfettiBurst() {
  const particles = useMemo(() =>
    [...Array(40)].map((_, i) => ({
      x: 50 + (seededRandom(i * 5 + 100) - 0.5) * 80,
      y: 50 + (seededRandom(i * 5 + 101) - 0.5) * 20,
      rotation: seededRandom(i * 5 + 102) * 360,
      color: ['#f59e0b', '#eab308', '#22c55e', '#ffffff', '#fbbf24'][i % 5],
      size: 6 + seededRandom(i * 5 + 103) * 6,
      delay: seededRandom(i * 5 + 104) * 0.3,
    })),
  [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p, i) => (
        <motion.div key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, backgroundColor: p.color, borderRadius: seededRandom(i * 3 + 200) > 0.5 ? '50%' : '2px' }} initial={{ scale: 0, opacity: 1, rotate: 0 }} animate={{ scale: 1, opacity: 0, y: 200 + seededRandom(i * 3 + 201) * 200, x: (seededRandom(i * 3 + 202) - 0.5) * 200, rotate: p.rotation + 720 }} transition={{ duration: 2, delay: p.delay, ease: 'easeOut' }} />
      ))}
    </div>
  )
}

/* ─────────── Diagonal Divider ─────────── */
function DiagonalDivider({ color = '#fff', direction = 'left', className = '' }: { color?: string; direction?: 'left' | 'right'; className?: string }) {
  return (
    <div className={`absolute left-0 right-0 w-full overflow-hidden leading-none ${className}`} style={{ zIndex: 1 }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px]">
        <path d={direction === 'left' ? 'M0,80 L1440,0 L1440,80 Z' : 'M0,0 L1440,80 L0,80 Z'} fill={color} />
      </svg>
    </div>
  )
}

/* ─────────── Blob Divider ─────────── */
function BlobDivider({ color = '#fff', className = '' }: { color?: string; className?: string }) {
  return (
    <div className={`absolute left-0 right-0 w-full overflow-hidden leading-none ${className}`} style={{ zIndex: 1 }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px]">
        <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
      </svg>
    </div>
  )
}



/* ─────────── Promo Banner Context ─────────── */
const PromoBannerContext = createContext<{ visible: boolean }>({ visible: false })
function usePromoBanner() { return useContext(PromoBannerContext) }

/* ─────────── Promo Banner ─────────── */
function PromoBanner({ children }: { children: React.ReactNode }) {
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('swalty-promo-dismissed') === 'true'
  })

  const dismiss = () => {
    localStorage.setItem('swalty-promo-dismissed', 'true')
    setDismissed(true)
  }

  return (
    <PromoBannerContext.Provider value={{ visible: !dismissed }}>
      <div className="fixed top-0 left-0 right-0 z-[60] transition-all duration-300">
        <AnimatePresence>
          {!dismissed && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0, transition: { duration: 0.25, ease: 'easeInOut' } }} className="overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-4 py-2 flex items-center justify-center gap-3 relative">
                <span className="text-xs sm:text-sm font-semibold text-amber-900 text-center">🍌 Visit us at UC South Campus, Room 901 — Walk-in only!</span>
                <button onClick={dismiss} className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition-colors" aria-label="Dismiss promotional banner"><X className="w-3 h-3 text-amber-900" /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {children}
      </div>
    </PromoBannerContext.Provider>
  )
}

/* ─────────── Seeded Random (FIXED: rounded to 4 decimal places) ─────────── */
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return Math.round((x - Math.floor(x)) * 10000) / 10000
}

/* ─────────── Theme Context ─────────── */
type Theme = 'light' | 'dark'
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: 'light', toggle: () => {} })

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const stored = localStorage.getItem('swalty-theme') as Theme | null
    const initial = stored || 'light'
    if (initial === 'dark') document.documentElement.classList.add('dark')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initial)
  }, [])

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      localStorage.setItem('swalty-theme', next)
      if (next === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      return next
    })
  }, [])

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

function useTheme() { return useContext(ThemeContext) }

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
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─────────── Decimal Counter for rating ─────────── */
function DecimalCounter({ target, suffix = '', duration = 2 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const step = target / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.round(start * 10) / 10)
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return <span ref={ref}>{count.toFixed(1)}{suffix}</span>
}

/* ─────────── Section Wrapper ─────────── */
function AnimatedSection({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section ref={ref} id={id} initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className={className}>
      {children}
    </motion.section>
  )
}

/* ─────────── Wave Divider ─────────── */
function WaveDivider({ color = '#fff', flip = false, className = '' }: { color?: string; flip?: boolean; className?: string }) {
  return (
    <div className={`absolute left-0 right-0 w-full overflow-hidden leading-none ${flip ? 'bottom-0 rotate-180' : 'top-0'} ${className}`} style={{ zIndex: 1 }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px]">
        <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z" fill={color} />
      </svg>
    </div>
  )
}

/* ─────────── Floating Banana Chips (FIXED: deterministic values) ─────────── */
function FloatingChips() {
  const chips = useMemo(() =>
    [...Array(8)].map((_, i) => ({
      xInit: `${(10 + seededRandom(i * 7 + 1) * 80).toFixed(4)}%`,
      xAnim: `${(10 + seededRandom(i * 7 + 2) * 80).toFixed(4)}%`,
      rotateInit: seededRandom(i * 7 + 3) * 360,
      rotateAnim: seededRandom(i * 7 + 4) * 720,
      duration: 15 + seededRandom(i * 7 + 5) * 10,
    })),
  [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {chips.map((chip, i) => (
        <motion.div key={i} className="absolute text-3xl md:text-4xl opacity-10" initial={{ x: chip.xInit, y: '-10%', rotate: chip.rotateInit }} animate={{ y: '110%', rotate: chip.rotateAnim, x: chip.xAnim }} transition={{ duration: chip.duration, repeat: Infinity, ease: 'linear', delay: i * 2.5 }}>
          🍌
        </motion.div>
      ))}
    </div>
  )
}

/* ─────────── Sparkle Particles (FIXED: deterministic values) ─────────── */
function SparkleParticles() {
  const particles = useMemo(() =>
    [...Array(20)].map((_, i) => ({
      left: `${(seededRandom(i * 3 + 10) * 100).toFixed(4)}%`,
      top: `${(seededRandom(i * 3 + 11) * 100).toFixed(4)}%`,
      duration: 2 + seededRandom(i * 3 + 12) * 3,
      delay: seededRandom(i * 3 + 13) * 5,
    })),
  [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div key={i} className="absolute w-1 h-1 bg-yellow-400/40 rounded-full" style={{ left: p.left, top: p.top }} animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }} transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }} />
      ))}
    </div>
  )
}

/* ─────────── Noise Texture Overlay ─────────── */
function NoiseOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-[1]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />
  )
}

/* ─────────── Scroll Progress Bar (FIXED: viewport-based scroll) ─────────── */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 origin-left z-[60]" style={{ scaleX }} />
  )
}

/* ─────────── Dot Grid Pattern ─────────── */
function DotGrid({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none z-[1] ${className}`} style={{ backgroundImage: 'radial-gradient(circle, rgba(245,158,11,0.07) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
  )
}

/* ─────────── Animated Gradient Text ─────────── */
function GradientText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`bg-clip-text text-transparent bg-[length:200%_200%] animate-[gradientShift_4s_ease_infinite] ${className}`} style={{ backgroundImage: 'linear-gradient(90deg, #f59e0b, #eab308, #f59e0b, #d97706, #f59e0b)' }}>
      {children}
    </span>
  )
}

/* ─────────── Scroll Progress Ring (enhanced back-to-top) ─────────── */
function BackToTopButton() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 500)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const circumference = 2 * Math.PI * 20
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <AnimatePresence>
      {visible && (
        <motion.button initial={{ opacity: 0, scale: 0.5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.5, y: 20 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-white dark:bg-gray-800 shadow-xl shadow-amber-900/10 hover:shadow-amber-400/30 flex items-center justify-center transition-shadow border border-amber-100 dark:border-gray-700 group" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Back to top">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(245,158,11,0.15)" strokeWidth="2.5" />
            <circle cx="24" cy="24" r="20" fill="none" stroke="url(#progressGrad)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-150" />
            <defs><linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#eab308" /></linearGradient></defs>
          </svg>
          <ArrowUp className="w-5 h-5 text-amber-600 dark:text-amber-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Share Button ─────────── */
function ShareButton() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = 'Check out Swalty Banana Chips — crispy, fresh, irresistible! 🍌'

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setCopied(true); toast({ title: 'Link Copied!', description: 'Share link has been copied to clipboard.', type: 'success' }); setTimeout(() => setCopied(false), 2000) } catch { /* fallback */ }
  }

  return (
    <div className="fixed bottom-6 right-20 z-40">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 10 }} className="absolute bottom-16 right-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-amber-100 dark:border-amber-900/30 p-3 min-w-[180px]">
            <div className="text-xs font-bold text-amber-900 dark:text-amber-300 px-2 pb-2 mb-1 border-b border-amber-100 dark:border-amber-900/30">Share Swalty 🍌</div>
            <button onClick={() => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'width=600,height=400') }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-gray-700 transition-colors text-left"><Facebook className="w-4 h-4 text-blue-600" /><span className="text-sm text-amber-900 dark:text-amber-200">Facebook</span></button>
            <button onClick={() => { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank', 'width=600,height=400') }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-gray-700 transition-colors text-left"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg><span className="text-sm text-amber-900 dark:text-amber-200">Twitter / X</span></button>
            <button onClick={copyLink} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-gray-700 transition-colors text-left">{copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-amber-600" />}<span className="text-sm text-amber-900 dark:text-amber-200">{copied ? 'Copied!' : 'Copy Link'}</span></button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setOpen(!open)} className="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl text-amber-700 dark:text-amber-400 shadow-lg shadow-amber-900/10 hover:shadow-amber-900/20 flex items-center justify-center border border-amber-100 dark:border-gray-600 transition-shadow" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Share"><Share2 className="w-5 h-5" /></motion.button>
    </div>
  )
}

/* ─────────── Order Form Modal ─────────── */
function OrderFormModal({ open, onClose, variant, quantity: initialQty }: { open: boolean; onClose: () => void; variant: typeof PRODUCT_VARIANTS[0] | null; quantity: number }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [qty, setQty] = useState(initialQty)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [wasOpen, setWasOpen] = useState(false)

  if (open && !wasOpen) { setQty(initialQty); setSuccess(false); setSubmitting(false); setWasOpen(true) }
  if (!open && wasOpen) { setWasOpen(false) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!variant) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, variant: variant.name, quantity: qty }) })
      if (res.ok) { setSuccess(true); setForm({ name: '', email: '', phone: '', address: '' }); toast({ title: 'Order Placed!', description: `Your ${variant.name} order has been submitted.`, type: 'success' }) }
    } catch { toast({ title: 'Order Failed', description: 'Something went wrong. Please try again.', type: 'error' }) }
    setSubmitting(false)
  }

  return (
    <AnimatePresence>
      {open && variant && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {success ? (
              <div className="p-8 text-center relative">
                <ConfettiBurst />
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}><div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4"><CheckCircle2 className="w-10 h-10 text-green-500" /></div></motion.div>
                <h3 className="text-2xl font-extrabold text-amber-900 dark:text-amber-300 mb-2">Order Placed! 🎉</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Thank you for your order. We&apos;ll reach out to confirm shortly.</p>
                <Button onClick={onClose} className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full font-bold px-8">Done</Button>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-6 rounded-t-3xl">
                  <div className="flex items-center justify-between"><div><h3 className="text-xl font-extrabold text-amber-900">Place Your Order</h3><p className="text-amber-800/70 text-sm">{variant.icon} {variant.name} — {variant.price}</p></div><button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><X className="w-4 h-4 text-amber-900" /></button></div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div><label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Full Name</label><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Juan Dela Cruz" className="bg-amber-50/50 dark:bg-gray-700 border-amber-100 dark:border-gray-600 focus:ring-amber-300 dark:text-white" /></div>
                  <div><label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Email</label><Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className="bg-amber-50/50 dark:bg-gray-700 border-amber-100 dark:border-gray-600 focus:ring-amber-300 dark:text-white" /></div>
                  <div><label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Phone</label><Input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0912-345-6789" className="bg-amber-50/50 dark:bg-gray-700 border-amber-100 dark:border-gray-600 focus:ring-amber-300 dark:text-white" /></div>
                  <div><label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Delivery Address</label><Input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Complete address" className="bg-amber-50/50 dark:bg-gray-700 border-amber-100 dark:border-gray-600 focus:ring-amber-300 dark:text-white" /></div>
                  <div><label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Quantity</label><div className="flex items-center gap-3"><button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-gray-700 hover:bg-amber-200 dark:hover:bg-gray-600 flex items-center justify-center transition-colors" aria-label="Decrease quantity"><Minus className="w-4 h-4 text-amber-700 dark:text-amber-300" /></button><span className="text-lg font-bold text-amber-900 dark:text-amber-300 w-10 text-center">{qty}</span><button type="button" onClick={() => setQty(Math.min(20, qty + 1))} className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-gray-700 hover:bg-amber-200 dark:hover:bg-gray-600 flex items-center justify-center transition-colors" aria-label="Increase quantity"><Plus className="w-4 h-4 text-amber-700 dark:text-amber-300" /></button></div></div>
                  <Button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full font-bold py-6 text-base shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-shadow">{submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : `Order ${qty}x ${variant.name}`}</Button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Image Comparison Slider ─────────── */
function ImageComparisonSlider({ beforeSrc, afterSrc, beforeLabel, afterLabel }: { beforeSrc: string; afterSrc: string; beforeLabel: string; afterLabel: string }) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)))
  }, [])

  const handleMove = useCallback((clientX: number) => { if (isDragging.current) updatePosition(clientX) }, [updatePosition])

  useEffect(() => {
    const onMove = (e: MouseEvent) => handleMove(e.clientX)
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX)
    const onUp = () => { isDragging.current = false }
    window.addEventListener('mousemove', onMove); window.addEventListener('touchmove', onTouchMove); window.addEventListener('mouseup', onUp); window.addEventListener('touchend', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('touchmove', onTouchMove); window.removeEventListener('mouseup', onUp); window.removeEventListener('touchend', onUp) }
  }, [handleMove])

  return (
    <div ref={containerRef} className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize select-none group" onMouseDown={(e) => { isDragging.current = true; updatePosition(e.clientX) }} onTouchStart={(e) => { isDragging.current = true; updatePosition(e.touches[0].clientX) }}>
      <img src={afterSrc} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}><img src={beforeSrc} alt={beforeLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} /></div>
      <div className="absolute top-0 bottom-0 z-10" style={{ left: `${position}%`, transform: 'translateX(-50%)' }}><div className="w-1 h-full bg-white shadow-lg" /><div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-amber-400 group-hover:scale-110 transition-transform"><ChevronLeft className="w-4 h-4 text-amber-600" /><ChevronRight className="w-4 h-4 text-amber-600" /></div></div>
      <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium">{beforeLabel}</div>
      <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium">{afterLabel}</div>
    </div>
  )
}

/* ─────────── Text Reveal (Typewriter effect) ─────────── */
function TextReveal({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-[0.25em] align-bottom">
          <motion.span className="inline-block" initial={{ y: '100%' }} animate={{ y: '0%' }} transition={{ duration: 0.5, delay: delay + wi * 0.15, ease: [0.22, 1, 0.36, 1] }}>
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ─────────── Tilt Card (3D mouse-follow — enhanced) ─────────── */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`)
    setGlarePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 0.15 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTransform('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
    setGlarePos({ x: 50, y: 50, opacity: 0 })
  }, [])

  return (
    <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={className} style={{ transform, transition: 'transform 0.2s ease-out', transformStyle: 'preserve-3d', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,${glarePos.opacity}), transparent 60%)`, pointerEvents: 'none', borderRadius: 'inherit', zIndex: 2, transition: 'opacity 0.2s' }} />
      {children}
    </div>
  )
}

/* ─────────── Cookie Consent Banner ─────────── */
function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !localStorage.getItem('swalty-cookie-consent')
  })

  const respond = (accepted: boolean) => {
    localStorage.setItem('swalty-cookie-consent', accepted ? 'accepted' : 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="fixed bottom-0 left-0 right-0 z-[58] p-4">
          <div className="max-w-4xl mx-auto bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-amber-100 dark:border-gray-700 p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 text-center sm:text-left">
              <p className="text-sm text-amber-900 dark:text-amber-200 font-medium">🍪 We use cookies to enhance your experience</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">By continuing, you agree to our use of cookies for analytics and improvements.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Button onClick={() => respond(false)} variant="outline" size="sm" className="rounded-full border-amber-200 dark:border-gray-600 text-amber-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700">Decline</Button>
              <Button onClick={() => respond(true)} size="sm" className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full font-bold px-6">Accept</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Shimmer Image (loading skeleton) ─────────── */
function ShimmerImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-[shimmer_1.5s_ease-in-out_infinite] rounded-[inherit]" style={{ backgroundSize: '200% 100%' }} />
      )}
      <img src={src} alt={alt} className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`} onLoad={() => setLoaded(true)} draggable={false} />
    </div>
  )
}

/* ─────────── Countdown Timer ─────────── */
function CountdownDigitBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-14 h-16 md:w-16 md:h-20 bg-amber-900/80 dark:bg-amber-950/80 rounded-xl border border-amber-400/30 flex items-center justify-center overflow-hidden shadow-lg">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-amber-400/10" />
        <AnimatePresence mode="popLayout">
          <motion.span key={value} initial={{ y: -20, opacity: 0, rotateX: -90 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} exit={{ y: 20, opacity: 0, rotateX: 90 }} transition={{ duration: 0.3 }} className="text-2xl md:text-3xl font-extrabold text-amber-300" style={{ perspective: '200px' }}>
            {String(value).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] md:text-xs text-amber-100/60 dark:text-amber-200/50 uppercase tracking-wider mt-1.5">{label}</span>
    </div>
  )
}

function CountdownTimer() {
  const targetDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 3)
    d.setHours(23, 59, 59, 0)
    return d
  }, [])

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now
      if (distance <= 0) return
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return (
    <motion.div variants={fadeUp} className="mt-8 inline-flex flex-col items-center">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5 text-amber-400" />
        <span className="text-sm font-bold text-amber-100 dark:text-amber-200 uppercase tracking-widest">Flash Sale Ends In</span>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <CountdownDigitBox value={timeLeft.days} label="Days" />
        <span className="text-2xl font-bold text-amber-400/60 mt-[-1.2rem]">:</span>
        <CountdownDigitBox value={timeLeft.hours} label="Hours" />
        <span className="text-2xl font-bold text-amber-400/60 mt-[-1.2rem]">:</span>
        <CountdownDigitBox value={timeLeft.minutes} label="Mins" />
        <span className="text-2xl font-bold text-amber-400/60 mt-[-1.2rem]">:</span>
        <CountdownDigitBox value={timeLeft.seconds} label="Secs" />
      </div>
    </motion.div>
  )
}

/* ─────────── Flip Card for Recipe Pairings ─────────── */
function FlipCard({ recipe, index }: { recipe: typeof RECIPE_PAIRINGS[0]; index: number }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div variants={fadeUp} className="relative group" style={{ perspective: '1000px' }}>
      <motion.div
        className="relative w-full cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setFlipped(!flipped)}
        whileHover={{ scale: 1.02 }}
      >
        {/* Front */}
        <Card className="border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
          <div className={`h-32 bg-gradient-to-br ${recipe.color} flex items-center justify-center relative overflow-hidden`}>
            <span className="text-6xl relative z-10">{recipe.emoji}</span>
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
            <motion.div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center" animate={{ rotateY: flipped ? 180 : 0 }}><RotateCcw className="w-4 h-4 text-white/70" /></motion.div>
          </div>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${recipe.color} flex items-center justify-center shadow-lg`}><recipe.icon className="w-5 h-5 text-white" /></div>
              <h3 className="text-lg font-bold text-amber-900 dark:text-amber-100">{recipe.name}</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{recipe.description}</p>
          </CardContent>
        </Card>
        {/* Back */}
        <Card className="border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 rounded-2xl overflow-hidden absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div className={`h-full bg-gradient-to-br ${recipe.color} p-6 flex flex-col items-center justify-center text-center`}>
            <span className="text-5xl mb-4">{recipe.emoji}</span>
            <h3 className="text-xl font-extrabold text-white mb-3">{recipe.name}</h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">{recipe.description}</p>
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <RotateCcw className="w-3 h-3" />
              <span>Tap to flip back</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

/* ─────────── Navbar (with active section indicator + glassmorphism + dark toggle) ─────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href)
    const onScroll = () => {
      const threshold = window.innerHeight * 0.35
      const scrollPos = window.scrollY + threshold
      let active = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.querySelector(id) as HTMLElement | null
        if (el && el.offsetTop <= scrollPos) active = id
      }
      setActiveSection(active)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = useCallback((href: string) => { setMobileOpen(false); const el = document.querySelector(href); if (el) el.scrollIntoView({ behavior: 'smooth' }) }, [])

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className={`transition-all duration-500 ${scrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl shadow-lg shadow-amber-900/5 dark:shadow-black/20 border-b border-amber-100/30 dark:border-gray-700/30' : 'bg-amber-950/70 dark:bg-gray-950/60 backdrop-blur-xl shadow-md shadow-black/10 border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.button onClick={() => scrollTo('#hero')} className="flex items-center gap-2 group" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} aria-label="Go to homepage">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-yellow-400/60 shadow-md group-hover:shadow-yellow-400/30 group-hover:shadow-lg transition-shadow"><img src="/images/logo.jpg" alt="Swalty" className="w-full h-full object-cover" /></div>
            <span className={`text-xl md:text-2xl font-extrabold tracking-tight transition-colors duration-300 ${scrolled ? 'text-amber-800 dark:text-amber-300' : 'text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]'}`}>Swalty</span>
          </motion.button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href
              return (
                <motion.button key={item.href} onClick={() => scrollTo(item.href)} className={`relative px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? scrolled ? 'text-amber-700 dark:text-amber-400' : 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]' : scrolled ? 'text-amber-900/70 dark:text-gray-400 hover:text-amber-700 dark:hover:text-amber-300' : 'text-white/90 hover:text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]'}`} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} aria-label={`Navigate to ${item.label}`}>
                  {item.label}
                  {isActive && (
                    <motion.div layoutId="navIndicator" className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-amber-400" style={{ width: '60%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                </motion.button>
              )
            })}
            {/* Dark mode toggle */}
            <motion.button onClick={toggle} className={`ml-2 p-2 rounded-full transition-colors ${scrolled ? 'text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-gray-700' : 'text-white hover:bg-white/10'}`} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Toggle dark mode">
              <AnimatePresence mode="wait">
                {theme === 'dark' ? <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><Moon className="w-5 h-5" /></motion.div> : <motion.div key="sun" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Sun className="w-5 h-5" /></motion.div>}
              </AnimatePresence>
            </motion.button>
            <motion.button onClick={() => scrollTo('#contact')} className="ml-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full text-sm font-bold shadow-lg shadow-amber-400/25 hover:shadow-amber-400/40 transition-shadow" whileHover={{ scale: 1.05, y: -1 }} whileTap={{ scale: 0.95 }} aria-label="Visit us">Visit Us</motion.button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <motion.button onClick={toggle} className={`p-2 rounded-xl transition-colors ${scrolled ? 'text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-gray-700' : 'text-white hover:bg-white/10'}`} whileTap={{ scale: 0.9 }} aria-label="Toggle dark mode">
              {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            </motion.button>
            <motion.button onClick={() => setMobileOpen(!mobileOpen)} className={`p-2 rounded-xl transition-colors ${scrolled ? 'text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-gray-700' : 'text-white hover:bg-white/10'}`} whileTap={{ scale: 0.9 }} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border-t border-amber-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item, i) => { const isActive = activeSection === item.href; return (<motion.button key={item.href} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }} onClick={() => scrollTo(item.href)} className={`block w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-50 dark:bg-gray-800 text-amber-700 dark:text-amber-400 shadow-sm' : 'text-amber-900 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-800'}`}>{item.label}</motion.button>) })}
              <motion.button initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: NAV_ITEMS.length * 0.05 }} onClick={() => scrollTo('#contact')} className="w-full mt-2 px-5 py-3 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-xl text-sm font-bold">Visit Us 🍌</motion.button>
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
    <section ref={ref} id="hero" className="relative min-h-screen overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.png')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/70 via-amber-900/50 to-amber-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/40 to-transparent" />
      </motion.div>

      <NoiseOverlay />
      <FloatingChips />
      <SparkleParticles />

      <motion.div className="relative z-10 flex flex-col items-center justify-center px-4 text-center py-20 md:py-24 gap-3 md:gap-4 min-h-screen" style={{ y: textY, opacity }}>
        <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-yellow-400/60 shadow-2xl shadow-yellow-400/20 mx-auto" animate={{ boxShadow: ['0 25px 50px -12px rgba(250,204,21,0.15)', '0 25px 50px -12px rgba(250,204,21,0.35)', '0 25px 50px -12px rgba(250,204,21,0.15)'] }} transition={{ duration: 3, repeat: Infinity }}>
            <img src="/images/logo.jpg" alt="Swalty Logo" className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Badge className="bg-yellow-400/20 text-yellow-300 border-yellow-400/30 backdrop-blur-sm px-3 py-1 text-xs md:text-sm"><Sparkles className="w-3 h-3 mr-1" />Proudly Made in the Philippines</Badge>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
          <span className="bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 bg-clip-text text-transparent">Swalty</span>
          <br />
          <span className="text-white/90" style={{ letterSpacing: '0.02em' }}>Banana Chips</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.6 }} className="text-base sm:text-lg md:text-xl text-amber-100/80 max-w-2xl font-light" style={{ letterSpacing: '0.05em' }}>
          <TextReveal text="Crispy. Fresh. Irresistible." delay={0.8} />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }} className="text-xs sm:text-sm text-amber-200/60 max-w-xl">Made from 100% real bananas — no artificial flavors, no preservatives, just pure crunchy goodness.</motion.p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }} className="flex flex-col sm:flex-row gap-3 mt-2">
          {/* Running border CTA */}
          <MagneticButton className="relative group">
            <div className="absolute -inset-[3px] rounded-full overflow-hidden">
              <div className="absolute inset-0 animate-[runningBorder_2s_linear_infinite]" style={{ background: 'conic-gradient(from 0deg, #f59e0b, #eab308, #fbbf24, transparent 40%, transparent 60%, #f59e0b)' }} />
            </div>
            <Button onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })} size="lg" className="relative bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 hover:from-amber-600 hover:to-yellow-500 font-bold px-6 py-4 md:px-8 md:py-5 text-sm md:text-base rounded-full shadow-xl shadow-amber-400/25 hover:shadow-amber-400/40 transition-all">
              Visit Us <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
            </Button>
          </MagneticButton>
          <Button onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })} size="lg" variant="outline" className="border-2 border-amber-400/60 dark:border-white/30 text-amber-800 dark:text-white hover:bg-amber-100/50 dark:hover:bg-white/10 backdrop-blur-sm px-6 py-4 md:px-8 md:py-5 text-sm md:text-base rounded-full">Explore <ChevronDown className="w-4 h-4 md:w-5 md:h-5 ml-2" /></Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.6 }} className="flex items-center gap-6 md:gap-10 mt-2">
          {[
            { value: 100, suffix: '%', label: 'Real Bananas', color: 'text-yellow-400' },
            { value: 0, suffix: '', label: 'Preservatives', color: 'text-green-400' },
            { value: 5, suffix: '★', label: 'Customer Rating', color: 'text-yellow-400' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className={`text-2xl md:text-3xl font-bold ${stat.color}`}><AnimatedCounter target={stat.value} suffix={stat.suffix} /></div>
              <div className="text-xs md:text-sm mt-0.5 text-white/60">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
        <button onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/50 hover:text-white/80 transition-colors" aria-label="Scroll down to about section"><ChevronDown size={32} /></button>
      </motion.div>
    </section>
  )
}

/* ─────────── About Section (with floating badges) ─────────── */
function AboutSection() {
  const floatingBadges = [
    { text: 'Since 2020', position: 'top-4 left-4 md:top-8 md:left-8', color: 'from-amber-400 to-yellow-500' },
    { text: 'Handmade', position: 'top-4 right-4 md:top-8 md:right-8', color: 'from-green-400 to-emerald-500' },
    { text: "Cebu's Finest", position: 'bottom-4 left-4 md:bottom-8 md:left-8', color: 'from-rose-400 to-pink-500' },
  ]

  return (
    <AnimatedSection id="about" className="relative py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <NoiseOverlay />
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-[10%] w-[500px] h-[500px] bg-gradient-to-br from-yellow-200/30 dark:from-yellow-900/10 rounded-full blur-3xl" style={{ animation: 'meshShift 8s ease-in-out infinite' }} />
        <div className="absolute bottom-0 right-[5%] w-[400px] h-[400px] bg-gradient-to-br from-amber-200/20 dark:from-amber-900/10 rounded-full blur-3xl" style={{ animation: 'meshShift 10s ease-in-out infinite 2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-green-100/20 dark:from-green-900/5 rounded-full blur-3xl" style={{ animation: 'meshShift 12s ease-in-out infinite 4s' }} />
      </div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-100/50 dark:bg-yellow-900/10 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-100/50 dark:bg-green-900/10 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite_2s]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ParallaxLayer speed={0.3} className="relative">
          <motion.div variants={fadeUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/10 group">
              <ShimmerImage src="/images/banana-chips-flatlay.png" alt="Swalty Banana Chips" className="w-full h-[400px] md:h-[500px] transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent" />
            </div>
            <motion.div className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl p-4 shadow-xl backdrop-blur-sm bg-opacity-90" variants={scaleIn} whileHover={{ scale: 1.05, rotate: -2 }}>
              <Leaf className="w-6 h-6 mb-1" /><div className="text-sm font-bold">Natural</div><div className="text-xs opacity-80">Ingredients</div>
            </motion.div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-yellow-400/20 dark:bg-yellow-500/10 rounded-full border-2 border-yellow-400/30" />
            {/* Floating badges */}
            {floatingBadges.map((badge, i) => (
              <motion.div key={i} className={`absolute ${badge.position} z-10`} animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}>
                <div className={`px-3 py-1.5 bg-gradient-to-r ${badge.color} text-white rounded-full text-xs font-bold shadow-lg`}>{badge.text}</div>
              </motion.div>
            ))}
          </motion.div>
          </ParallaxLayer>

          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">01</span>
              <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><span className="inline-block mr-1">🍌</span>Our Story</Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">
              Crafted with Love<br /><GradientText>from Cebu</GradientText>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">Swalty Banana Chips are made from carefully selected bananas, sliced thin and cooked to crispy perfection. A delicious, crunchy snack packed with natural goodness!</motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-gray-500 dark:text-gray-400 leading-relaxed">Born in the heart of Minglanilla, Cebu, our banana chips celebrate the rich agricultural heritage of the Philippines. Every chip carries the warmth of tropical sunshine and the dedication of local farmers.</motion.p>

            <motion.div variants={fadeUp} className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: CheckCircle2, text: '100% Real Bananas' },
                { icon: Shield, text: 'No Preservatives' },
                { icon: Heart, text: 'All Ages Friendly' },
                { icon: Leaf, text: 'Eco-Friendly Pack' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group/check">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center group-hover/check:bg-amber-200 dark:group-hover/check:bg-amber-800/40 transition-colors"><item.icon className="w-4 h-4 text-amber-600 dark:text-amber-400" /></div>
                  <span className="text-sm font-medium text-amber-900 dark:text-amber-200">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Button onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })} className="bg-amber-900 dark:bg-amber-700 hover:bg-amber-800 dark:hover:bg-amber-600 text-white rounded-full px-6 group">Discover More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></Button>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Features Section (with tilt cards) ─────────── */
function FeaturesSection() {
  return (
    <AnimatedSection id="features" className="relative py-12 md:py-20 overflow-hidden dark:bg-gray-800/50" style={{ background: 'linear-gradient(135deg, rgba(255,251,235,0.5) 0%, white 50%, rgba(255,251,235,0.3) 100%)' }}>
      <div className="absolute top-20 right-10 text-[12rem] opacity-5 select-none pointer-events-none dark:opacity-[0.02]">🍌</div>
      <DotGrid />
      <SparkleParticles />
      <NoiseOverlay />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">02</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Award className="w-3.5 h-3.5 mr-1" />Why Choose Us</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">
            What Makes Us <GradientText>Special</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">100% real bananas, zero preservatives, and handcrafted with Filipino pride.</motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURES.map((feature, i) => (
            <motion.div key={i} variants={fadeUp} className="h-full">
              <SpotlightCard className="rounded-2xl h-full">
              <TiltCard className="h-full">
                <Card className="group relative overflow-hidden border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 hover:shadow-xl hover:shadow-amber-900/10 dark:hover:shadow-black/30 transition-all duration-500 hover:-translate-y-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl h-full flex flex-col" style={{ background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, rgba(245,158,11,0.3), rgba(234,179,8,0.1)) border-box', borderWidth: '1px', borderStyle: 'solid', borderColor: 'transparent' }}>
                  <CardContent className="p-6 md:p-8 flex flex-col flex-1">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}><feature.icon className="w-7 h-7 text-white" /></div>
                    <h3 className="text-xl font-bold text-amber-900 dark:text-amber-100 mb-3">{feature.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm flex-1">{feature.description}</p>
                  </CardContent>
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-50/80 dark:from-amber-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
                </Card>
              </TiltCard>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Stats Section ─────────── */
function StatsSection() {
  return (
    <AnimatedSection id="stats" className="relative py-10 md:py-16 overflow-hidden bg-gradient-to-br from-amber-100 via-amber-50 to-yellow-50 dark:from-[#78350f] dark:via-[#92400e] dark:to-[#78350f]">
      <NoiseOverlay />
      <SparkleParticles />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS_DATA.map((stat, i) => (
            <motion.div key={i} variants={fadeUp} className="text-center group">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}><stat.icon className="w-7 h-7 text-white" /></div>
              <div className="text-3xl md:text-4xl font-extrabold text-amber-900 dark:text-white">{'prefix' in stat && stat.prefix}{stat.decimal ? <DecimalCounter target={stat.value / 10} suffix={stat.suffix} /> : <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2.5} />}</div>
              <div className="text-amber-700/70 dark:text-amber-200/60 text-sm mt-1 uppercase tracking-wider">{stat.label}</div>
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
    <AnimatedSection id="nutrition" className="relative py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <DotGrid />
      <NoiseOverlay />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">03</span>
              <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Wheat className="w-3.5 h-3.5 mr-1" />Nutrition & Ingredients</Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">Simple &<br /><span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Transparent</span></motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">We believe you deserve to know exactly what you&apos;re eating. Our ingredients are simple, natural, and clearly listed.</motion.p>
            <motion.div variants={fadeUp} className="mt-6 p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800">
              <h4 className="font-bold text-amber-900 dark:text-amber-200 mb-3 flex items-center gap-2"><span className="text-lg">📋</span> Ingredients</h4>
              <div className="flex flex-wrap gap-2">
                {INGREDIENTS_LIST.map((item, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-amber-800 dark:text-amber-300 shadow-sm border border-amber-100 dark:border-amber-800">{item}</span>
                ))}
              </div>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
            {NUTRITION_FACTS.map((fact, i) => (
              <Card key={i} className="border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl bg-gradient-to-br from-white to-amber-50/30 dark:from-gray-800 dark:to-amber-900/10">
                <CardContent className="p-5 md:p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-3"><fact.icon className="w-6 h-6 text-amber-600 dark:text-amber-400" /></div>
                  <div className="text-3xl font-extrabold text-amber-900 dark:text-amber-100">{fact.value}<span className="text-base font-medium text-amber-600 dark:text-amber-400">{fact.unit}</span></div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">{fact.label}</div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">per serving</div>
                </CardContent>
              </Card>
            ))}
            <div className="col-span-2 p-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-100 dark:border-green-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-green-600 dark:text-green-400" /></div>
              <div><div className="text-sm font-bold text-green-900 dark:text-green-300">Allergen-Friendly</div><div className="text-xs text-green-700 dark:text-green-400">No nuts, dairy, or gluten-containing ingredients</div></div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Image Magnifier (zoom lens on hover) ─────────── */
function ImageMagnifier({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [showLens, setShowLens] = useState(false)
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 })
  const [bgPos, setBgPos] = useState('0% 0%')
  const imgRef = useRef<HTMLImageElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imgRef.current) return
    const rect = imgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const xPercent = (x / rect.width) * 100
    const yPercent = (y / rect.height) * 100
    setLensPos({ x, y })
    setBgPos(`${xPercent}% ${yPercent}%`)
  }

  return (
    <div className={`relative overflow-hidden ${className}`} onMouseEnter={() => setShowLens(true)} onMouseLeave={() => setShowLens(false)} onMouseMove={handleMouseMove}>
      <img ref={imgRef} src={src} alt={alt} className="w-full h-full object-cover" draggable={false} />
      {showLens && (
        <div className="absolute w-28 h-28 rounded-full border-2 border-white shadow-xl pointer-events-none z-20 opacity-90" style={{ left: lensPos.x - 56, top: lensPos.y - 56, backgroundImage: `url(${src})`, backgroundSize: '250% 250%', backgroundPosition: bgPos, backgroundRepeat: 'no-repeat' }} />
      )}
    </div>
  )
}

/* ─────────── Gallery Section ─────────── */
function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [currentImg, setCurrentImg] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)

  useEffect(() => {
    const updateItemsPerView = () => { if (window.innerWidth < 640) setItemsPerView(1); else if (window.innerWidth < 1024) setItemsPerView(2); else setItemsPerView(3) }
    updateItemsPerView(); window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const maxIndex = Math.max(0, GALLERY_IMAGES.length - itemsPerView)

  return (
    <AnimatedSection id="gallery" className="relative py-12 md:py-20 bg-gradient-to-b from-white to-amber-50/30 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">04</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Sparkles className="w-3.5 h-3.5 mr-1" />Gallery</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">A Feast for<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> the Eyes</span></motion.h2>
        </div>

        <motion.div variants={fadeUp} className="mb-12">
          <h3 className="text-center text-sm font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-4">Before & After</h3>
          <div className="max-w-2xl mx-auto"><ImageComparisonSlider beforeSrc="/images/raw-banana-slices.png" afterSrc="/images/crispy-banana-chips.png" beforeLabel="Raw Sliced Bananas" afterLabel="Crispy Banana Chips" /></div>
        </motion.div>

        <motion.div variants={fadeUp} className="relative">
          <div className="overflow-hidden rounded-2xl">
            <motion.div className="flex" animate={{ x: `-${currentImg * (100 / itemsPerView)}%` }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
              {GALLERY_IMAGES.map((img, i) => (
                <div key={i} className="flex-shrink-0 px-2" style={{ width: `${100 / itemsPerView}%` }}>
                  <motion.div className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-[4/3]" whileHover={{ scale: 0.97 }} onClick={() => setSelectedIndex(i)}>
                    <ImageMagnifier src={img.src} alt={img.alt} className="w-full h-full aspect-[4/3]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300"><p className="text-white font-semibold text-sm">{img.caption}</p></div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={() => setCurrentImg(Math.max(currentImg - 1, 0))} disabled={currentImg === 0} className="rounded-full border-amber-200 dark:border-gray-600 hover:bg-amber-50 dark:hover:bg-gray-700 disabled:opacity-30" aria-label="Previous image"><ChevronLeft className="w-5 h-5 text-amber-700 dark:text-amber-400" /></Button>
            <div className="flex gap-2">{Array.from({ length: maxIndex + 1 }, (_, i) => (<button key={i} onClick={() => setCurrentImg(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentImg ? 'bg-amber-500 w-8' : 'bg-amber-200 dark:bg-gray-600 hover:bg-amber-300'}`} aria-label={`Go to page ${i + 1}`} />))}</div>
            <Button variant="outline" size="icon" onClick={() => setCurrentImg(Math.min(currentImg + 1, maxIndex))} disabled={currentImg >= maxIndex} className="rounded-full border-amber-200 dark:border-gray-600 hover:bg-amber-50 dark:hover:bg-gray-700 disabled:opacity-30" aria-label="Next image"><ChevronRight className="w-5 h-5 text-amber-700 dark:text-amber-400" /></Button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedIndex(null)}>
            <motion.img initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} src={GALLERY_IMAGES[selectedIndex].src} alt={GALLERY_IMAGES[selectedIndex].alt} className="max-w-full max-h-[85vh] object-contain rounded-2xl" onClick={(e) => e.stopPropagation()} />
            <button onClick={() => setSelectedIndex(null)} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"><X size={32} /></button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">{GALLERY_IMAGES[selectedIndex].caption}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  )
}

/* ─────────── Video Section (with progress bar + fullscreen) ─────────── */
function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const togglePlay = () => { if (!videoRef.current) return; if (isPlaying) videoRef.current.pause(); else videoRef.current.play(); setIsPlaying(!isPlaying) }
  const toggleMute = () => { if (!videoRef.current) return; videoRef.current.muted = !isMuted; setIsMuted(!isMuted) }

  const toggleFullscreen = async () => {
    if (!containerRef.current) return
    try {
      if (!document.fullscreenElement) { await containerRef.current.requestFullscreen(); setIsFullscreen(true) }
      else { await document.exitFullscreen(); setIsFullscreen(false) }
    } catch { /* not supported */ }
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const updateProgress = () => { if (video.duration) setProgress((video.currentTime / video.duration) * 100) }
    video.addEventListener('timeupdate', updateProgress)
    return () => video.removeEventListener('timeupdate', updateProgress)
  }, [])

  const seekTo = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    videoRef.current.currentTime = pct * videoRef.current.duration
  }

  return (
    <AnimatedSection id="video" className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-50 dark:from-[#78350f] dark:via-[#451a03] dark:to-[#78350f]">
      <div className="absolute inset-0 opacity-5"><div className="absolute top-10 left-10 text-[8rem]">🍌</div><div className="absolute bottom-10 right-10 text-[10rem]">🍌</div></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-400/20">05</span>
            <Badge className="bg-amber-100 dark:bg-amber-400/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-400/30"><Play className="w-3.5 h-3.5 mr-1" />Watch</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-white tracking-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>See the<span className="bg-gradient-to-r from-amber-500 to-yellow-600 dark:from-yellow-300 dark:to-amber-400 bg-clip-text text-transparent"> Swalty</span></motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-gray-600 dark:text-amber-200/60 text-lg">Watch how we craft Swalty Banana Chips — from farm to pack</motion.p>
        </div>

        <motion.div ref={containerRef} variants={fadeUp} className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 group/video bg-black">
          <video ref={videoRef} src="/video/promo.mp4" muted={isMuted} loop playsInline autoPlay className="w-full aspect-video object-cover" onClick={togglePlay} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
          {/* Subtle bottom gradient like the review video */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-amber-900/50 to-transparent" />
          <AnimatePresence>
            {!isPlaying && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer" onClick={togglePlay}>
                <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-2xl"><Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="white" /></motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Controls bar with progress */}
          {isPlaying && (
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-8 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer mb-3 group/progress hover:h-2.5 transition-all" onClick={seekTo}>
                <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full relative transition-all" style={{ width: `${progress}%` }}>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={togglePlay} className="text-white/80 hover:text-white transition-colors"><Pause className="w-6 h-6" /></button>
                  <button onClick={toggleMute} className="text-white/80 hover:text-white transition-colors">{isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}</button>
                </div>
                <button onClick={toggleFullscreen} className="text-white/80 hover:text-white transition-colors">{isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Process Section (with flavor tabs) ─────────── */
function ProcessSection() {
  const [activeFlavor, setActiveFlavor] = useState<'sweet' | 'salty'>('salty')
  const steps = activeFlavor === 'sweet' ? PROCESS_STEPS_SWEET : PROCESS_STEPS_SALTY

  return (
    <AnimatedSection id="process" className="relative py-12 md:py-20 bg-gradient-to-b from-amber-50/30 to-white dark:from-gray-800/30 dark:to-gray-900 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">06</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Clock className="w-3.5 h-3.5 mr-1" />Our Process</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">From Farm to<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Your Hands</span></motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">Every step is crafted with care to deliver the freshest, crispiest banana chips.</motion.p>

          {/* Flavor Tab Switcher */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mt-8">
            <button onClick={() => setActiveFlavor('salty')} className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${activeFlavor === 'salty' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-400/30 scale-105' : 'bg-amber-100 dark:bg-gray-700 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-gray-600'}`}>
              🧂 Salty <Badge className={`ml-1 text-[10px] px-1.5 py-0 ${activeFlavor === 'salty' ? 'bg-white/20 text-white border-white/30' : 'bg-amber-200 dark:bg-gray-600 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-gray-500'}`}>Original</Badge>
            </button>
            <button onClick={() => setActiveFlavor('sweet')} className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${activeFlavor === 'sweet' ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-amber-900 shadow-lg shadow-yellow-400/30 scale-105' : 'bg-amber-100 dark:bg-gray-700 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-gray-600'}`}>
              🍯 Sweet <Badge className={`ml-1 text-[10px] px-1.5 py-0 ${activeFlavor === 'sweet' ? 'bg-white/20 text-amber-900 border-white/30' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800'}`}>New</Badge>
            </button>
          </motion.div>
        </div>

        {/* Steps Timeline */}
        <AnimatePresence mode="wait">
          <motion.div key={activeFlavor} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            {/* Mobile: vertical timeline */}
            <div className="lg:hidden relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-amber-100 dark:bg-gray-700">
                <div className="w-full bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" style={{ height: '100%' }} />
              </div>
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="relative flex items-start gap-5 pl-2">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-400/30 text-white font-bold text-xs z-10 ring-4 ring-white dark:ring-gray-900">{step.step}</div>
                    <Card className="flex-1 border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 hover:shadow-xl transition-shadow duration-300 rounded-2xl bg-white dark:bg-gray-800">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2"><span className="text-xl">{step.icon}</span><h3 className="text-lg font-bold text-amber-900 dark:text-amber-100">{step.title}</h3></div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Desktop: alternating timeline */}
            <div className="hidden lg:block relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-100 dark:bg-gray-700 -translate-x-1/2">
                <div className="w-full bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" style={{ height: '100%' }} />
              </div>
              <div className="space-y-10">
                {steps.map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className={`relative flex items-center gap-12 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <Card className="inline-block border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl bg-white dark:bg-gray-800">
                        <CardContent className="p-6 md:p-8">
                          <div className="text-3xl mb-3">{step.icon}</div>
                          <div className="text-xs font-bold text-amber-500 dark:text-amber-400 tracking-widest mb-1">STEP {step.step}</div>
                          <h3 className="text-xl font-bold text-amber-900 dark:text-amber-100 mb-2">{step.title}</h3>
                          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">{step.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-400/30 text-white font-bold text-sm z-10 ring-4 ring-white dark:ring-gray-900">{step.step}</div>
                    <div className="flex-1" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </AnimatedSection>
  )
}

/* ─────────── Review Form Modal ─────────── */
function ReviewFormModal({ open, onClose, onSubmitted }: { open: boolean; onClose: () => void; onSubmitted?: () => void }) {
  const [form, setForm] = useState({ name: '', location: '', text: '' })
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [wasOpen, setWasOpen] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; location?: string; rating?: string; text?: string }>({})

  if (open && !wasOpen) { setSuccess(false); setSubmitting(false); setRating(0); setForm({ name: '', location: '', text: '' }); setErrors({}); setWasOpen(true) }
  if (!open && wasOpen) { setWasOpen(false) }

  const handleClose = () => { if (success && onSubmitted) onSubmitted(); onClose() }

  const validate = () => {
    const errs: { name?: string; location?: string; rating?: string; text?: string } = {}
    if (!form.name.trim()) errs.name = 'Please enter your name'
    if (!form.location.trim()) errs.location = 'Please enter your location'
    if (!rating || rating < 1) errs.rating = 'Please select a rating'
    if (!form.text.trim()) errs.text = 'Please write your review'
    else if (form.text.trim().length < 10) errs.text = 'Review must be at least 10 characters'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, rating }) })
      if (res.ok) { setSuccess(true); setForm({ name: '', location: '', text: '' }); setRating(0); toast({ title: 'Review Submitted!', description: 'Thank you for sharing your experience!', type: 'success' }); if (onSubmitted) onSubmitted() }
      else { toast({ title: 'Submission Failed', description: 'Something went wrong. Please try again.', type: 'error' }) }
    } catch { toast({ title: 'Submission Failed', description: 'Something went wrong. Please try again.', type: 'error' }) }
    setSubmitting(false)
  }

  const isFormComplete = form.name.trim() && form.location.trim() && rating >= 1 && form.text.trim().length >= 10

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={handleClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {success ? (
              <div className="p-8 text-center relative">
                <ConfettiBurst />
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}><div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4"><CheckCircle2 className="w-10 h-10 text-green-500" /></div></motion.div>
                <h3 className="text-2xl font-extrabold text-amber-900 dark:text-amber-300 mb-2">Thank You! 🎉</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Your review means the world to us! It helps other snack lovers discover Swalty.</p>
                <Button onClick={handleClose} className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full font-bold px-8">Done</Button>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-6 rounded-t-3xl">
                  <div className="flex items-center justify-between"><div><h3 className="text-xl font-extrabold text-amber-900">Write a Review</h3><p className="text-amber-800/70 text-sm">Share your Swalty experience!</p></div><button onClick={handleClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><X className="w-4 h-4 text-amber-900" /></button></div>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Your Name <span className="text-red-400">*</span></label>
                    <Input required value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: undefined }) }} placeholder="Juan Dela Cruz" className={`bg-amber-50/50 dark:bg-gray-700 focus:ring-amber-300 dark:text-white ${errors.name ? 'border-red-400 focus:ring-red-300' : 'border-amber-100 dark:border-gray-600'}`} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Location <span className="text-red-400">*</span></label>
                    <Input required value={form.location} onChange={(e) => { setForm({ ...form, location: e.target.value }); if (errors.location) setErrors({ ...errors, location: undefined }) }} placeholder="Cebu City" className={`bg-amber-50/50 dark:bg-gray-700 focus:ring-amber-300 dark:text-white ${errors.location ? 'border-red-400 focus:ring-red-300' : 'border-amber-100 dark:border-gray-600'}`} />
                    {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Your Rating <span className="text-red-400">*</span></label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => { setRating(star); if (errors.rating) setErrors({ ...errors, rating: undefined }) }} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} className="p-0.5 transition-transform hover:scale-125">
                          <Star className={`w-8 h-8 transition-colors ${(hoverRating || rating) >= star ? 'text-yellow-400 fill-yellow-400' : errors.rating ? 'text-red-300 dark:text-red-400' : 'text-gray-300 dark:text-gray-600'}`} />
                        </button>
                      ))}
                      <span className="ml-2 text-sm font-semibold text-amber-700 dark:text-amber-300">{rating > 0 ? `${rating}/5` : ''}</span>
                    </div>
                    {errors.rating && <p className="text-xs text-red-500 mt-1">{errors.rating}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-amber-900 dark:text-amber-300 mb-1.5 block">Your Review <span className="text-red-400">*</span></label>
                    <textarea required value={form.text} onChange={(e) => { setForm({ ...form, text: e.target.value }); if (errors.text) setErrors({ ...errors, text: undefined }) }} placeholder="Tell us what you think about Swalty Banana Chips..." rows={4} className={`w-full bg-amber-50/50 dark:bg-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-amber-300 focus:outline-none focus:ring-2 dark:text-white resize-none ${errors.text ? 'border border-red-400 focus:ring-red-300' : 'border border-amber-100 dark:border-gray-600'}`} />
                    {errors.text && <p className="text-xs text-red-500 mt-1">{errors.text}</p>}
                    <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">{form.text.trim().length}/10 characters minimum</p>
                  </div>
                  <Button type="submit" disabled={submitting} className={`w-full rounded-full font-bold py-6 text-base shadow-lg transition-all ${isFormComplete ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 shadow-amber-400/25 hover:shadow-amber-400/40' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 shadow-none cursor-not-allowed'}`}>{submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Review'}</Button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Reviews Types & Card ─────────── */
type UserReview = { id: string; name: string; location: string; rating: number; text: string; avatar: string; createdAt: string }

function ReviewCard({ review, onReadMore }: { review: UserReview; onReadMore: (review: UserReview) => void }) {
  const textRef = useRef<HTMLParagraphElement>(null)
  const [isLong, setIsLong] = useState(false)

  useEffect(() => {
    if (textRef.current) {
      setIsLong(textRef.current.scrollHeight > textRef.current.clientHeight + 2)
    }
  }, [review.text])

  return (
    <Card className="h-full border-0 shadow-lg shadow-amber-900/5 dark:shadow-black/20 rounded-2xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl border border-white/30 dark:border-gray-700/30 hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardContent className="p-6 md:p-8 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <Quote className="w-8 h-8 text-amber-400 dark:text-amber-500" />
          <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800 text-[10px] px-2 py-0.5"><CheckCircle2 className="w-3 h-3 mr-1" />Verified</Badge>
        </div>
        <p ref={textRef} className="text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 min-h-[5.5em]">&ldquo;{review.text}&rdquo;</p>
        <div className="h-7 mt-2">
          {isLong ? (
            <button
              onClick={() => onReadMore(review)}
              className="text-sm font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors inline-flex items-center gap-1"
            >
              <ChevronDown className="w-3.5 h-3.5" />Read more
            </button>
          ) : (
            <span className="invisible text-sm font-semibold inline-flex items-center gap-1"><ChevronDown className="w-3.5 h-3.5" />Read more</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-auto pt-4">
          {[...Array(5)].map((_, j) => (
            <Star key={j} className={`w-4 h-4 ${j < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 dark:text-gray-600'}`} />
          ))}
        </div>
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-amber-100/50 dark:border-gray-700/50">
          <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-xl">{review.avatar || '🧑'}</div>
          <div className="flex-1">
            <div className="font-semibold text-amber-900 dark:text-amber-200 text-sm">{review.name}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{review.location}</div>
          </div>
          <div className="text-[10px] text-gray-400 dark:text-gray-500 whitespace-nowrap">{new Date(review.createdAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ─────────── Review Detail Modal ─────────── */
function ReviewDetailModal({ review, open, onClose }: { review: UserReview | null; open: boolean; onClose: () => void }) {
  if (!review) return null
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">{review.avatar || '🧑'}</div>
                  <div>
                    <div className="font-bold text-amber-900">{review.name}</div>
                    <div className="text-amber-800/70 text-sm flex items-center gap-1"><MapPin className="w-3 h-3" />{review.location}</div>
                  </div>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"><X className="w-4 h-4 text-amber-900" /></button>
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-5 h-5 ${j < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 dark:text-gray-600'}`} />
                ))}
                <span className="ml-2 text-sm font-semibold text-amber-700 dark:text-amber-300">{review.rating}/5</span>
              </div>
              <div className="relative">
                <Quote className="w-10 h-10 text-amber-200 dark:text-amber-700 absolute -top-2 -left-2" />
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed pl-6">&ldquo;{review.text}&rdquo;</p>
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500 pt-2 border-t border-amber-100/50 dark:border-gray-700/50">
                {new Date(review.createdAt).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Reviews Section (customer reviews only + write review) ─────────── */

function ReviewsSection() {
  const [page, setPage] = useState(0)
  const [reviewModalOpen, setReviewModalOpen] = useState(false)
  const [userReviews, setUserReviews] = useState<UserReview[]>([])
  const [cardsPerPage, setCardsPerPage] = useState(1)
  const [detailReview, setDetailReview] = useState<UserReview | null>(null)

  // Responsive: detect how many cards per page
  useEffect(() => {
    const update = () => setCardsPerPage(window.innerWidth >= 768 ? 2 : 1)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Fetch real customer reviews
  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const res = await fetch('/api/review')
        if (res.ok && !cancelled) {
          const data = await res.json()
          setUserReviews(data.reviews || [])
        }
      } catch { /* ignore */ }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const totalPages = Math.max(1, Math.ceil(userReviews.length / cardsPerPage))

  // Clamp page to valid range (derived value instead of effect)
  const safePage = Math.min(page, totalPages - 1)

  // Auto-advance carousel
  useEffect(() => {
    if (userReviews.length <= cardsPerPage) return
    const timer = setInterval(() => {
      setPage((p) => (p + 1) % totalPages)
    }, 5000)
    return () => clearInterval(timer)
  }, [userReviews.length, cardsPerPage, totalPages])

  const next = () => setPage((p) => (p + 1) % totalPages)
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages)

  const handleReviewSubmitted = () => {
    fetch('/api/review')
      .then((res) => res.json())
      .then((data) => { if (data.reviews) setUserReviews(data.reviews) })
      .catch(() => { /* ignore */ })
  }

  // Calculate avg rating
  const avgRating = userReviews.length > 0
    ? (userReviews.reduce((sum, r) => sum + r.rating, 0) / userReviews.length).toFixed(1)
    : null

  return (
    <AnimatedSection id="reviews" className="relative py-12 md:py-20 bg-amber-50/50 dark:bg-gray-800/30 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">07</span>
            <Badge className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Star className="w-3.5 h-3.5 mr-1" />Reviews</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">Loved by<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Thousands</span></motion.h2>
          {userReviews.length > 0 && avgRating && (
            <motion.div variants={fadeUp} className="mt-4 flex items-center justify-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-5 h-5 ${j < Math.round(Number(avgRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 dark:text-gray-600'}`} />
                ))}
              </div>
              <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">{avgRating} out of 5</span>
              <span className="text-sm text-gray-400 dark:text-gray-500">·</span>
              <span className="text-sm text-amber-600 dark:text-amber-400 font-medium">{userReviews.length} review{userReviews.length !== 1 ? 's' : ''}</span>
            </motion.div>
          )}
        </div>

        {userReviews.length === 0 ? (
          /* Empty state */
          <motion.div variants={fadeUp} className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-12 h-12 text-amber-400 dark:text-amber-500" />
            </div>
            <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-2">No Reviews Yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">Be the first to share your Swalty experience! Your review helps other snack lovers discover the crunch.</p>
          </motion.div>
        ) : (
          <motion.div variants={fadeUp} className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={safePage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="grid gap-6"
                style={{ gridTemplateColumns: `repeat(${cardsPerPage}, 1fr)` }}
              >
                {userReviews
                  .slice(safePage * cardsPerPage, safePage * cardsPerPage + cardsPerPage)
                  .map((review, i) => (
                    <ReviewCard key={review.id || `review-${i}`} review={review} onReadMore={setDetailReview} />
                  ))}
              </motion.div>
            </AnimatePresence>

            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button variant="outline" size="icon" onClick={prev} className="rounded-full border-amber-200 dark:border-gray-600 hover:bg-amber-50 dark:hover:bg-gray-700" aria-label="Previous page"><ChevronLeft className="w-5 h-5 text-amber-700 dark:text-amber-400" /></Button>
                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => setPage(i)} className={`h-2.5 rounded-full transition-all duration-300 ${i === safePage ? 'bg-amber-500 w-8' : 'bg-amber-200 dark:bg-gray-600 hover:bg-amber-300 w-2.5'}`} aria-label={`Go to page ${i + 1}`} />
                  ))}
                </div>
                <Button variant="outline" size="icon" onClick={next} className="rounded-full border-amber-200 dark:border-gray-600 hover:bg-amber-50 dark:hover:bg-gray-700" aria-label="Next page"><ChevronRight className="w-5 h-5 text-amber-700 dark:text-amber-400" /></Button>
              </div>
            )}
          </motion.div>
        )}

        {/* Write a Review Button */}
        <motion.div variants={fadeUp} className="mt-12 flex justify-center">
          <motion.button onClick={() => setReviewModalOpen(true)} className="group relative flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 font-bold text-lg shadow-xl shadow-amber-400/25 hover:shadow-amber-400/40 transition-all" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} aria-label="Write a review">
            <MessageCircle className="w-5 h-5" />
            Write a Review
            <span className="text-amber-800/50 text-sm font-normal">Share your experience</span>
          </motion.button>
        </motion.div>
      </div>
      <ReviewFormModal open={reviewModalOpen} onClose={() => setReviewModalOpen(false)} onSubmitted={handleReviewSubmitted} />
      <ReviewDetailModal review={detailReview} open={!!detailReview} onClose={() => setDetailReview(null)} />
    </AnimatedSection>
  )
}

/* ─────────── FAQ Section ─────────── */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <AnimatedSection id="faq" className="relative py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-100/30 dark:bg-yellow-900/10 rounded-full blur-3xl" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">08</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><CircleDot className="w-3.5 h-3.5 mr-1" />FAQ</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">Frequently Asked<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Questions</span></motion.h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div key={i} variants={fadeUp}>
              <div className={`rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === i ? 'border-amber-200 dark:border-amber-700 shadow-lg shadow-amber-900/5 dark:shadow-black/20 bg-amber-50/50 dark:bg-amber-900/20' : 'border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-amber-100 dark:hover:border-gray-600 hover:shadow-md'}`}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-5 md:p-6 text-left">
                  <span className={`font-semibold pr-4 transition-colors ${openIndex === i ? 'text-amber-900 dark:text-amber-200' : 'text-gray-800 dark:text-gray-200'}`}>{item.q}</span>
                  <motion.div animate={{ rotate: openIndex === i ? 45 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === i ? 'bg-amber-500 text-white' : 'bg-amber-100 dark:bg-gray-700 text-amber-600 dark:text-amber-400'}`}><X className="w-4 h-4" /></div>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
                      <div className="px-5 md:px-6 pb-5 md:pb-6 text-gray-600 dark:text-gray-300 leading-relaxed text-sm border-t border-amber-100 dark:border-gray-700 pt-4">{item.a}</div>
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

/* ─────────── Product Variants Section ─────────── */
function ProductVariantsSection() {
  const [selectedVariant, setSelectedVariant] = useState(1)

  return (
    <AnimatedSection id="products" className="relative py-12 md:py-20 bg-gradient-to-b from-amber-50/30 to-white dark:from-gray-800/30 dark:to-gray-900 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">09</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><ShoppingBag className="w-3.5 h-3.5 mr-1" />Products</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">Grab Your<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Swalty</span></motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">Our signature 120g pack in 2 delicious flavors — Salty 🧂 & Sweet 🍯. Buy more, save more!</motion.p>

          {/* Flavor Showcase */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            {FLAVORS.map((flavor, i) => (
              <motion.div key={flavor.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15 }} className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg shadow-amber-900/5 border border-amber-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${flavor.color} flex items-center justify-center shadow-md`}>
                  <span className="text-lg">{flavor.icon}</span>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-amber-900 dark:text-amber-100 text-sm">{flavor.name}</span>
                    {flavor.tag === 'New' && <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800 text-[10px] px-1.5 py-0">{flavor.tag}</Badge>}
                    {flavor.tag === 'Original' && <Badge className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 text-[10px] px-1.5 py-0">{flavor.tag}</Badge>}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{flavor.description}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {PRODUCT_VARIANTS.map((variant, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className={`relative overflow-hidden rounded-2xl transition-all duration-500 cursor-pointer group ${selectedVariant === i ? 'border-2 border-amber-400 shadow-xl shadow-amber-400/20 scale-[1.02]' : 'border border-gray-100 dark:border-gray-700 shadow-lg shadow-amber-900/5 dark:shadow-black/20 hover:shadow-xl hover:border-amber-200 dark:hover:border-gray-500'}`} style={selectedVariant === i ? { background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #f59e0b, #eab308) border-box', borderWidth: '2px', borderStyle: 'solid', borderColor: 'transparent' } : undefined} onClick={() => setSelectedVariant(i)}>
                {variant.popular && (<div className="absolute top-4 right-4 z-10"><Badge className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 border-0 font-bold shadow-md animate-[pulse_2s_ease-in-out_infinite]"><Crown className="w-3 h-3 mr-1" />Best Value</Badge></div>)}
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="text-5xl mb-4">{variant.icon}</div>
                  <h3 className="text-xl font-bold text-amber-900 dark:text-amber-100 mb-1">{variant.name}</h3>
                  <div className="text-sm text-amber-600 dark:text-amber-400 font-medium mb-2">{variant.weight}</div>
                  <div className="text-4xl font-extrabold text-amber-600 dark:text-amber-400 mb-3 animate-[pulse_3s_ease-in-out_infinite]">{variant.price}</div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">{variant.description}</p>
                  <div className="space-y-2 mb-6">{variant.features.map((feat, j) => (<div key={j} className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300"><CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />{feat}</div>))}</div>
                  <Button onClick={(e) => { e.stopPropagation(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className={`w-full rounded-full font-bold ${selectedVariant === i ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 shadow-lg shadow-amber-400/25' : 'bg-amber-100 dark:bg-gray-700 text-amber-800 dark:text-amber-200 hover:bg-amber-200 dark:hover:bg-gray-600'}`}>Visit Us</Button>
                </CardContent>
              </Card>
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
    try { await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); toast({ title: 'Subscribed!', description: 'You\'ll receive the latest Swalty updates.', type: 'success' }) } catch { toast({ title: 'Oops!', description: 'Something went wrong. Please try again.', type: 'error' }) }
    setSubmitted(true); setEmail(''); setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <AnimatedSection id="newsletter" className="relative py-10 md:py-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #eab308 50%, #f59e0b 100%)' }}>
      <div className="absolute inset-0 opacity-10"><div className="absolute top-0 left-[20%] text-[10rem]">🍌</div><div className="absolute bottom-0 right-[15%] text-[8rem]">🍌</div></div>
      <SparkleParticles />
      <NoiseOverlay />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h3 variants={fadeUp} className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-amber-900">Stay in the Loop</motion.h3>
        <motion.p variants={fadeUp} className="mt-3 text-amber-800/70 max-w-lg mx-auto">Get exclusive offers, new flavor announcements, and banana chip tips delivered straight to your inbox.</motion.p>
        <motion.div variants={fadeUp} className="mt-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-xl"><CheckCircle2 className="w-5 h-5 text-green-500" /><span className="text-amber-900 font-semibold">Thanks for subscribing!</span></motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 bg-white/90 border-0 rounded-full px-5 py-3 text-amber-900 placeholder:text-amber-400/60 focus:ring-2 focus:ring-amber-300" />
                <Button type="submit" className="bg-amber-900 hover:bg-amber-800 text-white rounded-full px-6 py-3 font-bold shadow-lg shadow-amber-900/20 group">Subscribe<Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Store Locator Section ─────────── */
function StoreLocatorSection() {
  return (
    <AnimatedSection id="stores" className="relative py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <NoiseOverlay />
      {/* CSS-only decorative map background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #f59e0b 1px, transparent 1px), radial-gradient(circle at 60% 70%, #f59e0b 1px, transparent 1px), radial-gradient(circle at 80% 20%, #f59e0b 0.5px, transparent 0.5px), radial-gradient(circle at 40% 80%, #f59e0b 0.5px, transparent 0.5px)', backgroundSize: '60px 60px, 80px 80px, 40px 40px, 50px 50px' }} />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">10</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><MapPin className="w-3.5 h-3.5 mr-1" />Where to Buy</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">Find Swalty<span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent"> Near You</span></motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">Come visit us and grab your Swalty fresh!</motion.p>
        </div>

        <motion.div variants={fadeUp} className="max-w-2xl mx-auto">
          <SpotlightCard className="rounded-2xl">
            <Card className="border-0 shadow-xl shadow-amber-900/10 dark:shadow-black/20 hover:shadow-2xl transition-all duration-300 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm overflow-hidden group">
              <div className="h-2 bg-gradient-to-r from-amber-400 to-yellow-500" />
              <CardContent className="p-8 md:p-10">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-400/20">
                    <MapPin className="w-8 h-8 text-amber-900" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-1">Swalty @ UC South Campus</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">Open Daily</span>
                    </div>
                    <div className="space-y-2 text-gray-600 dark:text-gray-300">
                      <div className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold text-sm mt-0.5">📍</span>
                        <span>University of Cebu South Campus</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold text-sm mt-0.5">🏢</span>
                        <span>New Building, 9th Floor, Room 901</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold text-sm mt-0.5">🌆</span>
                        <span>Cebu City, Philippines</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-amber-100/50 dark:border-gray-700/50 flex items-center justify-between">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Drop by anytime — we'd love to see you!</p>
                  <a href="https://maps.google.com/?q=University+of+Cebu+Pardo+and+Talisay" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors group/link">
                    Get Directions <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── CTA / Contact Section ─────────── */
function ContactSection() {
  return (
    <AnimatedSection id="contact" className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-br from-amber-50 via-amber-100 to-yellow-50 dark:from-[#78350f] dark:to-[#451a03]">
      <FloatingChips />
      <NoiseOverlay />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-400/20">11</span>
              <Badge className="bg-amber-100 dark:bg-yellow-400/20 text-amber-700 dark:text-yellow-300 border-amber-200 dark:border-yellow-400/30"><MapPin className="w-3.5 h-3.5 mr-1" />Visit Us</Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-white tracking-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>Get Your<span className="bg-gradient-to-r from-amber-500 to-yellow-600 dark:from-yellow-300 dark:to-amber-400 bg-clip-text text-transparent"> Swalty Fix</span></motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-gray-600 dark:text-amber-200/60 text-lg leading-relaxed">Walk-in only! Visit us at UC South Campus, Room 901 to get your Swalty Banana Chips. No online orders — just come on over and grab yours fresh!</motion.p>
            <motion.div variants={fadeUp} className="mt-8 space-y-4">
              <a href="tel:09282403319" className="flex items-center gap-4 p-4 rounded-2xl bg-amber-100/80 dark:bg-white/5 backdrop-blur-sm hover:bg-amber-200/80 dark:hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><Phone className="w-5 h-5 text-white" /></div>
                <div><div className="text-xs text-amber-700/60 dark:text-amber-200/50">Call or Text</div><div className="text-amber-900 dark:text-white font-semibold">0928-240-3319</div></div>
              </a>
              <a href="mailto:swaltybananachips@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-amber-100/80 dark:bg-white/5 backdrop-blur-sm hover:bg-amber-200/80 dark:hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><Mail className="w-5 h-5 text-white" /></div>
                <div><div className="text-xs text-amber-700/60 dark:text-amber-200/50">Email</div><div className="text-amber-900 dark:text-white font-semibold">swaltybananachips@gmail.com</div></div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-amber-100/80 dark:bg-white/5 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg"><MapPin className="w-5 h-5 text-white" /></div>
                <div><div className="text-xs text-amber-700/60 dark:text-amber-200/50">Location</div><div className="text-amber-900 dark:text-white font-semibold text-sm">Vizkaya Zen Residences, Calajoan, Minglanilla, Cebu 6046</div></div>
              </div>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 group">
              <ShimmerImage src="/images/promo.jpg" alt="Swalty Banana Chips" className="w-full aspect-[4/3] transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/50 to-transparent" />
            </div>
            <motion.div className="absolute -top-4 -right-4 md:top-6 md:right-6 bg-gradient-to-br from-amber-400 to-yellow-500 text-amber-900 rounded-2xl p-5 shadow-xl backdrop-blur-sm animate-[pulse_3s_ease-in-out_infinite]" variants={scaleIn} whileHover={{ scale: 1.05, rotate: 3 }}>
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

/* ─────────── Chatbot Widget (improved loading) ─────────── */
function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([{ role: 'assistant', content: 'Hi there! 🍌 I\'m Swalty\'s assistant. Ask me anything about our banana chips!' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim(); setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: userMsg, history: messages.slice(-6) }) })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I couldn\'t process that.' }]); if (!open) setUnreadCount((c) => c + 1)
    } catch { setMessages((prev) => [...prev, { role: 'assistant', content: 'Oops! Something went wrong. Please try again.' }]); if (!open) setUnreadCount((c) => c + 1) }
    finally { setLoading(false) }
  }

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }) }, [messages])

  return (
    <>
      <motion.button onClick={() => { setOpen(!open); if (!open) setUnreadCount(0) }} className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-yellow-400 text-amber-900 shadow-xl shadow-amber-400/30 hover:shadow-amber-400/50 flex items-center justify-center transition-shadow relative" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Chat with us">
        {unreadCount > 0 && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-lg">{unreadCount > 9 ? '9+' : unreadCount}</motion.div>}
        <AnimatePresence mode="wait">
          {open ? (<motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X className="w-6 h-6" /></motion.div>) : (<motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative"><MessageCircle className="w-6 h-6" />{unreadCount > 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />}</motion.div>)}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.2 }} className="fixed bottom-24 left-6 z-40 w-[340px] max-w-[calc(100vw-3rem)] bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-amber-900/10 dark:shadow-black/30 border border-amber-100 dark:border-gray-700 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-yellow-400 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><Bot className="w-5 h-5 text-amber-900" /></div>
              <div><div className="font-bold text-amber-900 text-sm">Swalty Assistant</div><div className="text-amber-800/70 text-xs">Ask about our banana chips!</div></div>
            </div>
            <div ref={scrollRef} className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-br-sm' : 'bg-amber-50 dark:bg-gray-700 text-amber-900 dark:text-amber-200 rounded-bl-sm'}`}>{msg.content}</div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-amber-50 dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-sm">🍌</span>
                      <div className="w-20 h-4 bg-amber-200 dark:bg-gray-600 rounded-full overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 animate-[shimmer_1.5s_ease-in-out_infinite]" style={{ backgroundSize: '200% 100%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-3 border-t border-amber-100 dark:border-gray-700">
              <form onSubmit={(e) => { e.preventDefault(); sendMessage() }} className="flex gap-2">
                <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about Swalty..." className="flex-1 bg-amber-50/50 dark:bg-gray-700 border-amber-100 dark:border-gray-600 focus:ring-amber-300 text-sm dark:text-white" disabled={loading} />
                <Button type="submit" size="icon" disabled={loading || !input.trim()} className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 hover:from-amber-600 hover:to-yellow-500 rounded-xl flex-shrink-0"><Send className="w-4 h-4" /></Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ─────────── Sticky CTA Bar (appears after scrolling past hero) ─────────── */
function StickyCTABar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[45] lg:hidden"
        >
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-amber-100 dark:border-gray-700 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-yellow-400/50 flex-shrink-0">
                  <img src="/images/logo.jpg" alt="Swalty" className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-amber-900 dark:text-amber-200 truncate">Swalty Banana Chips</p>
                  <p className="text-xs text-amber-600 dark:text-amber-400">Starting at ₱35</p>
                </div>
              </div>
              <Button
                onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 rounded-full font-bold px-5 py-2.5 shadow-lg shadow-amber-400/25 flex-shrink-0 text-sm"
              >
                Visit Us 🍌
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Keyboard Navigation Hook ─────────── */
function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt + number keys to navigate sections
      if (e.altKey && e.key >= '1' && e.key <= '9') {
        e.preventDefault()
        const index = parseInt(e.key) - 1
        if (index < NAV_ITEMS.length) {
          const el = document.querySelector(NAV_ITEMS[index].href)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }
      }
      // Escape to close modals
      if (e.key === 'Escape') {
        // Close any open lightbox
        const lightbox = document.querySelector('[class*="fixed inset-0 z-50"][class*="bg-black/90"]')
        if (lightbox) (lightbox as HTMLElement).click()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}

/* ─────────── Recipe Pairings Section (with flip cards) ─────────── */
function RecipePairingsSection() {
  return (
    <AnimatedSection id="recipes" className="relative py-12 md:py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <DotGrid />
      <NoiseOverlay />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">12</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Utensils className="w-3.5 h-3.5 mr-1" />Pairings</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">
            Perfect <GradientText>Pairings</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">Swalty Banana Chips aren&apos;t just a snack — they&apos;re an ingredient for delicious moments. <span className="text-amber-600 dark:text-amber-400 font-medium">Tap a card to flip it!</span></motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {RECIPE_PAIRINGS.map((recipe, i) => (
            <FlipCard key={i} recipe={recipe} index={i} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Flavor Profile Section ─────────── */
const FLAVOR_PROFILES = [
  { name: 'Sweetness', value: 65, color: 'from-yellow-400 to-amber-500', icon: '🍯', description: 'A natural sweetness from real bananas with a touch of sugar' },
  { name: 'Saltiness', value: 70, color: 'from-amber-500 to-orange-500', icon: '🧂', description: 'Perfectly seasoned with iodized sea salt for that addictive bite' },
  { name: 'Crunchiness', value: 95, color: 'from-amber-400 to-yellow-500', icon: '💪', description: 'The signature satisfying crunch that keeps you coming back' },
  { name: 'Freshness', value: 100, color: 'from-green-400 to-emerald-500', icon: '🌿', description: 'Made fresh from hand-picked Cebu bananas' },
]

function FlavorProfileSection() {
  const [hoveredFlavor, setHoveredFlavor] = useState<number | null>(null)

  return (
    <AnimatedSection id="flavor" className="relative py-12 md:py-20 bg-gradient-to-b from-white to-amber-50/30 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <DotGrid />
      <NoiseOverlay />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl font-extrabold text-amber-900/20 dark:text-amber-900/30">13</span>
            <Badge className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"><Eye className="w-3.5 h-3.5 mr-1" />Taste Profile</Badge>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 dark:text-amber-100 tracking-tight">
            The <GradientText>Flavor Science</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-500 dark:text-gray-400">Every chip is a perfectly balanced equation of taste, texture, and freshness.</motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Flavor Bars */}
          <motion.div variants={fadeUp} className="space-y-6">
            {FLAVOR_PROFILES.map((flavor, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`p-4 rounded-2xl transition-all duration-300 cursor-pointer ${hoveredFlavor === i ? 'bg-amber-50 dark:bg-amber-900/20 shadow-lg -translate-x-2' : 'hover:bg-amber-50/50 dark:hover:bg-amber-900/10'}`}
                onMouseEnter={() => setHoveredFlavor(i)}
                onMouseLeave={() => setHoveredFlavor(null)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{flavor.icon}</span>
                    <span className="font-bold text-amber-900 dark:text-amber-100">{flavor.name}</span>
                  </div>
                  <span className="text-sm font-bold text-amber-600 dark:text-amber-400">{flavor.value}%</span>
                </div>
                <div className="h-3 bg-amber-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${flavor.color} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${flavor.value}%` }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true }}
                  />
                </div>
                <AnimatePresence>
                  {hoveredFlavor === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="text-sm text-gray-500 dark:text-gray-400 overflow-hidden"
                    >
                      {flavor.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Flavor Ring Chart Visual */}
          <motion.div variants={fadeUp} className="relative flex items-center justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Background glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-100/40 to-yellow-100/20 dark:from-amber-900/10 dark:to-yellow-900/5 blur-sm" />

              {/* Concentric flavor rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                  {/* Background circles */}
                  {FLAVOR_PROFILES.map((_, i) => {
                    const radius = 30 + i * 18
                    return (
                      <circle
                        key={`bg-ring-${i}`}
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="rgba(245,158,11,0.1)"
                        strokeWidth="10"
                        className="dark:stroke-[rgba(245,158,11,0.08)]"
                      />
                    )
                  })}
                  {/* Progress arcs */}
                  {FLAVOR_PROFILES.map((flavor, i) => {
                    const radius = 30 + i * 18
                    const circumference = 2 * Math.PI * radius
                    const offset = circumference - (flavor.value / 100) * circumference
                    const colors = [
                      '#facc15', // Sweetness - yellow
                      '#f59e0b', // Saltiness - amber
                      '#eab308', // Crunchiness - yellow-500
                      '#22c55e', // Freshness - green
                    ]
                    return (
                      <motion.circle
                        key={`progress-ring-${i}`}
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke={colors[i]}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                        style={{ cursor: 'pointer', filter: hoveredFlavor === i ? `drop-shadow(0 0 6px ${colors[i]})` : 'none' }}
                        className="transition-all duration-300"
                      />
                    )
                  })}
                </svg>
              </div>

              {/* Center banana icon */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <motion.div
                  className="relative"
                  animate={{ scale: hoveredFlavor !== null ? 1.1 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-amber-300/30 to-yellow-400/20 blur-lg animate-pulse" />
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 flex items-center justify-center shadow-xl shadow-amber-400/30">
                    <span className="text-2xl md:text-3xl">{hoveredFlavor !== null ? FLAVOR_PROFILES[hoveredFlavor].icon : '🍌'}</span>
                  </div>
                  <div className="text-center mt-1.5">
                    <span className="text-[10px] md:text-xs font-bold text-amber-900 dark:text-amber-200">
                      {hoveredFlavor !== null ? FLAVOR_PROFILES[hoveredFlavor].name : 'Swalty'}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Flavor nodes positioned around the rings */}
              {FLAVOR_PROFILES.map((flavor, i) => {
                const radius = 30 + i * 18
                const angles = [-45, 45, 135, -135] // 4 quadrants
                const angle = (angles[i] * Math.PI) / 180
                const cx = 100 + radius * Math.cos(angle)
                const cy = 100 + radius * Math.sin(angle)
                // Convert SVG coords to percentage
                const leftPct = cx / 2
                const topPct = cy / 2

                return (
                  <motion.div
                    key={`node-${i}`}
                    className="absolute z-20 cursor-pointer"
                    style={{ left: `${leftPct}%`, top: `${topPct}%`, transform: 'translate(-50%, -50%)' }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
                    viewport={{ once: true }}
                    onMouseEnter={() => setHoveredFlavor(i)}
                    onMouseLeave={() => setHoveredFlavor(null)}
                    onClick={() => setHoveredFlavor(hoveredFlavor === i ? null : i)}
                  >
                    <motion.div
                      className={`relative rounded-full bg-gradient-to-br ${flavor.color} flex items-center justify-center shadow-lg transition-all duration-300 ${hoveredFlavor === i ? 'ring-3 ring-amber-300/60 shadow-2xl' : 'hover:shadow-xl'}`}
                      style={{ width: 40, height: 40 }}
                      animate={{ scale: hoveredFlavor === i ? 1.2 : 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <span className="text-base">{flavor.icon}</span>
                    </motion.div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className={`text-[9px] font-bold transition-colors duration-300 ${hoveredFlavor === i ? 'text-amber-700 dark:text-amber-300' : 'text-amber-600/60 dark:text-amber-400/50'}`}>{flavor.name} {flavor.value}%</span>
                    </div>
                  </motion.div>
                )
              })}

              {/* Floating sparkle particles */}
              {[...Array(8)].map((_, i) => {
                const seed = i * 7 + 500
                const x = 10 + seededRandom(seed) * 80
                const y = 10 + seededRandom(seed + 1) * 80
                const size = 2 + seededRandom(seed + 2) * 3
                const dur = 2 + seededRandom(seed + 3) * 4
                const delay = seededRandom(seed + 4) * 3
                return (
                  <motion.div
                    key={`star-${i}`}
                    className="absolute rounded-full bg-amber-400/30 dark:bg-amber-300/20"
                    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
                    animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: dur, repeat: Infinity, delay, ease: 'easeInOut' }}
                  />
                )
              })}

              {/* Hovered flavor info popup */}
              <AnimatePresence>
                {hoveredFlavor !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-xl px-4 py-2.5 shadow-xl border border-amber-100 dark:border-gray-700 z-20 min-w-[180px] text-center"
                  >
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-lg">{FLAVOR_PROFILES[hoveredFlavor].icon}</span>
                      <span className="font-bold text-amber-900 dark:text-amber-200 text-sm">{FLAVOR_PROFILES[hoveredFlavor].name}</span>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{FLAVOR_PROFILES[hoveredFlavor].value}%</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{FLAVOR_PROFILES[hoveredFlavor].description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─────────── Social Proof Notification ─────────── */
function SocialProofNotification() {
  const [visible, setVisible] = useState(false)
  const [currentProof, setCurrentProof] = useState(0)

  const proofs = useMemo(() => [
    { name: 'Maria from Cebu', action: 'visited and bought', item: '6 Packs', time: '2 min ago', avatar: '👩' },
    { name: 'Juan from Cebu City', action: 'dropped by for', item: '3 Packs', time: '5 min ago', avatar: '👨' },
    { name: 'Anna from Cebu', action: 'left a 5-star review', item: '', time: '8 min ago', avatar: '👩‍🦱' },
    { name: 'Marco from UC', action: 'visited and bought', item: '1 Pack', time: '12 min ago', avatar: '🧑' },
    { name: 'Rosa from Cebu', action: 'dropped by for', item: '6 Packs', time: '15 min ago', avatar: '👩‍🦰' },
  ], [])

  useEffect(() => {
    // Show first notification after 5 seconds
    const initialTimer = setTimeout(() => setVisible(true), 5000)
    return () => clearTimeout(initialTimer)
  }, [])

  useEffect(() => {
    if (!visible) return
    // Auto-hide after 4 seconds
    const hideTimer = setTimeout(() => setVisible(false), 4000)
    return () => clearTimeout(hideTimer)
  }, [visible, currentProof])

  useEffect(() => {
    // Rotate through proofs every 15 seconds
    const interval = setInterval(() => {
      setCurrentProof((prev) => (prev + 1) % proofs.length)
      setVisible(true)
    }, 15000)
    return () => clearInterval(interval)
  }, [proofs.length])

  const proof = proofs[currentProof]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -320, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-24 left-6 z-40 max-w-[280px]"
        >
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-amber-100 dark:border-gray-700 p-3.5 flex items-center gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-xl shadow-inner">
              {proof.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-snug">
                <span className="font-bold text-amber-900 dark:text-amber-200">{proof.name}</span>{' '}
                {proof.action}
                {proof.item && <span className="font-semibold text-amber-700 dark:text-amber-400"> {proof.item}</span>}
              </p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 flex items-center gap-1">
                <Timer className="w-2.5 h-2.5" />{proof.time}
              </p>
            </div>
            <button onClick={() => setVisible(false)} className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors" aria-label="Dismiss notification">
              <X className="w-2.5 h-2.5 text-gray-400" />
            </button>
          </div>
          <div className="flex items-center gap-1 mt-1.5 ml-1">
            <ThumbsUp className="w-2.5 h-2.5 text-amber-400" />
            <span className="text-[9px] text-amber-600 dark:text-amber-400 font-medium">Verified purchase</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─────────── Section Navigation Indicator ─────────── */
function SectionNavIndicator() {
  const [activeSection, setActiveSection] = useState('#hero')

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(Boolean) as Element[]
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
      })
    }, { rootMargin: '-40% 0px -55% 0px' })
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-2">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.href
        return (
          <motion.button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className="group relative flex items-center justify-end"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Navigate to ${item.label}`}
          >
            {/* Tooltip */}
            <span className="absolute right-6 px-2.5 py-1 bg-amber-900 dark:bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
              {item.label}
            </span>
            {/* Dot */}
            <motion.div
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-3 h-3 bg-amber-400 shadow-lg shadow-amber-400/50'
                  : 'w-2 h-2 bg-amber-300/40 hover:bg-amber-400/60'
              }`}
              animate={isActive ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        )
      })}
    </div>
  )
}

/* ─────────── Footer (enhanced with gradient + rich visuals) ─────────── */
function Footer() {
  return (
    <footer className="relative bg-amber-50 dark:bg-gray-950 border-t border-amber-200 dark:border-gray-800 overflow-hidden">
      {/* Footer gradient glow */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-amber-500/10 via-yellow-400/5 to-transparent pointer-events-none" />
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-[10%] w-[400px] h-[400px] bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-[10%] w-[300px] h-[300px] bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
      {/* Decorative dot pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(250,204,21,0.5) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid md:grid-cols-4 gap-10 items-start">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5"><div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-300 dark:border-yellow-400/40 shadow-md"><img src="/images/logo.jpg" alt="Swalty" className="w-full h-full object-cover" /></div><span className="text-2xl font-extrabold text-amber-900 dark:text-white">Swalty</span></div>
            <p className="text-amber-700/50 dark:text-amber-200/40 text-sm leading-relaxed mb-4">Crispy. Fresh. Irresistible. Made with 100% real bananas from Cebu, Philippines.</p>
            <div className="flex items-center gap-2 text-amber-700/50 dark:text-amber-200/40 text-sm"><span>🇵🇭</span><span>Made in the Philippines</span></div>
          </div>
          <div>
            <h4 className="font-semibold text-amber-800 dark:text-amber-200/80 mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">{NAV_ITEMS.map((item) => (<button key={item.href} onClick={() => document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })} className="text-left text-amber-700/50 hover:text-amber-600 dark:text-amber-200/40 dark:hover:text-amber-300 transition-colors text-sm py-1">{item.label}</button>))}</div>
          </div>
          <div>
            <h4 className="font-semibold text-amber-800 dark:text-amber-200/80 mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3">
              <a href="tel:09282403319" className="flex items-center gap-2 text-amber-700/50 hover:text-amber-600 dark:text-amber-200/40 dark:hover:text-amber-300 transition-colors text-sm"><Phone className="w-4 h-4" /><span>0928-240-3319</span></a>
              <a href="mailto:swaltybananachips@gmail.com" className="flex items-center gap-2 text-amber-700/50 hover:text-amber-600 dark:text-amber-200/40 dark:hover:text-amber-300 transition-colors text-sm"><Mail className="w-4 h-4" /><span>swaltybananachips@gmail.com</span></a>
              <div className="flex items-center gap-2 text-amber-700/40 dark:text-amber-200/30 text-sm"><MapPin className="w-4 h-4 flex-shrink-0" /><span>Minglanilla, Cebu, Philippines</span></div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-amber-800 dark:text-amber-200/80 mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-3 mb-4">
              {[{ icon: Facebook, label: 'Facebook', href: 'https://facebook.com/swaltybananachips' }, { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/swaltybananachips' }, { icon: Mail, label: 'Email', href: 'mailto:swaltybananachips@gmail.com' }].map((social, i) => (
                <motion.a key={i} href={social.href} className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-white/5 hover:bg-amber-200 dark:hover:bg-amber-500/20 flex items-center justify-center text-amber-700 hover:text-amber-600 dark:text-amber-200/40 dark:hover:text-amber-300 transition-colors border border-amber-200 dark:border-white/5 dark:hover:border-amber-500/20" whileHover={{ y: -2 }} aria-label={social.label}><social.icon className="w-5 h-5" /></motion.a>
              ))}
            </div>
            <p className="text-amber-700/40 dark:text-amber-200/30 text-xs">Follow us for the latest updates, promos, and new flavors!</p>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-amber-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-amber-700/40 dark:text-amber-200/30 text-xs">&copy; {new Date().getFullYear()} Swalty Banana Chips. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-amber-700/30 dark:text-amber-200/20 text-xs">🍌 Swalty with purpose</span>
            <span className="text-amber-700/30 dark:text-amber-200/20 text-xs">•</span>
            <p className="text-amber-700/30 dark:text-amber-200/20 text-xs">Minglanilla, Cebu 6046</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────── Main Page ─────────── */
export default function Home() {
  useKeyboardNavigation()

  return (
    <ThemeProvider>
      <style dangerouslySetInnerHTML={{ __html: `
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #fffbeb; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #f59e0b, #eab308); border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #d97706, #ca8a04); }
        html { scroll-behavior: smooth; }
        .dark ::-webkit-scrollbar-track { background: #1a1a2e; }
        .dark ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #92400e, #78350f); }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes meshShift { 0%, 100% { transform: translate(0, 0) scale(1); } 25% { transform: translate(30px, -20px) scale(1.05); } 50% { transform: translate(-20px, 30px) scale(0.95); } 75% { transform: translate(10px, 10px) scale(1.02); } }
        @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes runningBorder { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      ` }} />
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
        <PromoBanner>
          <Navbar />
        </PromoBanner>
        <ScrollProgressBar />
        <ToastContainer />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <FeaturesSection />
          <StatsSection />
          <NutritionSection />
          <GallerySection />
          <VideoSection />
          <ProcessSection />
          <ReviewsSection />
          <ProductVariantsSection />
          <NewsletterSection />
          <StoreLocatorSection />
          <RecipePairingsSection />
          <FlavorProfileSection />
          <ContactSection />
          <FAQSection />
        </main>
        <Footer />
        <BackToTopButton />
        <ShareButton />
        <ChatbotWidget />

        <SectionNavIndicator />
        <StickyCTABar />
        <CookieConsent />
      </div>
    </ThemeProvider>
  )
}
