# Estudo de useEffect com consumo de API pública

Aplicação em React criada com foco no estudo do hook **useEffect**, utilizando uma API pública para listar personagens com paginação, estados de carregamento e tratamento de erros.

## 🎯 Objetivo

Este projeto tem como objetivo praticar:

- Uso do hook `useEffect` para fazer requisições HTTP na montagem do componente.
- Controle de estado com `useState` para dados, loading e erro.
- Paginação baseada nas informações de navegação (`next` e `prev`) retornadas pela API.
- Ajustes simples de layout responsivo utilizando estilos inline e detecção manual da largura da janela.[web:38][web:133]

## 🧠 Conceitos praticados

- Disparo de efeitos apenas uma vez, usando `useEffect` com array de dependências vazio.
- Encapsulamento da lógica de busca em uma função reutilizável (`fetchPage`).
- Tratamento de erros de rede e de resposta HTTP (`response.ok`) com feedback visual para o usuário.
- Renderização condicional para estados de carregamento, erro e dados disponíveis.[web:38][web:131]

## ⚙️ Tecnologias utilizadas

- React
- Hooks: `useEffect` e `useState`
- Fetch nativo do navegador para consumo de API pública
- Estilos inline para layout em grid e ajustes básicos de responsividade

## Imagem

<img width="1895" height="906" alt="image" src="https://github.com/user-attachments/assets/43f6a490-43e4-4c3c-850f-9dff5fb31eca" />

