import React from 'react';
import { motion } from 'motion/react';
import { Wifi } from 'lucide-react';

const SplashPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="p-6 bg-blue-600 rounded-3xl shadow-xl mb-6">
          <Wifi size={64} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">WiFi Manager</h1>
        <p className="text-gray-500 mt-2 font-medium">Huawei HG531 V1</p>
      </motion.div>
      
      <div className="absolute bottom-12">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 bg-blue-600 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SplashPage;
