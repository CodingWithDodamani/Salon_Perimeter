'use client'

import { useState, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { format, addDays, startOfDay } from 'date-fns'
import { Calendar as CalendarIcon, Clock, User, Phone, MessageSquare, CheckCircle, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

const services = [
  { id: 'haircut', name: 'Haircut & Styling', price: 350 },
  { id: 'bridal', name: 'Bridal Makeup', price: 5500 },
  { id: 'facial', name: 'Facial & Skin Glow', price: 1200 },
  { id: 'hairspa', name: 'Hair Spa & Keratin', price: 1800 },
  { id: 'mehndi', name: 'Mehndi & Nail Art', price: 800 },
  { id: 'grooming', name: "Men's Grooming", price: 450 },
]

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM'
]

// Helper to check if we're on the client
const emptySubscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>()
  const [selectedService, setSelectedService] = useState<string>()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Only render calendar on client to avoid hydration mismatch
  const isMounted = useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot)

  const today = startOfDay(new Date())
  const maxDate = addDays(today, 30)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !selectedTime || !selectedService || !formData.name || !formData.phone) {
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSuccess(true)

    // Redirect to WhatsApp after 2 seconds
    setTimeout(() => {
      const service = services.find(s => s.id === selectedService)
      const message = encodeURIComponent(
        `Hi, I saw your website and want to book:\n\n` +
        `Service: ${service?.name}\n` +
        `Date: ${format(selectedDate, 'EEEE, MMMM d, yyyy')}\n` +
        `Time: ${selectedTime}\n` +
        `Name: ${formData.name}\n` +
        `Phone: ${formData.phone}\n` +
        (formData.message ? `Notes: ${formData.message}` : '')
      )
      window.open(`https://wa.me/+919482967409?text=${message}`, '_blank')
    }, 2000)
  }

  const isFormValid = selectedDate && selectedTime && selectedService && formData.name && formData.phone

  return (
    <section id="booking" className="py-20 lg:py-28 bg-gradient-to-b from-pink-50/30 to-background dark:from-pink-950/10 dark:to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-sm font-medium mb-4">
            Book Now
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Book Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Select your preferred date, time, and service. We&apos;ll confirm your booking within minutes.
          </p>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-700 dark:text-green-400">
              <span className="font-semibold">7 appointments</span> booked in last 24 hours
            </span>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Quick Booking</CardTitle>
                    <CardDescription className="text-white/80">
                      Complete in under 30 seconds
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 lg:p-8">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                      Booking Request Sent!
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      We&apos;ll confirm your appointment shortly via WhatsApp.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Redirecting to WhatsApp for instant confirmation...
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Calendar */}
                      <div className="space-y-4">
                        <Label className="text-base font-semibold flex items-center gap-2">
                          <CalendarIcon className="w-5 h-5 text-pink-500" />
                          Select Date
                        </Label>
                        <div className="rounded-xl border border-border p-4 bg-pink-50/50 dark:bg-pink-950/10">
                          {isMounted ? (
                            <DayPicker
                              mode="single"
                              selected={selectedDate}
                              onSelect={setSelectedDate}
                              disabled={[{ before: today }, { after: maxDate }]}
                              className="mx-auto"
                              styles={{
                                day_selected: {
                                  background: 'linear-gradient(135deg, #E91E63, #6B21A8)',
                                  color: 'white',
                                },
                                day_today: {
                                  color: '#E91E63',
                                }
                              }}
                            />
                          ) : (
                            <div className="h-[280px] flex items-center justify-center">
                              <div className="animate-pulse text-muted-foreground">Loading calendar...</div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Time & Form */}
                      <div className="space-y-6">
                        {/* Time Slots */}
                        <div className="space-y-4">
                          <Label className="text-base font-semibold flex items-center gap-2">
                            <Clock className="w-5 h-5 text-purple-500" />
                            Select Time
                          </Label>
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {timeSlots.map((time) => (
                              <Button
                                key={time}
                                type="button"
                                variant={selectedTime === time ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedTime(time)}
                                className={`rounded-lg text-xs sm:text-sm ${
                                  selectedTime === time 
                                    ? 'btn-premium text-white' 
                                    : ''
                                }`}
                              >
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>

                        {/* Service Selection */}
                        <div className="space-y-4">
                          <Label className="text-base font-semibold flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-amber-500" />
                            Select Service
                          </Label>
                          <Select value={selectedService} onValueChange={setSelectedService}>
                            <SelectTrigger className="rounded-xl">
                              <SelectValue placeholder="Choose a service" />
                            </SelectTrigger>
                            <SelectContent>
                              {services.map((service) => (
                                <SelectItem key={service.id} value={service.id}>
                                  {service.name} - ₹{service.price}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Contact Form */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-pink-500" />
                          Your Name
                        </Label>
                        <Input
                          id="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="rounded-xl"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-pink-500" />
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message" className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-purple-500" />
                        Special Requests (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Any special requests or notes for your appointment..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="rounded-xl resize-none"
                        rows={3}
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={!isFormValid || isSubmitting}
                      className="w-full btn-premium text-white py-6 text-lg rounded-xl disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Processing...
                        </span>
                      ) : (
                        'Confirm Booking'
                      )}
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                      By booking, you agree to receive confirmation via WhatsApp
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
