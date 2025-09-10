import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, MapPin, Users, Plane, DollarSign } from 'lucide-react'

const FlightBooking = () => {
  const [bookingData, setBookingData] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    passengers: '1',
    class: 'economy'
  })

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleBooking = () => {
    console.log('Booking flight with BahajAirways:', bookingData)
    // TODO: Implement booking logic
  }

  return (
    <Card className="luxury-card w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-4">
          <Plane className="w-8 h-8 text-primary" />
          <div>
            <CardTitle className="text-3xl font-lexend text-primary">
              Book Your Flight
            </CardTitle>
            <CardDescription className="font-lexend text-muted-foreground">
              Experience budget luxury with BahajAirways
            </CardDescription>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm font-lexend">
          <div className="flex items-center space-x-1 text-green-600">
            <DollarSign className="w-4 h-4" />
            <span>Budget-Friendly</span>
          </div>
          <div className="flex items-center space-x-1 text-purple-600">
            <span>✨</span>
            <span>Luxury Experience</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* From */}
          <div className="space-y-2">
            <Label htmlFor="from" className="text-foreground font-lexend flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              From
            </Label>
            <Input
              id="from"
              placeholder="Departure city"
              value={bookingData.from}
              onChange={(e) => handleInputChange('from', e.target.value)}
              className="font-lexend border-primary/30 focus:border-primary"
            />
          </div>

          {/* To */}
          <div className="space-y-2">
            <Label htmlFor="to" className="text-foreground font-lexend flex items-center gap-2">
              <Plane className="w-4 h-4" />
              To
            </Label>
            <Input
              id="to"
              placeholder="Destination city"
              value={bookingData.to}
              onChange={(e) => handleInputChange('to', e.target.value)}
              className="font-lexend border-primary/30 focus:border-primary"
            />
          </div>

          {/* Departure Date */}
          <div className="space-y-2">
            <Label htmlFor="departure" className="text-foreground font-lexend flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Departure
            </Label>
            <Input
              id="departure"
              type="date"
              value={bookingData.departure}
              onChange={(e) => handleInputChange('departure', e.target.value)}
              className="font-lexend border-primary/30 focus:border-primary"
            />
          </div>

          {/* Return Date */}
          <div className="space-y-2">
            <Label htmlFor="return" className="text-foreground font-lexend flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Return
            </Label>
            <Input
              id="return"
              type="date"
              value={bookingData.return}
              onChange={(e) => handleInputChange('return', e.target.value)}
              className="font-lexend border-primary/30 focus:border-primary"
            />
          </div>

          {/* Passengers */}
          <div className="space-y-2">
            <Label htmlFor="passengers" className="text-foreground font-lexend flex items-center gap-2">
              <Users className="w-4 h-4" />
              Passengers
            </Label>
            <Select value={bookingData.passengers} onValueChange={(value) => handleInputChange('passengers', value)}>
              <SelectTrigger className="font-lexend border-primary/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Passenger</SelectItem>
                <SelectItem value="2">2 Passengers</SelectItem>
                <SelectItem value="3">3 Passengers</SelectItem>
                <SelectItem value="4">4 Passengers</SelectItem>
                <SelectItem value="5+">5+ Passengers</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Class */}
          <div className="space-y-2">
            <Label htmlFor="class" className="text-foreground font-lexend">
              Class
            </Label>
            <Select value={bookingData.class} onValueChange={(value) => handleInputChange('class', value)}>
              <SelectTrigger className="font-lexend border-primary/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="economy">Economy (Budget Luxury)</SelectItem>
                <SelectItem value="premium">Premium Economy</SelectItem>
                <SelectItem value="business">Business Class</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          onClick={handleBooking}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-lexend font-semibold py-3 text-lg transition-all duration-300"
        >
          Search BahajAirways Flights
        </Button>

        <div className="text-center text-sm text-muted-foreground font-lexend">
          <p>✈️ Fly with the comfort of a shark, budget of a friend</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default FlightBooking

