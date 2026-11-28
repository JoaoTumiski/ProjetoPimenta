/**
 * Contato pelo WhatsApp, o canal que cliente e lava-car já usam no dia a dia.
 * O link `wa.me` abre o app do WhatsApp (ou o site, se não estiver instalado).
 */

/** Número no formato internacional, só dígitos ("5545999286202"), ou null se não parecer um telefone. */
export function telefoneInternacional(telefone: string): string | null {
  const digitos = telefone.replace(/\D/g, "");
  // Com DDD (10 dígitos fixo, 11 celular): falta o 55 do Brasil.
  if (digitos.length === 10 || digitos.length === 11) return `55${digitos}`;
  if ((digitos.length === 12 || digitos.length === 13) && digitos.startsWith("55")) return digitos;
  return null;
}

/** Link para abrir a conversa no WhatsApp, já com a mensagem escrita (o usuário ainda envia). */
export function linkWhatsApp(telefone: string, mensagem?: string): string | null {
  const numero = telefoneInternacional(telefone);
  if (!numero) return null;
  return `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;
}
