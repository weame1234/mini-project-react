import React from 'react';
import { motion } from 'framer-motion';

export default function Home(){
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.5}} style={{textAlign:"center"}}>
      <h2>Bienvenue </h2>
      <p>Page d'accueil du WK Panel</p>
    </motion.div>
  );
}