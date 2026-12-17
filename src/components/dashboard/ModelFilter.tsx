
import {
  FormControl,
  MenuItem,
  Select,
  InputAdornment,
} from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import type { UsageRange } from "../../types/usageTypes";
import { ModelTrainingRounded } from "@mui/icons-material";

interface ModelFilterProps {
  value: string;
  onChange: (range: string) => void;
  modelList: string[]
}

export default function ModelFilter({
  value,
  onChange,
  modelList,
}: ModelFilterProps) {
  return (
    <FormControl size="small" sx={{ minWidth: 155 }}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        startAdornment={
          <InputAdornment position="start">
            <ModelTrainingRounded/>
          </InputAdornment>
        }
        sx={{
          color: "#F8FAFC",
          backgroundColor: "#151D30",
          borderRadius: "4px",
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
        {
            (modelList || ["local-llama"]).map((model) =>(
                <MenuItem value = {model} key = {model}>{model}</MenuItem>
            )

            )
        }
        
      </Select>
    </FormControl>
  );
}
