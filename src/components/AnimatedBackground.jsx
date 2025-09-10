import { motion } from 'framer-motion'

const AnimatedBackground = () => {
  const shapes = [
    { id: 1, position: 'top-4 left-4', size: 'w-32 h-32', color: 'bg-[#39505e]/20' },
    { id: 2, position: 'top-4 right-4', size: 'w-24 h-24', color: 'bg-[#7a8a96]/20' },
    { id: 3, position: 'bottom-4 right-4', size: 'w-28 h-28', color: 'bg-[#a8c5d1]/20' },
    { id: 4, position: 'bottom-4 left-4', size: 'w-20 h-20', color: 'bg-[#5d7080]/20' }
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute ${shape.position} ${shape.size} ${shape.color} rounded-full blur-xl`}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground

