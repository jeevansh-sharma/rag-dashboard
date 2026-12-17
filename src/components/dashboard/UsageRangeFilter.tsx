
import {
  FormControl,
  MenuItem,
  Select,
  InputAdornment,
} from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import type { UsageRange } from "../../types/usageTypes";

interface UsageRangeFilterProps {
  value: UsageRange;
  onChange: (range: UsageRange) => void;
}

export default function UsageRangeFilter({
  value,
  onChange,
}: UsageRangeFilterProps) {
  return (
    <FormControl size="small" sx={{ minWidth: 155 }}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value as UsageRange)}
        startAdornment={
          <InputAdornment position="start">
            <CalendarMonthOutlinedIcon
              sx={{ color: "#A5B4FC", fontSize: 19 }}
            />
          </InputAdornment>
        }
        sx={{
          color: "#F8FAFC",
          backgroundColor: "#151D30",
          borderRadius: 2,
          fontSize: 13,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#334155",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#635BFF",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#635BFF",
          },
          "& .MuiSvgIcon-root": {
            color: "#94A3B8",
          },
        }}
        MenuProps={{
  slotProps: {
    paper: {
      sx: {
        backgroundColor: "#151D30",
        color: "#F8FAFC",
        border: "1px solid #334155",
        "& .MuiMenuItem-root": {
          fontSize: 13,
          "&:hover": {
            backgroundColor: "#26334D",
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(99, 91, 255, 0.2)",
          },
        },
      },
    },
  },
}}
      >
        
        <MenuItem value="7d">Last 7 days</MenuItem>
        <MenuItem value="30d">Last 30 days</MenuItem>
        <MenuItem value="90d">Last 90 days</MenuItem>
        <MenuItem value="all">All time</MenuItem>
      </Select>
    </FormControl>
  );
}
