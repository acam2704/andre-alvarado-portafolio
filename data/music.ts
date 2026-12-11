export type MusicTrack = {
  title: string;
  cover: string;
  video: string;
};

export type MusicArtist = {
  name: string;
  cover: string;
  initials: string;
  signature: string;
  reflection: string;
  tracks: MusicTrack[];
};

function localTrack(
  title: string,
  artistFolder: string,
  trackFolder: string,
  coverFile = "img.png",
  videoFile = "video.mp4"
): MusicTrack {
  const folder = `/music/${artistFolder}/${trackFolder}`;
  return {
    title,
    cover: `${folder}/${coverFile}`,
    video: `${folder}/${videoFile}`,
  };
}

export const musicArtists: MusicArtist[] = [
  {
    name: "José y el toro",
    cover: "/music/jose y el toro/principal.png",
    initials: "JT",
    signature:
      "Conversational songwriting shaped by tenderness and everyday detail.",
    reflection:
      "I return to these songs for their close-up lyrics and the warmth they bring to everyday moments.",
    tracks: [
      localTrack("Reloj Ingrato", "jose y el toro", "reloj ingrato"),
      localTrack("Cuando Cuando", "jose y el toro", "cuando cuando"),
      localTrack("Te Manifesté", "jose y el toro", "te manifeste", "img2.png"),
      localTrack("Entrelazados", "jose y el toro", "entrelazados"),
      localTrack("Aquí todo está bien", "jose y el toro", "aqui todo esta bien"),
      localTrack(
        "La casa de nuestros sueños",
        "jose y el toro",
        "la casa de nuestros suenos"
      ),
      localTrack("Nadie está solo", "jose y el toro", "nadie esta solo"),
      localTrack("Te pintaré", "jose y el toro", "te pintare"),
      localTrack(
        "Una ciudad en el bolsillo",
        "jose y el toro",
        "una ciudad en el bolsillo"
      ),
      localTrack("Para Siempre", "jose y el toro", "para siempre"),
      localTrack("Vida mía", "jose y el toro", "vida mia"),
      localTrack("En tus ojitos", "jose y el toro", "en tus ojitos"),
      localTrack("Nunca Fuimos", "jose y el toro", "nunca fuimos"),
      localTrack(
        "Desde mi habitación",
        "jose y el toro",
        "desde mi habitacion"
      ),
      localTrack("Pálida Lunea", "jose y el toro", "palida luna"),
      localTrack(
        "Los lugares más bonitos",
        "jose y el toro",
        "los lugares mas bonitos"
      ),
    ],
  },
  {
    name: "Manuel Medrano",
    cover: "/music/manuel medrano/principal.png",
    initials: "MM",
    signature:
      "Rich vocals with a modern blend of Latin pop, soul, and R&B.",
    reflection:
      "His expressive voice and polished melodies make the songs feel intimate without losing their scale.",
    tracks: [
      localTrack("La Distancia", "manuel medrano", "la distancia"),
    ],
  },
  {
    name: "Jósean Log",
    cover: "/music/josean log/principal.png",
    initials: "JL",
    signature:
      "Playful wordplay, acoustic colors, and bright folk-pop arrangements.",
    reflection:
      "I like the playful, gentle arrangements; they make reflective songs feel light and easy to revisit.",
    tracks: [
      localTrack("Beso", "josean log", "beso"),
      localTrack("ChaChaChá", "josean log", "chachacha"),
      localTrack("Pruébame a Ti", "josean log", "pruebame a ti"),
      localTrack("Doma", "josean log", "doma"),
      localTrack("La Luna", "josean log", "la luna"),
      localTrack("Si hay algo", "josean log", "si hay algo"),
      localTrack(
        "Combustión",
        "josean log",
        "combustion",
        "combustion.png",
        "img.mp4"
      ),
      localTrack(
        "Contento de Contento",
        "josean log",
        "contento de contento"
      ),
      localTrack("Tierra", "josean log", "tierra"),
    ],
  },
  {
    name: "Darviin",
    cover: "/music/darviin/principal.png",
    initials: "D",
    signature:
      "Heartfelt delivery and spiritually rooted songwriting.",
    reflection:
      "The direct emotion and spiritual themes give these songs a calm, reassuring quality.",
    tracks: [
      localTrack("¿De Quién Serás?", "darviin", "de quien seras"),
      localTrack("Bésame (Cnt. 1:1)", "darviin", "besame"),
      localTrack("Ojos de Girasol", "darviin", "ojos de girasol"),
      localTrack("Ella, Qué Cosa Más Bella", "darviin", "ella que cosa mas bella"),
    ],
  },
  {
    name: "Juan Luis Guerra",
    cover: "/music/juan luis guerra/principal.png",
    initials: "JG",
    signature:
      "Caribbean rhythms, poetic storytelling, and jazz-inflected harmonies.",
    reflection:
      "I love how Caribbean rhythms and vivid storytelling give each song its own momentum.",
    tracks: [
      localTrack("Las Avispas", "juan luis guerra", "las avispas"),
      localTrack("La Travesía", "juan luis guerra", "la travesia"),
      localTrack("Vale La Pena", "juan luis guerra", "vale la pena"),
      localTrack("Mi Bendición", "juan luis guerra", "mi bendicion"),
      localTrack("La Bilirrubina", "juan luis guerra", "bilirrubina"),
      localTrack("Bachata en Fukuoka", "juan luis guerra", "bachata en fukuoka"),
    ],
  },
  {
    name: "Marc Anthony",
    cover: "/music/marc anthony/principal.png",
    initials: "MA",
    signature:
      "A bold, resonant voice at the heart of high-energy salsa.",
    reflection:
      "His powerful voice and salsa arrangements bring a sense of drama and celebration I keep returning to.",
    tracks: [
      localTrack("Flor Pálida", "marc anthony", "flor palida"),
      localTrack("Ahora Quién", "marc anthony", "ahora quien"),
      localTrack("Tu Amor Me Hace Bien", "marc anthony", "tu amor me hace bien"),
      localTrack("Vivir Mi Vida", "marc anthony", "vivir mi vida"),
    ],
  },
  {
    name: "Her's",
    cover: "/music/hers/principal.png",
    initials: "H",
    signature:
      "Dreamy guitar tones and understated, bittersweet indie pop.",
    reflection:
      "Their soft, nostalgic sound makes these songs feel relaxed and quietly bittersweet.",
    tracks: [
      localTrack("She Needs Him", "hers", "she needs him"),
      localTrack("What Once Was", "hers", "what once was"),
      localTrack("Harvey", "hers", "harvey", "img2.png"),
      localTrack("Don't Think It Over", "hers", "dont think it over"),
    ],
  },
  {
    name: "Laufey",
    cover: "/music/laufey/principal.png",
    initials: "L",
    signature:
      "Jazz harmony, orchestral touches, and intimate, conversational vocals.",
    reflection:
      "I enjoy the delicate voice and jazz-influenced arrangements that make her songs feel intimate and timeless.",
    tracks: [
      localTrack("Madwoman", "laufey", "madwoman"),
      localTrack("Lover Girl", "laufey", "lover girl"),
      localTrack("Falling Behind", "laufey", "falling behind"),
      localTrack("I Wish You Love", "laufey", "i wish you love"),
      localTrack("Trouble", "laufey", "trouble"),
      localTrack(
        "Let Me Break Your Heart Again",
        "laufey",
        "let me break your heart again"
      ),
      localTrack(
        "Everything I Know About Love",
        "laufey",
        "everything i know about love"
      ),
    ],
  },
  {
    name: "Good Kid",
    cover: "/music/good kid/principal.png",
    initials: "GK",
    signature:
      "Fast, hook-driven indie rock with bright guitars and animated vocals.",
    reflection:
      "Bright guitars and restless energy make these songs an instant lift when I want something vivid.",
    tracks: [
      localTrack("Cicada", "good kid", "cicada"),
      localTrack("Summer", "good kid", "summer"),
      localTrack("Mimi's Delivery Service", "good kid", "mimis delivery service"),
      localTrack("First Rate Town", "good kid", "first rate town"),
      localTrack("From The Start", "good kid", "from the start"),
      localTrack("Second Rate Town", "good kid", "second rate town"),
    ],
  },
  {
    name: "The Rare Occasions",
    cover: "/music/the rare occasions/principal.png",
    initials: "RO",
    signature:
      "Melodic indie rock pairing sharp hooks with atmospheric guitar work.",
    reflection:
      "I like the contrast between catchy melodies and indie-rock edge; the songs reward another listen.",
    tracks: [
      localTrack("Notion", "the rare occasions", "notion"),
      localTrack("Origami", "the rare occasions", "origami"),
      localTrack("Alone", "the rare occasions", "alone"),
    ],
  },
  {
    name: "Los Vaguens",
    cover: "/music/los vaguens/principal.png",
    initials: "LV",
    signature:
      "Warm guitar-led arrangements and relaxed, melodic songwriting.",
    reflection:
      "Their warm, guitar-led sound gives these tracks a personal, unhurried feeling I enjoy returning to.",
    tracks: [
      localTrack("Las Rosas", "los vaguens", "las rosas"),
      localTrack("Amantes", "los vaguens", "amantes"),
      localTrack("Ya no hay jardín", "los vaguens", "ya no hay jardin"),
      localTrack("Penurias", "los vaguens", "penurias", "img2.png"),
      localTrack("Lo que soy", "los vaguens", "lo que soy"),
      localTrack("California", "los vaguens", "california"),
    ],
  },
];
