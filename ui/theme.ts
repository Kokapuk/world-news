import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  globalCss: {
    body: {
      paddingTop: '12',
      width: {
        base: '100%',
        md: '50rem',
      },
      px: {
        base: '4',
        md: '0',
      },
      marginInline: 'auto',
      colorPalette: 'green',
    },
  },
});

export default createSystem(defaultConfig, config);
