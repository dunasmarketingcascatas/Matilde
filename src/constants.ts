export const EVENT_INFO = {
  // ==========================================
  // INFORMAÇÕES DO EVENTO (EDITÁVEIS)
  // ==========================================
  name: "Matilde Fontoura Crespo",
  date: new Date("2026-09-03T11:00:00"),
  dateDisplay: "3 de Setembro de 2026",
  dayOfWeek: "Quinta-feira",
  time: "11:00",

  // URL da Foto de Capa (Matilde). 
  // Pode colocar o link de uma foto real aqui. Se deixar vazio (""), 
  // o sistema exibirá uma moldura elegante vintage de ilustração aquarela perolada.
  mainPhotoUrl: "", 

  ceremony: {
    name: "Igreja da Afurada",
    address: "R. da Igreja 11, 4400-410 Vila Nova de Gaia",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Igreja+da+Afurada+Gaia",
    image: "https://images.unsplash.com/photo-1548625361-12502ec32381?auto=format&fit=crop&q=80&w=800",
  },
  reception: {
    name: "Quinta do Alferes de Castro",
    address: "R. do Alferes de Castro, 4405-595 Gulpilhares",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Quinta+do+Alferes+de+Castro",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
  },
  whatsapp: {
    // Número do WhatsApp com o DDI (Exemplo: 351 para Portugal + número)
    number: "351912345678", 
    // Mensagem automática enviada pelo convidado
    message: "Olá! Gostaria de confirmar a minha presença no batismo da Matilde. Somos [Número] pessoas.",
  },
  menu: {
    welcome: ["Canapés Variados", "Sumos Naturais", "Espumante de Boas-vindas"],
    main: ["Bacalhau com Broa e Batata a Murro", "Vitela Assada à Moda de Lafões"],
    dessert: ["Mesa de Doces Tradicionais", "Frutas Laminadas", "Bolo de Batismo"],
  }
};

