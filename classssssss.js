// src/pages/classes.js
import { useClasses } from '../hooks/useClasses'
import { ClassCard } from '../components/ClassCard'
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ClassesPage() {
  const { classes, loading, error } = useClasses()
  const [bookingError, setBookingError] = useState(null)

  const handleBookClass = async (classItem) => {
    if (classItem.available_slots <= 0) return
    
    try {
      setBookingError(null)
      
      // Create booking
      const { error: bookingError } = await supabase
        .from('bookings')
        .insert({
          user_id: (await supabase.auth.getUser()).data.user.id,
          class_id: classItem.id
        })
      
      if (bookingError) throw bookingError
      
      // Update available slots
      const { error: updateError } = await supabase
        .from('classes')
        .update({ available_slots: classItem.available_slots - 1 })
        .eq('id', classItem.id)
      
      if (updateError) throw updateError
      
      alert(`Successfully booked ${classItem.name}!`)
    } catch (err) {
      setBookingError(err.message)
    }
  }

  if (loading) return <div className="text-center py-8">Loading classes...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Available Classes</h1>
      
      {bookingError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {bookingError}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map(cls => (
          <ClassCard 
            key={cls.id} 
            cls={cls} 
            onBook={handleBookClass} 
          />
        ))}
      </div>
    </div>
  )
}