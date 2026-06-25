# Busca CEP - React + ViaCEP

Projeto gerado a partir do roteiro "Busca de Endereço com React + ViaCEP".

## Como executar no VSCode

1. Extraia este projeto em uma pasta no seu computador.
2. Abra a pasta no VSCode (`File > Open Folder...`).
3. Abra um terminal integrado no VSCode (`Terminal > New Terminal`).
4. Instale as dependências:

   ```
   npm install
   ```

5. Execute o projeto:

   ```
   npm run dev
   ```

6. O terminal vai mostrar um endereço local, normalmente:

   ```
   http://localhost:5173
   ```

   Abra esse endereço no navegador (Ctrl+clique no link, no terminal do VSCode, costuma abrir direto).

## Como usar

1. Digite um CEP válido (somente números, 8 dígitos) no campo "CEP".
2. Clique no botão "Buscar CEP".
3. Um alerta vai mostrar Rua, Bairro e Cidade/UF correspondentes ao CEP.

## Estrutura do projeto

```
busca-cep-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # Ponto de entrada (importa o CSS do Bootstrap)
    ├── App.jsx                # Componente pai
    └── components/
        └── BuscaCep.jsx       # Componente filho (busca o CEP via Axios)
```

## Pontos importantes do código (resumo do roteiro)

- **BuscaCep.jsx** usa `forwardRef` + `useImperativeHandle` para expor a função
  `buscarEndereco` ao componente pai, sem precisar de um `<form>` tradicional.
- **App.jsx** usa `useRef` para guardar uma referência ao componente filho e
  chamar `buscaCepRef.current.buscarEndereco()` quando o botão é clicado.
- A requisição usa o Axios para consultar `https://viacep.com.br/ws/{cep}/json/`.
- O campo de CEP só aceita números (`replace(/\D/g, '')`) e é limitado a 8 caracteres.

## Próximos passos sugeridos (opcional)

Se quiser evoluir o projeto além do roteiro original, pode considerar:
- Tratar erro de requisição (`try/catch`) e exibir mensagem amigável se o CEP não existir.
- Mostrar o endereço na tela em vez de usar `alert`.
- Adicionar um indicador de carregamento (loading) enquanto a busca é feita.
