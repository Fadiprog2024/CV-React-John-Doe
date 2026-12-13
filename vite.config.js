import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'./',build:{rollupOptions:{input:Object.fromEntries(['index','services','realisations','blog','contact','mentions-legales','github'].map(p=>[p,resolve(process.cwd(),p+'.html')]))}}});
