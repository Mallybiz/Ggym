// src/hooks/useClasses.js
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useClasses() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const { data, error } = await supabase
          .from('classes')
          .select('*')
          .order('created_at', { ascending: false })
        
        if (error) throw error
        setClasses(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchClasses()

    const subscription = supabase
      .channel('classes_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'classes'
      }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setClasses(prev => [payload.new, ...prev])
        } else if (payload.eventType === 'UPDATE') {
          setClasses(prev => prev.map(c => 
            c.id === payload.new.id ? payload.new : c
          ))
        } else if (payload.eventType === 'DELETE') {
          setClasses(prev => prev.filter(c => c.id !== payload.old.id))
        }
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [])

  return { classes, loading, error }
}