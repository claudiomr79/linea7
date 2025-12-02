'use client'

import { useState, useEffect } from 'react'
import { SlotCard } from '@/components/SlotCard'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

type Slot = {
  id: number
  number: number
  side: string
  status: string
}

export default function Home() {
  const [slots, setSlots] = useState<Slot[]>([])
  const [activeTab, setActiveTab] = useState<'San Nicolas' | 'Villa Constitucion'>('San Nicolas')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSlots()
  }, [])

  const fetchSlots = async () => {
    try {
      const res = await fetch('/api/slots')
      const data = await res.json()
      setSlots(data)
    } catch (error) {
      console.error('Failed to fetch slots', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleSlot = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'AVAILABLE' ? 'OCCUPIED' : 'AVAILABLE'
    
    // Optimistic update
    setSlots(slots.map(s => s.id === id ? { ...s, status: newStatus } : s))

    try {
      await fetch(`/api/slots/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
    } catch (error) {
      console.error('Failed to update slot', error)
      // Revert on error
      fetchSlots()
    }
  }

  const filteredSlots = slots.filter(s => s.side === activeTab)

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <header className="sticky top-0 z-10 bg-white px-4 py-4 shadow-sm">
        <h1 className="text-center text-xl font-bold text-gray-900">Control de Casilleros</h1>
      </header>

      <div className="px-4 py-6">
        {/* Tabs */}
        <div className="mb-6 flex rounded-xl bg-gray-200 p-1">
          <button
            onClick={() => setActiveTab('San Nicolas')}
            className={clsx(
              'flex-1 rounded-lg py-2.5 text-sm font-medium transition-all',
              activeTab === 'San Nicolas'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            San Nicolás
          </button>
          <button
            onClick={() => setActiveTab('Villa Constitucion')}
            className={clsx(
              'flex-1 rounded-lg py-2.5 text-sm font-medium transition-all',
              activeTab === 'Villa Constitucion'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            Villa Constitución
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
          >
            {filteredSlots.map((slot) => (
              <SlotCard
                key={slot.id}
                number={slot.number}
                status={slot.status}
                onClick={() => toggleSlot(slot.id, slot.status)}
              />
            ))}
          </motion.div>
        )}
      </div>
    </main>
  )
}
