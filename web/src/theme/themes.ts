export interface ThemeTokens {
  text: string
  background: string
  surface: string
  border: string
  primary: string
  secondary: string
  accent: string
}

export interface Theme {
  id: string
  name: string
  tokens: ThemeTokens
}

// Add more entries here to make additional themes selectable later.
export const themes: Theme[] = [
  {
    id: 'default',
    name: 'Default',
    tokens: {
      text: '#edf3f6',
      background: '#04080a',
      surface: '#0b1418',
      border: '#16232a',
      primary: '#98c4d8',
      secondary: '#2c6680',
      accent: '#53a5ca',
    },
  },
]

export const defaultThemeId = themes[0].id
