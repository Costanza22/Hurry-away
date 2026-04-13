import type { AreaAlert, GuideTopic, RescueStat } from "@/lib/types";
import { REGION_LABEL } from "@/lib/region-norte-sc";

/** Fallback quando o site da Defesa Civil não retorna posts filtráveis (rede, HTML, etc.). */
export const alerts: AreaAlert[] = [
  {
    id: "local-ciclone-1",
    type: "ciclone",
    title: "Ciclone extratropical · vento e mar agitado no litoral",
    region: `${REGION_LABEL} · Litoral Norte`,
    magnitude: "Rajadas 70–90 km/h · ondas 3–5 m",
    severity: "alto",
    updatedAt: "Exemplo local",
    summary:
      "Sistema típico na costa catarinense: ressaca, erosão em praias, interrupção de travessias e risco a pesca artesanal. Evite orla e molhes durante o pico do vento.",
    source: "local",
  },
  {
    id: "local-chuva-1",
    type: "inundacao",
    title: "Chuva volumosa no Vale do Itajaí",
    region: `${REGION_LABEL} · Itajaí e entorno`,
    magnitude: "Acumulados previstos 80–120 mm / 48 h",
    severity: "moderado",
    updatedAt: "Exemplo local",
    summary:
      "Rios e áreas urbanas baixas podem encher rápido. Monitore pontos de alagamento históricos e evite cruzar enxurrada com veículo.",
    source: "local",
  },
  {
    id: "local-vento-1",
    type: "tempestade",
    title: "Rajadas associadas à frente fria",
    region: `${REGION_LABEL} · Planalto Norte`,
    magnitude: "Rajadas pontuais 60–80 km/h",
    severity: "moderado",
    updatedAt: "Exemplo local",
    summary:
      "Quedas de galhos, telhas soltas e rede elétrica afetada são comuns. Reforce fixações em áreas urbanas e zona rural.",
    source: "local",
  },
];

export const guides: GuideTopic[] = [
  {
    id: "g-ciclone",
    title: "Ciclone extratropical (costa Norte / SC)",
    description: "Combinação de vento sul forte, mar agitado e chuva — cenário frequente no Atlântico Sul.",
    icon: "wind",
    steps: [
      "Evite passeios na orla, trapiches e pedras molhadas; ondas de surpreendem mesmo com céu claro.",
      "Afaste-se de chuveiros elétricos e tomadas durante raios; prefira sinais por SMS/rádio se a rede oscilar.",
      "Reforce portas e janelas voltadas ao sul; guarde móveis soltos em varandas.",
      "Se mora em encosta, ative o protocolo de deslizamento: durma longe da parede de montanha.",
      "Prefira o 199 (Defesa Civil) e o 193 (Bombeiros) em emergência real.",
    ],
  },
  {
    id: "g-inundacao",
    title: "Enchente rápida no Vale / rios urbanos",
    description: "Chuva concentrada eleva rios do Itajaí-Açu e afluentes com poucas horas de aviso.",
    icon: "waves",
    steps: [
      "Suba com documentos e medicamentos; desligue disjuntores se a água invadir tomadas.",
      "Não salve carro atravessando via alagada — correnteza arrasta veículos leves.",
      "Sinalize posição em telhado seguro com pano claro; use toque de recado em rede social só se seguro.",
      "Siga rotas municipais de evacuação; evite atalhos desconhecidos.",
    ],
  },
  {
    id: "g-deslizamento",
    title: "Deslizamentos em encostas (Serra do Mar próxima)",
    description: "Após dias úmidos, solos saturados rompem mesmo longe do epicentro da chuva.",
    icon: "mountain",
    steps: [
      "Ouça estalidos na encosta ou surgimento de trincas novas na casa — sinal de alerta.",
      "Saia pela rota transversal, nunca descendo o talvegue.",
      "Informe vizinhos idosos e crianças; caminhões de apoio costumam priorizar vias principais.",
    ],
  },
  {
    id: "g-raios",
    title: "Temporais com raios (comum em frentes de ciclone)",
    description: "Rajadas e descargas elétricas exigem abrigo fechado, não apenas guarda-chuva.",
    icon: "activity",
    steps: [
      "Fique em prédio com energia aterrada; evite campo aberto e isolamento em árvore única.",
      "Aguarde 30 min após o último trovão antes de retornar a atividades ao ar livre.",
    ],
  },
];

export const rescueStats: RescueStat[] = [
  { label: "Trechos com inundação lenta", value: "6", hint: "Vale / baixadas", trend: "up" },
  { label: "Pedidos SOS abertos", value: "41", hint: "triagem regional", trend: "stable" },
  { label: "Equipes estaduais + municipais", value: "22", hint: "em deslocamento", trend: "up" },
  { label: "Travessias interrompidas", value: "2", hint: "Litoral Norte", trend: "up" },
];
