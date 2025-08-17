import React from "react";
import { motion, useScroll } from "framer-motion";

const ProgressBar = () => {
   const { scrollYProgress } = useScroll();

   return (
      <motion.div
            style={{
            scaleX: scrollYProgress,
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            originX: 0,
            backgroundColor:"#00CED1 ",
         }} 
      />
)};

export default ProgressBar;
