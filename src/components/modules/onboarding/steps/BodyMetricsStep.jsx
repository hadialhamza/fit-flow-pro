import { motion } from "motion/react";
import { Ruler, Weight } from "lucide-react";
import InputGroup from "@/components/ui/InputGroup";

export default function BodyMetricsStep({ formData, handleChange }) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pt-2"
    >
      <InputGroup
        label="Height (cm)"
        type="number"
        name="height"
        placeholder="e.g., 175"
        value={formData.height}
        onChange={handleChange}
        icon={<Ruler size={18} />}
        required
      />
      <InputGroup
        label="Weight (kg)"
        type="number"
        name="weight"
        placeholder="e.g., 70"
        value={formData.weight}
        onChange={handleChange}
        icon={<Weight size={18} />}
        required
      />
    </motion.div>
  );
}
