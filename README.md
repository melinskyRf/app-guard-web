# App Guard

Editor de listas de bloqueio de aplicativos para Windows.

## Como explorar

Adicione um executável, confira a lista e remova o item. Ao recarregar, a lista inicial volta a aparecer.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/hooks/useApplicationList.ts`](src/hooks/useApplicationList.ts)
- [Dependências e comandos](package.json)

O estado fica na memória do navegador. A tela de API descreve uma possível integração. O painel sozinho não interfere nos processos do computador.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
