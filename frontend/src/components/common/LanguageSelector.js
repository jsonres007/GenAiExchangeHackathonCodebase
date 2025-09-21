import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  Menu, 
  MenuItem, 
  ListItemIcon, 
  ListItemText,
  Typography
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Translate as TranslateIcon } from '@mui/icons-material';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' }
];

function LanguageSelector({ variant = 'icon', color = 'inherit' }) {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);
  
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    handleClose();
    // Save language preference to localStorage
    localStorage.setItem('i18nextLng', code);
  };
  
  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === i18n.language) || languages[0];
  };
  
  return (
    <Box>
      {variant === 'icon' ? (
        <Button
          color={color}
          onClick={handleClick}
          startIcon={<TranslateIcon />}
        >
          {getCurrentLanguage().code.toUpperCase()}
        </Button>
      ) : (
        <Button
          color={color}
          onClick={handleClick}
          startIcon={<TranslateIcon />}
        >
          {getCurrentLanguage().name}
        </Button>
      )}
      
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          style: {
            width: 200,
          },
        }}
      >
        {languages.map((language) => (
          <MenuItem 
            key={language.code} 
            onClick={() => changeLanguage(language.code)}
            selected={i18n.language === language.code}
          >
            <ListItemIcon sx={{ fontSize: '1.2rem' }}>
              {language.flag}
            </ListItemIcon>
            <ListItemText>{language.name}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}

export default LanguageSelector;
