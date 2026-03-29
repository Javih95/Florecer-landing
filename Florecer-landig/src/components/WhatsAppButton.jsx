export default function WhatsAppButton() {

  const whatsappNumber = "541156057897";

  const message = "Hola, quiero consultar por sus servicios";

  const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={link}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      💬
    </a>
  );
}