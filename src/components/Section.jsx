import { VStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
const MotionVStack = motion(VStack);

export default function Section({ id, children, delay = 0 }) {
  return (
    <MotionVStack
      as="section"
      id={id}
      spacing={0}
      px={{ base: 4, md: 0 }}
      py={{ base: 16, md: 24 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </MotionVStack>
  );
}
