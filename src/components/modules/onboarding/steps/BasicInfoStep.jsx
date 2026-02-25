import { motion } from "motion/react";
import { User } from "lucide-react";
import InputGroup from "@/components/ui/InputGroup";

export default function BasicInfoStep({ formData, handleChange, setFormData }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pt-2"
    >
      <InputGroup
        label="How old are you?"
        type="number"
        name="age"
        placeholder="Years (e.g., 25)"
        value={formData.age}
        onChange={handleChange}
        icon={<User size={18} />}
        required
      />

      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground block">
          Biological Gender
        </label>
        <div className="grid grid-cols-3 gap-3">
          {["Male", "Female", "Other"].map((gen) => (
            <button
              key={gen}
              type="button"
              onClick={() => setFormData({ ...formData, gender: gen })}
              className={`py-3 px-2 rounded-xl border-2 transition-all font-medium text-sm ${
                formData.gender === gen
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-border/80 text-muted-foreground hover:text-foreground"
              }`}
            >
              {gen}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
