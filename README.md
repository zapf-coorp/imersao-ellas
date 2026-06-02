# imersao-ellas

## Como Rodar em Desenvolvimento (DEV)

1. Instale as dependências do projeto executando:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento e compile os arquivos CSS com um único comando:
   ```bash
   npm run dev
   ```
   Isso iniciará um servidor em `http://localhost:3000` e monitorará as alterações nos arquivos SCSS para atualizar automaticamente.

## Preparando para Produção (PROD)

1. Instale as dependências do projeto executando:
   ```bash
   npm install
   ```

2. Compile os arquivos CSS para produção:
   ```bash
   npm run build:css
   ```

3. Execute o build completo:
   ```bash
   npm run build
   ```

4. Inicie o servidor de produção:
   ```bash
   npm run preview
   ```
   Isso iniciará um servidor em `http://localhost:4000`.