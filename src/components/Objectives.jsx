import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fadeInUp, stagger, viewport } from '../utils/animations'

function AnimatedCounter({ from, to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!isInView) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (to - from) * eased))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, from, to, duration])

  return <span ref={ref}>{value}{suffix}</span>
}

// Objectifs (ambition), à ne pas confondre avec la section Impact (réalisé).
const statsData = [
  { from: 0, to: 50,  suffix: '', icon: '🎯', key: 'patients' },
  { from: 0, to: 100, suffix: '', icon: '🤝', key: 'donors' },
  { from: 0, to: 5,   suffix: '', icon: '🏥', key: 'structures' },
]

export default function Objectives() {
  const { t } = useTranslation()

  return (
    <section id="objectifs" className="py-14 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          className="text-center mb-12"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span variants={fadeInUp} className="inline-block bg-dss-green/10 text-dss-green px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
            {t('objectives.badge')}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-dss-navy" style={{ fontSize: 'clamp(28px,4vw,44px)' }}>
            {t('objectives.title').split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-dss-gray text-sm mt-4 max-w-xl mx-auto">
            {t('objectives.note')}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={stagger(0.13)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {statsData.map(s => (
            <motion.div
              key={s.key}
              variants={fadeInUp}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              className="relative bg-dss-sand rounded-2xl p-6 text-center border-2 border-dashed border-dss-green/40 cursor-default"
            >
              <span className="absolute top-3 right-3 bg-dss-green text-white text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full">
                {t('objectives.tag')}
              </span>
              <span className="text-3xl block mb-3">{s.icon}</span>
              <div className="font-serif font-black text-dss-green mb-1" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
                <AnimatedCounter from={s.from} to={s.to} suffix={s.suffix} />
              </div>
              <div className="text-sm font-bold text-dss-navy mb-1">{t(`objectives.stats.${s.key}.label`)}</div>
              <div className="text-xs text-dss-gray">{t(`objectives.stats.${s.key}.desc`)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
