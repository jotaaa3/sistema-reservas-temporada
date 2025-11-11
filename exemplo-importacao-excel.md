# Exemplo de Planilha para Importação de Reservas

Esta planilha mostra o formato correto para importar reservas via Excel.

## Colunas Obrigatórias:
- **Nome do Hóspede**: Nome completo do hóspede
- **Telefone**: Telefone com DDD (ex: 11999887766)
- **Check-in**: Data de entrada (formato: YYYY-MM-DD)
- **Check-out**: Data de saída (formato: YYYY-MM-DD)

## Colunas Opcionais:
- **Email**: Email do hóspede
- **Valor**: Valor total da reserva (apenas números)
- **Observações**: Observações sobre a reserva

## Exemplo de Dados:

| Nome do Hóspede | Email | Telefone | Check-in | Check-out | Valor | Observações |
|----------------|-------|----------|----------|-----------|-------|-------------|
| João Silva | joao@email.com | 11999887766 | 2024-02-01 | 2024-02-05 | 800.00 | Hóspede VIP |
| Maria Santos | maria@email.com | 11988776655 | 2024-02-10 | 2024-02-15 | 1200.00 | Primeira vez |
| Pedro Costa | pedro@email.com | 11977665544 | 2024-02-20 | 2024-02-25 | 1000.00 | Aniversário |

## Instruções:

1. Salve sua planilha no formato Excel (.xlsx ou .xls)
2. Acesse o painel administrativo
3. Vá em "Reservas" > "Importar Excel"
4. Selecione o arquivo e clique em "Importar"
5. O sistema irá processar e mostrar o resultado

## Observações Importantes:

- As datas devem estar no formato YYYY-MM-DD
- O telefone deve conter apenas números (com DDD)
- O valor deve conter apenas números (use ponto para decimais)
- Não deixe linhas vazias entre os dados
- A primeira linha pode conter cabeçalhos (será ignorada)

## Formato Alternativo de Colunas:

O sistema também aceita estes nomes de colunas:
- **nome_hospede** ou **Nome** (em vez de "Nome do Hóspede")
- **email_hospede** ou **E-mail** (em vez de "Email")
- **telefone_hospede** ou **Celular** (em vez de "Telefone")
- **check_in** ou **Data Entrada** (em vez de "Check-in")
- **check_out** ou **Data Saída** (em vez de "Check-out")
- **valor_total** ou **Preço** (em vez de "Valor")
- **observacoes** ou **Notas** (em vez de "Observações")
