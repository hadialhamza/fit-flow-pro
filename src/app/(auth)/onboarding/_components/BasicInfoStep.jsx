import { motion } from "motion/react";
import { User, Calendar, VennTerm } from "lucide-react";
import InputGroup from "@/components/ui/InputGroup";
import { DatePicker } from "@/components/ui/DatePicker";
import SelectGroup from "@/components/ui/SelectGroup";
import { useState } from "react";

export default function BasicInfoStep({ formData, handleChange, setFormData }) {
  const [date, setDate] = useState(formData.dob ? new Date(formData.dob) : null);

  const calculateAge = (birthDate) => {
    if (!birthDate) return "";
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const handleDateChange = (selectedDate) => {
    setDate(selectedDate);

    if (selectedDate) {
      const calculatedAge = calculateAge(selectedDate);
      setFormData({
        ...formData,
        age: calculatedAge >= 0 ? calculatedAge.toString() : "",
        dob: selectedDate.toISOString(),
      });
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
        <label className="text-sm font-medium text-foreground block mb-2 lowercase first-letter:uppercase">
          How old are you?
        </label>
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-full flex-5">
            <DatePicker
              date={date}
              setDate={handleDateChange}
              placeholder="Birth Date"
            />
          </div>
          <div className="w-full sm:w-auto flex justify-center py-4 sm:py-3 px-2">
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
        <p className="text-xs text-muted-foreground mt-2 ml-1 tracking-wide">
          Select your birth date, or directly enter your age.
        </p>
      </div>

      <div className="space-y-3">
        <SelectGroup
          label="Biological Gender"
          placeholder="Select gender"
          value={formData.gender}
          onChange={(val) => setFormData({ ...formData, gender: val })}
          icon={<User />}
          options={[
            { label: "Male", value: "Male" },
            { label: "Female", value: "Female" },
            { label: "Other", value: "Other" },
          ]}
        />
      </div>
    </motion.div>
  );
}
