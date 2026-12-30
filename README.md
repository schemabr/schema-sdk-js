# schemabr

SDK oficial das APIs da [Schema](https://schema.com.br): CNPJ (Receita Federal, inclusive o CNPJ alfanumérico) e CEP (com código IBGE e coordenadas). Sem dependências; Node 18+, Bun, Deno e funções de borda.

```bash
npm install schemabr
```

```ts
import { Schema, isValidCnpj } from "schemabr";

const schema = new Schema({
  cnpjKey: process.env.CNPJ_API_KEY,
  cepKey: process.env.CEPS_API_KEY,
});

isValidCnpj("12.ABC.345/01DE-35"); // true: só os dígitos verificadores, sem rede

const empresa = await schema.cnpj("33.000.167/0001-01"); // null quando o CNPJ não existe
console.log(empresa?.razao_social, empresa?.ativa);

const nome = await schema.cnpjNome("33000167000101"); // só os nomes, mais leve

const cep = await schema.cep("01001-000");
console.log(cep?.municipio.codigo_ibge, cep?.localizacao);
```

As chaves são secretas: use o SDK no servidor, nunca no navegador. Crie as suas grátis em [schema.com.br/entrar](https://schema.com.br/entrar).

- `cnpj(cnpj)`, `cnpjNome(cnpj)`, `cep(cep)`: o recurso, ou `null` quando não existe (404).
- Outros erros (chave inválida, formato errado) lançam `SchemaError`, com `status`.
- `isValidCnpj`, `cleanCnpj`, `maskCnpj`: CNPJ numérico e alfanumérico, sem rede.

Documentação: [schema.com.br/docs](https://schema.com.br/docs/inicio).

## Publicar uma versão

Mude `version` no `package.json`, faça o commit e crie a tag `v<versão>` (`git tag v0.1.1 && git push origin v0.1.1`): o workflow `publish` testa e publica no npm.
