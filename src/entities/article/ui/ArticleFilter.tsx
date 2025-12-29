import Box from "@mui/material/Box"
import { useArticleStore } from "../store/articleStore"
import TextField from "@mui/material/TextField"
import InputAdornment from "@mui/material/InputAdornment"
import Icon from "../../../shared/ui/Icon"

export default function ArticleFilter() {
  const setKeywords = useArticleStore(state => state.setKeywords)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const keywords = value
      .split(/[\s,]+/)
      .map(k => k.trim().toLowerCase())
      .filter(Boolean)
    setKeywords(keywords)
  }

  return (
    <Box>
      <TextField
        fullWidth
        placeholder="Search articles by keywords"
        onChange={handleChange}
        variant="outlined"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Icon
                name="icon-search"
                size={20}
                color="text.secondary"
              />
            </InputAdornment>
          ),
        }}
        sx={{
          maxWidth: "600px",
          "& .MuiOutlinedInput-root": {
            fontFamily: "Montserrat",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: 1.5,
            height: "50px",
            boxShadow: "0px 0px 24px 0px rgba(0, 0, 0, 0.05)",
          },
          "& .MuiInputLabel-root": {
            lineHeight: "1.2em", 
          },
          "& .MuiInputLabel-outlined": {
            transform: "translate(14px, 16px) scale(1)",
          },
          "& .MuiInputLabel-shrink": {
            transform: "translate(14px, -6px) scale(0.75)",
          }
        }}
      />
    </Box>
  )
}
