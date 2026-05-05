# Exercício 3: Sistema de Reservas de Hotel

Este projeto implementa um sistema simples de gerenciamento de reservas de hotel em TypeScript, focado nos conceitos de Orientação a Objetos como classes, construtores, encapsulamento e tipagem explícita.

## Estrutura do Código

O arquivo `sistema.ts` contém:
1. **Classe `Reserva`**: Representa uma reserva com propriedades para número do quarto, nome do hóspede, e as datas de entrada e saída.
2. **Classe `Hotel`**: Gerencia as reservas ativas utilizando um array privado. Possui métodos para registrar novas reservas, cancelar reservas ativas pelo número do quarto e consultar o status de um quarto ("Reservado" ou "Disponível").
3. **Funções de Teste**: A função `executarTestes()` simula o uso do sistema, registrando reservas, testando possíveis erros (cancelamentos de quartos sem reserva e conflito de quartos), e consultando os status.

## Pré-requisitos

Para executar este projeto, você precisará do [Node.js](https://nodejs.org/) instalado em sua máquina.

Também é recomendado instalar o pacote `ts-node` globalmente (junto com o `typescript`) para executar arquivos TypeScript diretamente pelo terminal sem a necessidade de compilá-los previamente:

```bash
npm install -g typescript ts-node
```

## Como Executar

Com o `ts-node` instalado, você pode executar o programa diretamente. 

Abra o terminal na pasta onde o arquivo `sistema.ts` está localizado (`c:\Users\Unifan\Downloads\at3`) e rode o comando:

```bash
ts-node sistema.ts
```

### Alternativa usando compilação (tsc)

Se preferir não usar o `ts-node`, você pode compilar o código TypeScript em JavaScript e então rodá-lo utilizando apenas o Node.js:

1. Compile o arquivo TypeScript:
   ```bash
   tsc sistema.ts
   ```
   *Este comando irá gerar um arquivo chamado `sistema.js` na mesma pasta.*

2. Execute o arquivo gerado com o Node:
   ```bash
   node sistema.js
   ```

## Testes Realizados

Ao executar o código, o terminal exibirá a simulação que foi implementada contendo os seguintes testes:
- **Registro de Reservas**: Criação de duas reservas distintas e registro com sucesso.
- **Tratamento de Conflito**: Tentativa de registrar uma nova reserva em um quarto que já está ocupado.
- **Consulta de Status**: Verificação dos status dos quartos ocupados e de um quarto que não recebeu reservas ("Disponível").
- **Cancelamento de Reserva**: Cancelamento bem sucedido da reserva de um quarto ocupado.
- **Tratamento de Cancelamento Inexistente**: Tentativa de cancelar uma reserva num quarto (ex: 999) que não possui hóspede no momento.
- **Consulta de Status Pós-Cancelamento**: Nova verificação do status de um quarto cuja reserva foi cancelada (deve retornar "Disponível").
