'use client'

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { clsx } from 'clsx'

interface SlotCardProps {
  number: number
  status: string
  onClick: () => void
}

export function SlotCard({ number, status, onClick }: SlotCardProps) {
  const isOccupied = status === 'OCCUPIED'

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={clsx(
        'relative flex h-24 w-full flex-col items-center justify-center rounded-xl border-2 p-4 shadow-sm transition-colors',
        isOccupied
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
      )}
    >
      <span className="text-2xl font-bold">{number}</span>
      <span className="text-xs font-medium uppercase tracking-wider">
        {isOccupied ? 'Ocupado' : 'Libre'}
      </span>
      <div
        className={clsx(
          'absolute right-2 top-2 rounded-full p-1',
          isOccupied ? 'bg-red-200' : 'bg-emerald-200'
        )}
      >
        {isOccupied ? <X size={12} /> : <Check size={12} />}
      </div>
    </motion.button>
  )
}
