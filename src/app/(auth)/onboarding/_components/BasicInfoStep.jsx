import { motion } from "motion/react";
import { User, Calendar } from "lucide-react";
import InputGroup from "@/components/ui/InputGroup";
import { useState } from "react";

export default function BasicInfoStep({ formData, handleChange, setFormData }) {
  const [dob, setDob] = useState("");

  const calculateAge = (dateString) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    // Decrease age by 1 if birthday hasn't occurred this year yet
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const handleDobChange = (e) => {
    const selectedDate = e.target.value;
    setDob(selectedDate);

    if (selectedDate) {
      const calculatedAge = calculateAge(selectedDate);
      if (calculatedAge >= 0 && calculatedAge <= 120) {
        setFormData({ ...formData, age: calculatedAge.toString() });
      } else {
        // Reset or handle invalid ages
        setFormData({ ...formData, age: "" });
      }
    }
  };

  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pt-2"
    >
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground block mb-2">
          How old are you?
        </label>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="w-full flex-5">
            <InputGroup
              type="date"
              name="dob"
              value={dob}
              onChange={handleDobChange}
              icon={<Calendar size={18} />}
            />
          </div>
          <div className="w-full sm:w-auto flex justify-center py-2 sm:py-0">
            <span className="text-[13px] text-muted-foreground font-semibold uppercase tracking-wider">
              Or
            </span>
          </div>
          <div className="w-full flex-4">
            <InputGroup
              type="number"
              name="age"
              placeholder="Years (e.g., 25)"
              value={formData.age}
              onChange={handleChange}
              icon={<User size={18} />}
              required
            />
          </div>
        </div>

        {/* Helper text */}
        <div className="h-5">
          <p className="text-xs text-muted-foreground mt-1 ml-1 tracking-wide">
            Select your birth date, or directly enter your age.
          </p>
        </div>
      </div>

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
