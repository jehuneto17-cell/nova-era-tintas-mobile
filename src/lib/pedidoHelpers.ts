import type { Pedido, PedidoEstado } from "./types";

export const STATUS_META: Record<PedidoEstado, { label: string; bg: string; fg: string }> = {
  em_negociacao: { label: "Em Negociação", bg: "#FFB703", fg: "#012418" },
  aguardando_pagamento: { label: "A Pagar", bg: "#0088B7", fg: "#FFFFFF" },
  aguardando_confirmacao: { label: "Confirmando", bg: "#FF9500", fg: "#FFFFFF" },
  pago: { label: "Pago", bg: "#00B20B", fg: "#FFFFFF" },
  separacao: { label: "Preparando", bg: "#00C9FF", fg: "#012418" },
  enviado: { label: "Enviado", bg: "#00D97E", fg: "#012418" },
  entregue: { label: "Entregue", bg: "#999999", fg: "#FFFFFF" },
  cancelado: { label: "Cancelado", bg: "#E63946", fg: "#FFFFFF" },
  expirado: { label: "Expirado", bg: "#999999", fg: "#FFFFFF" },
};

export function pedidoTotal(pedido: Pedido): number {
  return pedido.itens.reduce((s, i) => s + i.preco * i.qtd, 0) + pedido.frete - (pedido.desconto ?? 0);
}

export function pedidoSubtotal(pedido: Pedido): number {
  return pedido.itens.reduce((s, i) => s + i.preco * i.qtd, 0);
}

/** Pedido ainda não liberado pela loja (ou encerrado): não pode pagar nem mandar comprovante. */
export function pagamentoBloqueado(p: Pedido): boolean {
  if ((p.pagamento ?? "pix") !== "pix") return true; // paga na entrega/retirada
  return p.estado === "em_negociacao" || p.estado === "cancelado" || p.estado === "expirado";
}

/** Por que o PIX/comprovante está bloqueado (texto para o cliente). */
export function motivoBloqueio(p: Pedido): string {
  if ((p.pagamento ?? "pix") !== "pix") return "Este pedido é pago na entrega ou na retirada, não precisa de PIX.";
  if (p.estado === "em_negociacao") return "A loja está conferindo seu pedido. O pagamento via PIX é liberado logo depois.";
  return "Este pedido não está mais aguardando pagamento.";
}
