import {Platform} from 'react-native';

// Runtime source of truth; DESIGN.md records the accepted mapping and rationale.
export const palette = {
  dark: {bg:'#091522',surface:'#112537',raised:'#1B3549',text:'#FFFAEF',muted:'#B7C9D7',line:'#344D60',accent:'#F2C66E',icon:'#F2C66E',accentText:'#15212C',danger:'#FFB4AE',dangerBg:'#4B2C32',hero:'#0D2031',heroText:'#FFFAEF',heroMuted:'#B7C9D7',artRoad:'#385367',shadow:'#070D17'},
  light: {bg:'#F5F3EE',surface:'#FFFFFF',raised:'#EDEBE4',text:'#1A2940',muted:'#52647C',line:'#CED7E4',accent:'#F2C66E',icon:'#80550B',accentText:'#15212C',danger:'#9C2933',dangerBg:'#FFE9EB',hero:'#0D2031',heroText:'#FFFAEF',heroMuted:'#B7C9D7',artRoad:'#385367',shadow:'#12232C'},
};
export const design = {
  brand: {background:'#091522',ink:'#FFFFFF',muted:'#DCE6E1'},
  radius: {card:18,control:12,chip:8},
  space: {page:18,section:18,card:17},
  font: {body:Platform.select({ios:'System',android:'sans-serif',default:'system-ui'}),data:Platform.select({ios:'Menlo',android:'monospace',default:'monospace'})},
  motion: {press:140,enter:260,stagger:38,route:6800},
};
