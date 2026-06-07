import React from "react";
import { motion } from "framer-motion";
import TestimonialCard from "../TestimonialCard";

export const TestimonialsColumn = ({ className, testimonials, duration = 15 }) => {
  return (
    <div className={className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {testimonials.map((review, i) => (
                <div className="w-[300px] sm:w-[320px] md:w-[350px]" key={`${index}-${review.id || i}`}>
                  <TestimonialCard review={review} className="h-auto" animate={false} />
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
