import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/556784087075?text=Olá! Gostaria de saber mais sobre os produtos Hidrus."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50"
      aria-label="WhatsApp"
    >
      <img
        src="https://i.ibb.co/Qjc918Zk/cone-whats.png"
        alt="WhatsApp"
        className="w-14 h-14 object-contain"
      />
    </motion.a>
  );
}
