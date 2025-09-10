import { useState } from 'react'
import './App.css'
import Clock from './components/Clock'
import AnimatedBackground from './components/AnimatedBackground'
import FlightBooking from './components/FlightBooking'
import LoungePurchase from './components/LoungePurchase'
import { Plane, Star, Shield, Heart, Waves } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function App() {
  return (
    <div className="min-h-screen blahaj-background relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Waves className="w-8 h-8 text-white" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-lexend">BahajAirways</h1>
              <p className="text-xs text-white/80 font-lexend">Budget Luxury Aviation</p>
            </div>
          </div>
          
          <Clock className="text-white" />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Badge variant="secondary" className="font-lexend">
                🦈 IKEA Blåhaj Inspired
              </Badge>
              <Badge variant="outline" className="font-lexend text-white border-white">
                Budget Luxury
              </Badge>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 font-lexend">
              Swim Through
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                The Skies
              </span>
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto font-lexend">
              Experience the comfort of our beloved shark-inspired airline. 
              Budget-friendly prices with luxury touches that make every journey special.
            </p>
          </div>

          {/* Booking Form */}
          <div className="mb-16">
            <FlightBooking />
          </div>

          {/* Lounge Purchase */}
          <div className="mb-16">
            <LoungePurchase />
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="luxury-card text-center p-6">
              <CardContent className="pt-6">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2 font-lexend">Comfort First</h3>
                <p className="text-muted-foreground font-lexend">
                  Inspired by the beloved IKEA Blåhaj, our seats provide the ultimate comfort for your journey.
                </p>
              </CardContent>
            </Card>

            <Card className="luxury-card text-center p-6">
              <CardContent className="pt-6">
                <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2 font-lexend">Budget Luxury</h3>
                <p className="text-muted-foreground font-lexend">
                  Premium experience without the premium price. Luxury touches that don't break the bank.
                </p>
              </CardContent>
            </Card>

            <Card className="luxury-card text-center p-6">
              <CardContent className="pt-6">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2 font-lexend">Safe & Reliable</h3>
                <p className="text-muted-foreground font-lexend">
                  Like a protective shark, we ensure your safety and comfort throughout your entire journey.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Special Offer */}
          <div className="mt-16 text-center">
            <Card className="luxury-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">🦈</div>
                <h3 className="text-2xl font-bold text-primary mb-4 font-lexend">
                  Shark Week Special
                </h3>
                <p className="text-muted-foreground font-lexend mb-6">
                  Book any flight this week and get a complimentary mini Blåhaj plush toy! 
                  Perfect for your travels and a reminder of your BahajAirways experience.
                </p>
                <Badge variant="secondary" className="font-lexend">
                  Limited Time Offer
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-6 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/80 font-lexend">
            © 2024 BahajAirways. Swimming through skies since today. 🦈✈️
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
