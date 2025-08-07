// Dans constants/theme.ts

// Couleurs pour le mode clair
export const lightColors = {
  primary: '#FF7A86',
  background: '#FFFFFF',
  card: '#F0F0F0',
  text: '#121212',
  textSecondary: '#666666',
  border: '#E0E0E0',
};

// Couleurs pour le mode sombre
export const darkColors = {
  primary: '#FF7A86',
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  border: '#3D3A47',
};

// Les tailles et polices ne changent pas avec le thème
export const SIZES = {
  padding: 16,
  borderRadius: 12,
  h1: 32,
  h2: 24,
  h3: 20,
  body: 16,
  caption: 12,
};

// Note : On retire les couleurs d'ici, car elles seront dynamiques
export const FONTS = {
  h1: { fontFamily: 'Poppins-Bold', fontSize: SIZES.h1 },
  h2: { fontFamily: 'Poppins-Bold', fontSize: SIZES.h2 },
  h3: { fontFamily: 'Poppins-Bold', fontSize: SIZES.h3 },
  body: { fontFamily: 'Poppins-Regular', fontSize: SIZES.body },
  caption: { fontFamily: 'Poppins-Regular', fontSize: SIZES.caption },
};