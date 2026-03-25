import { motion } from "motion/react";
import { Ruler, Weight } from "lucide-react";
import InputGroup from "@/components/ui/InputGroup";
import { useEffect, useState } from "react";

export default function BodyMetricsStep({
  formData,
  handleChange,
  setFormData,
}) {
  // Local state for feet and inches
  const [ft, setFt] = useState("");
  const [inVal, setInVal] = useState("");

  // Initialize local state on mount so it doesn't overwrite user input while typing
  useEffect(() => {
    if (formData.height) {
      const totalInches = formData.height / 2.54;
      setFt(Math.floor(totalInches / 12).toString());
      setInVal(Math.round(totalInches % 12).toString());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle changes specifically for feet and inches
  const handleHeightChange = (e, field) => {
    const val = e.target.value;

    // Validate input (allow only numbers)
    if (val !== "" && isNaN(Number(val))) return;

    let newFt = field === "ft" ? val : ft;
    let newIn = field === "in" ? val : inVal;

    // Enforce max 11 inches
    if (field === "in" && Number(val) > 11) {
      newIn = "11";
    }

    if (field === "ft") setFt(newFt);
    if (field === "in") setInVal(newIn);

    // Calculate cm and update parent formData if both or at least ft/in is provided
    if (newFt !== "" || newIn !== "") {
      const feetToCm = Number(newFt || 0) * 30.48;
      const inchesToCm = Number(newIn || 0) * 2.54;
      const totalCm = Math.round(feetToCm + inchesToCm);
      setFormData({ ...formData, height: totalCm });
    } else {
      setFormData({ ...formData, height: "" });
    }
  };

  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pt-2"
    >
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground block mb-2">
          Height
        </label>
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <InputGroup
              type="number"
              name="ft"
              placeholder="foot"
              value={ft}
              onChange={(e) => handleHeightChange(e, "ft")}
              icon={<Ruler size={18} />}
              required
            />
          </div>
          <div className="flex-1">
            <InputGroup
              type="number"
              name="in"
              placeholder="inch"
              value={inVal}
              onChange={(e) => handleHeightChange(e, "in")}
              max="11"
              icon={<Ruler size={18} />}
            />
          </div>
        </div>

        {/* Helper text to show calculated cm */}
        <div className="h-5">
          {formData.height && (
            <p className="text-xs text-muted-foreground mt-1 ml-1 tracking-wide">
              Calculated:{" "}
              <span className="font-semibold text-primary">
                {formData.height} cm
              </span>
            </p>
          )}
        </div>
      </div>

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
