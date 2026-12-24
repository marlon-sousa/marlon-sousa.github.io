---
title: 'snapfit 0.5.0 é publicado, com contêineres assíncronos'
date: 2026-12-23
time: '22:08'
project: 'snapfit'
translationOf: 'snapfit-0-5-0'
---

`async = true` num singleton faz aguardar o que o constrói, e o contêiner passa a ser construído com `new().await`, ou `try_new().await` quando um singleton também pode falhar; o snapfit não depende de nenhum runtime assíncrono, então roda em qualquer um que o programa já use. `#[container(concurrent_build = true)]` começa cada singleton assim que os singletons de que ele precisa estão construídos, de modo que serviços independentes começam juntos, e depois da primeira falha nenhuma construção nova começa. `async = true` num transient torna assíncronos o getter dele e o `get` do provider dele, e receber um valor novo de um transient assim também. `#[container(field_defaults(...))]` define os padrões de todo campo que não diga outra coisa, e substitui o `leaf_build` do contêiner; essa e algumas mudanças mais raras podem impedir que código escrito para a 0.4.0 compile, e as notas nomeiam cada uma. A edição 0.5 do livro ensina contêineres assíncronos, construções concorrentes e transients assíncronos em três capítulos novos.

[A versão no GitHub (em inglês)](https://github.com/marlon-sousa/snapfit-rs/releases/tag/v0.5.0) traz as notas, e [o livro (em inglês)](https://marlon-sousa.com/snapfit-rs/book/v0.5.0/18-waiting-while-the-shop-starts/) tem uma edição para esta versão.
