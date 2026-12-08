---
title: 'snapfit 0.4.0 é publicado, com transients'
date: 2026-12-08
time: '20:07'
project: 'snapfit'
translationOf: 'snapfit-0-4-0'
---

Um campo marcado com `#[transient]` é construído de novo a cada get, e pertence a quem pediu, enquanto um singleton é construído uma vez e compartilhado. Um singleton que depende de um transient nunca recebe um valor dele para guardar: recebe o provider do transient, cujo `get()` faz um valor novo a cada chamada. `context = Address` faz um transient receber um valor que só quem o chama conhece, passado ao getter e ao provider e adiante a tudo o que é construído a partir dele. `fallible = true` permite que um transient falhe, e `error = <Type>` permite que falhe com um tipo de erro seu, que quem chamou recebe de volta inteiro; o contêiner continua sendo construído com `new()`. A edição 0.4 do livro ensina transients e providers, depois contextos e falhas, em dois capítulos novos.

[A versão no GitHub (em inglês)](https://github.com/marlon-sousa/snapfit-rs/releases/tag/v0.4.0) traz as notas, e [o livro (em inglês)](https://marlon-sousa.com/snapfit-rs/book/v0.4.0/16-a-fresh-value-for-every-use/) tem uma edição para esta versão.
