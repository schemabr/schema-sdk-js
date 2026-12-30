# schemabr

SDK oficial das APIs da [Schema](https://schema.com.br): CNPJ (Receita Federal, inclusive o CNPJ alfanumérico) e CEP (com código IBGE e coordenadas). Sem dependências; Node 18+, Bun, Deno e funções de borda.

```bash
npm install schemabr
```

```ts
import { CNPJ, CEP, isValidCnpj } from "schemabr";

const cnpj = new CNPJ({ key: process.env.SCHEMA_API_KEY });
const cep = new CEP({ key: process.env.SCHEMA_API_KEY });

const empresa = await cnpj.get("33.000.167/0001-01"); // null quando o CNPJ não existe
console.log(empresa?.razao_social, empresa?.ativa);

const nome = await cnpj.nome("33000167000101"); // só os nomes, mais leve

const endereco = await cep.get("01001-000");
console.log(endereco?.municipio.codigo_ibge, endereco?.localizacao);

isValidCnpj("12.ABC.345/01DE-35"); // true: só os dígitos verificadores, sem rede
```

Cada API é uma classe: importe só as que usar. A mesma chave pode valer para todas, ou cada uma ter a sua.

As chaves são secretas: use o SDK no servidor, nunca no navegador. Crie as suas grátis em [schema.com.br/entrar](https://schema.com.br/entrar).

- `CNPJ`: `get(cnpj)` e `nome(cnpj)`. `CEP`: `get(cep)`. Devolvem o recurso, ou `null` quando não existe (404).
- Outros erros (chave inválida ou sem acesso à API, créditos esgotados, formato errado) lançam `SchemaError`, com `status`.
- `isValidCnpj`, `cleanCnpj`, `maskCnpj`: CNPJ numérico e alfanumérico, sem rede.

Documentação: [schema.com.br/docs](https://schema.com.br/docs/inicio).

## Publicar uma versão

Mude `version` no `package.json`, faça o commit e crie a tag `v<versão>` (`git tag v0.1.1 && git push origin v0.1.1`): o workflow `publish` testa e publica no npm.
