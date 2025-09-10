import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Crown, Wifi, Coffee, Utensils, Armchair, Check } from 'lucide-react'
import { motion } from 'framer-motion'

const LoungePurchase = () => {
  const [isAdded, setIsAdded] = useState(false)

  const handleAddLounge = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 3000) // Reset after 3 seconds
  }

  const loungeFeatures = [
    { icon: Wifi, text: "Complimentary High-Speed WiFi" },
    { icon: Coffee, text: "Premium Beverages & Snacks" },
    { icon: Utensils, text: "Gourmet Dining Options" },
    { icon: Armchair, text: "Comfortable Seating Areas" }
  ]

  return (
    <Card className="luxury-card border-2 border-primary/20 relative overflow-hidden">
      <div className="absolute inset-0 lounge-highlight opacity-10"></div>
      <CardHeader className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Crown className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="text-2xl font-lexend text-primary">
                BahajAirways Lounge Access
              </CardTitle>
              <CardDescription className="font-lexend text-muted-foreground">
                Elevate your travel experience with premium lounge access
              </CardDescription>
            </div>
          </div>
          <Badge variant="secondary" className="font-lexend font-semibold">
            Budget Luxury
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="relative z-10 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {loungeFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <feature.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-lexend text-foreground">{feature.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-lexend font-semibold text-foreground">
              Lounge Pass
            </span>
            <div className="text-right">
              <div className="text-2xl font-bold font-lexend text-primary">$20</div>
              <div className="text-sm text-muted-foreground font-lexend">per person</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-lexend">
            Available for all BahajAirways passengers. Add luxury to your journey without breaking the bank.
          </p>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleAddLounge}
            className={`w-full font-lexend font-semibold py-3 text-lg transition-all duration-300 ${
              isAdded 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-primary hover:bg-primary/90'
            }`}
            disabled={isAdded}
          >
            {isAdded ? (
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5" />
                <span>Added to Booking!</span>
              </div>
            ) : (
              'Add Lounge Access - $20'
            )}
          </Button>
        </motion.div>

        <div className="text-center">
          <p className="text-xs text-muted-foreground font-lexend">
            * Lounge access valid for 3 hours before departure
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default LoungePurchase

