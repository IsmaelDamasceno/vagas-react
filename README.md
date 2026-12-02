# OpenBoard

Grupo: Ismael Damasceno

## Melhorias de design

- Melhora no design da tela de login, espaçando melhor cada campo, alinhando ao centro para melhor legibilidade, adicionando destaque ao botão de logar para ficar consistente com o resto dos botões do site
- Na tela home o card de vaga foi feito inteiramente clicável, com cursor pointer, e efeito de hover com box-shadow, translate-y, para interação mais legível e mais fácil.
- Na tela de 404 melhor alinhamento e posicionamento dos itens
- Na tela de detalhes da vaga, cada campo foi colocado em um card postos em uma grade com ícones para melhor organização.
- Css do preflight do tailwind para normalizar os estilos base.

## Melhorias de funcionalidade

- Atualizando projeto para typescript para melhor integração de tipos e qualidade de desenvolvimento
- Adicionando children no header para não renderizar o botão de cadastrar vaga a não ser na home
- Generalizando algumas classes para utlizar em outras páginas
- Clicar no header volta para a home.
- Novo campo "tipo de contratação" nas vagas (Efetivo ou Estágio)
- Novo campo `descricao` nas vagas
- Componente `VagaFilter` reutilizável para os três grupos de filtro
