import {
  AcademicReference,
  ComparisonAxisData,
  GlossaryItem,
  InquiryQuestion,
  ModuleMeta,
  PathwayStep,
  QuizQuestion,
  SequenceCard,
  SimulationConfig,
  SimulationOutcome,
} from '../types/biodegradation';

export const MODULES: ModuleMeta[] = [
  {
    id: 'adquisicion',
    order: 1,
    shortLabel: 'Adquisición',
    title: 'Conceptos y Fundamentos',
    laurillardPillar: 'Adquisición · Marco Conversacional',
  },
  {
    id: 'indagacion',
    order: 2,
    shortLabel: 'Indagación',
    title: 'Exploración y Comparación',
    laurillardPillar: 'Indagación · Marco Conversacional',
  },
  {
    id: 'practica',
    order: 3,
    shortLabel: 'Práctica',
    title: 'Laboratorio Virtual',
    laurillardPillar: 'Práctica · Marco Conversacional',
  },
  {
    id: 'produccion',
    order: 4,
    shortLabel: 'Producción',
    title: 'Caso en Industria Alimentaria',
    laurillardPillar: 'Producción · Marco Conversacional',
  },
  {
    id: 'evaluacion',
    order: 5,
    shortLabel: 'Evaluación',
    title: 'Quiz Diagnóstico',
    laurillardPillar: 'Evaluación Diagnóstica',
  },
];

export const PAH_FUNDAMENTALS = [
  {
    id: 'resonance',
    title: 'Estabilidad por resonancia y enlaces covalentes',
    metric: '150–255 kJ/mol',
    metricLabel: 'Energía de estabilización aromática',
    description:
      'Los hidrocarburos aromáticos policíclicos (HAP) poseen anillos bencénicos fusionados con electrones π deslocalizados y enlaces covalentes apolares C–C (≈ 347 kJ/mol) y C–H (≈ 414 kJ/mol). Esta simetría electrónica impide la hidrólisis espontánea y vuelve ineficaces a las enzimas hidrolíticas convencionales.',
  },
  {
    id: 'hydrophobicity',
    title: 'Alta hidrofobicidad y baja biodisponibilidad',
    metric: 'log Kow = 3.3 – 6.1',
    metricLabel: 'Coeficiente de reparto octanol-agua',
    description:
      'Al carecer de grupos funcionales polares (–OH, –COOH), el naftaleno (2 anillos) y el fenantreno (3 anillos) son escasamente solubles en agua. Se adsorben firmemente sobre materia orgánica del suelo, sedimentos y biopelículas, limitando la transferencia de masa hacia la membrana bacteriana.',
  },
  {
    id: 'food_safety',
    title: 'Riesgo de inocuidad en la cadena agroalimentaria',
    metric: 'UE 2023/915',
    metricLabel: 'Control regulatorio de HAP en alimentos',
    description:
      'Los HAP ingresan a materias primas vegetales y granos mediante aguas de lavado o riego contaminadas, lubricantes de grado no alimentario o secado por combustión directa. Por su carácter lipofílico, se bioacumulan en aceites vegetales, cereales y tejidos grasos, exhibiendo potencial mutagénico y carcinogénico.',
  },
];

export const NAPHTHALENE_PATHWAY: PathwayStep[] = [
  {
    id: 'step-1',
    order: 1,
    name: 'Naftaleno',
    formula: 'C₁₀H₈',
    moleculeKey: 'naphthalene',
    enzyme: 'Sustrato inicial (captación celular)',
    ecNumber: 'Transporte pasivo / biosurfactantes',
    reactionType: 'Partición hidrofóbica y biodisponibilización',
    bondModified: 'Sin ruptura covalente aún (sistema bicíclico intacto de 10 electrones π)',
    cofactors: ['Ramnolípidos extracelulares (Pseudomonas)', 'Membrana externa (porinas hidrofóbicas)'],
    summary:
      'Hidrocarburo aromático bicíclico planar, modelo de estudio de los HAP en bacterias del género Pseudomonas (operón nah del plásmido NAH7).',
    chemicalDetail:
      'La ausencia de heteroátomos polares genera una nube electrónica π altamente estable. Para iniciar el catabolismo aeróbico, la bacteria debe vencer la barrera termodinámica mediante un agente oxidante altamente reactivo: el oxígeno molecular (O₂) activado por un centro metálico.',
    foodSafetyContext:
      'Común en trazas de aceites minerales, combustibles y humos de secado industrial de granos. Su solubilidad acuosa a 25 °C es de apenas ~31 mg/L.',
  },
  {
    id: 'step-2',
    order: 2,
    name: 'cis-1,2-Dihidroxi-1,2-dihidronaftaleno',
    formula: 'C₁₀H₁₀O₂',
    moleculeKey: 'cis-dihydrodiol',
    enzyme: 'Naftaleno 1,2-dioxigenasa (NDO)',
    ecNumber: 'EC 1.14.12.12',
    reactionType: 'Dihidroxilación cis diastereo-específica',
    bondModified: 'Adición de dos átomos de O sobre el doble enlace aromático C1=C2 (pérdida de aromaticidad del primer anillo)',
    cofactors: ['O₂ (cosustrato)', 'NADH + H⁺', 'Centro [2Fe-2S] Rieske + Fe²⁺ no hémico'],
    summary:
      'Primer ataque oxidativo limitante de la ruta: la dioxigenasa incorpora simultáneamente ambos átomos de una molécula de O₂ en configuración cis.',
    chemicalDetail:
      'La naftaleno dioxigenasa transfiere electrones desde el NADH a través de una reductasa y una ferredoxina hasta el hierro mononuclear activo, generando una especie Fe-peroxo que ataca el anillo. A diferencia de los hongos (que usan citocromo P450 monooxigenasas formando un epóxido y luego un trans-dihidrodiol), Pseudomonas produce exclusivamente el isómero cis.',
    foodSafetyContext:
      'Si el efluente carece de aireación (O₂ disuelto < 2 mg/L), esta enzima queda completamente inactiva y el naftaleno persiste sin degradarse.',
  },
  {
    id: 'step-3',
    order: 3,
    name: '1,2-Dihidroxinaftaleno',
    formula: 'C₁₀H₈O₂',
    moleculeKey: 'dihydroxynaphthalene',
    enzyme: 'cis-Dihidrodiol deshidrogenasa',
    ecNumber: 'EC 1.3.1.29',
    reactionType: 'Deshidrogenación (oxidación con rearomatización)',
    bondModified: 'Oxidación de alcoholes secundarios C1–OH y C2–OH con pérdida de 2 H hacia NAD⁺',
    cofactors: ['NAD⁺ (aceptor de electrones, regenera NADH)'],
    summary:
      'El cis-dihidrodiol se oxida para restaurar el carácter aromático del anillo, ahora activado con dos grupos hidroxilo orto-posicionados.',
    chemicalDetail:
      'La incorporación previa de dos grupos –OH electrón-donadores vuelve al anillo susceptible a una segunda ruptura oxidativa. Además, esta etapa devuelve un equivalente de NADH al pool celular, compensando el poder reductor invertido en el paso de la dioxigenasa.',
    foodSafetyContext:
      'Los dihidroxiderivados son más polares y solubles que el HAP original, lo que reduce su tendencia a particionarse en grasas vegetales, aunque pueden autooxidarse a o-naftoquinonas si no avanzan en la ruta.',
  },
  {
    id: 'step-4',
    order: 4,
    name: 'Salicilato (2-Hidroxibenzoato)',
    formula: 'C₇H₅O₃⁻',
    moleculeKey: 'salicylate',
    enzyme: '1,2-Dihidroxinaftaleno dioxigenasa + isomerasa/aldolasa + deshidrogenasa',
    ecNumber: 'EC 1.13.11.56 / EC 4.1.2.45',
    reactionType: 'Escisión extradiol del primer anillo y acortamiento de cadena (libera piruvato)',
    bondModified: 'Ruptura del enlace C–C aromático entre C1 y C8a del primer anillo, seguida de escisión C–C de cadena lateral',
    cofactors: ['O₂', 'Fe²⁺', 'NAD⁺ (para oxidación de salicilaldehído)'],
    summary:
      'El primer anillo aromático se abre por vía extradiol y se escinde liberando piruvato (C₃) directamente al metabolismo central, quedando un monoaromático: el salicilato.',
    chemicalDetail:
      'El sistema enzimático superior (codificado en el operón nahA–F) convierte un compuesto de 10 carbonos en salicilato (7 carbonos) más una molécula de piruvato (3 carbonos). El salicilato actúa además como inductor transcripcional del operón nahR en Pseudomonas.',
    foodSafetyContext:
      'A partir de este punto el esqueleto bicíclico ha sido destruido; el salicilato tiene baja toxicidad relativa y marca la transición hacia la vía inferior (lower pathway).',
  },
  {
    id: 'step-5',
    order: 5,
    name: 'Catecol (1,2-Dihidroxibenceno)',
    formula: 'C₆H₆O₂',
    moleculeKey: 'catechol',
    enzyme: 'Salicilato 1-monooxigenasa (hidroxilasa)',
    ecNumber: 'EC 1.14.13.1',
    reactionType: 'Descarboxilación oxidativa (hidroxilación + pérdida de CO₂)',
    bondModified: 'Sustitución del grupo carboxilo (–COO⁻) en C1 por un grupo –OH; liberación del primer CO₂',
    cofactors: ['O₂ (1 átomo al catecol, 1 a H₂O)', 'NADH + H⁺', 'FAD'],
    summary:
      'Intermediario central convergente de casi todas las rutas aeróbicas de aromáticos. Desde aquí ocurren las vías de apertura del anillo: escisión orto o escisión meta.',
    chemicalDetail:
      'La salicilato hidroxilasa es una flavoproteína monooxigenasa: solo uno de los átomos de O₂ se incorpora al anillo para formar catecol, mientras el otro se reduce a H₂O consumiendo NADH. El catecol presenta dos –OH adyacentes que debilitan la densidad electrónica de enlaces C–C específicos para su escisión por dioxigenasas de ruptura de anillo.',
    foodSafetyContext:
      'La acumulación de catecol en un biorreactor mal aireado es crítica: se oxida abióticamente a semiquinonas y polímeros oscuros tóxicos para la microbiota depuradora.',
    branches: {
      ortho: {
        name: 'Vía orto-escisión (Intradiol)',
        enzyme: 'Catecol 1,2-dioxigenasa',
        ecNumber: 'EC 1.13.11.1',
        cleavageType: 'Ruptura del enlace C1–C2 (entre los dos grupos –OH)',
        product: 'Ácido cis,cis-mucónico',
        productFormula: 'C₆H₆O₄',
        cofactors: ['O₂', 'Fe³⁺ no hémico'],
        centralMetabolismEntry: 'Vía del β-cetoadipato → Succinil-CoA + Acetil-CoA',
        diagnosticNote: 'Producto incoloro; vía típica en cepas ambientales de Pseudomonas putida para benzoato y catecol no sustituido.',
        moleculeKey: 'muconate',
      },
      meta: {
        name: 'Vía meta-escisión (Extradiol)',
        enzyme: 'Catecol 2,3-dioxigenasa',
        ecNumber: 'EC 1.13.11.2',
        cleavageType: 'Ruptura del enlace C2–C3 (adyacente a un grupo –OH)',
        product: 'Semialdehído 2-hidroximucónico',
        productFormula: 'C₆H₆O₄',
        cofactors: ['O₂', 'Fe²⁺ no hémico'],
        centralMetabolismEntry: 'Vía del 2-oxopent-4-enoato → Piruvato + Acetaldehído (Acetil-CoA)',
        diagnosticNote: 'Producto amarillo intenso (absorbe a λ = 375 nm), útil como indicador espectrofotométrico rápido en laboratorio; frecuente en plásmidos catabólicos como NAH7 y TOL.',
        moleculeKey: 'hmsa',
      },
    },
  },
  {
    id: 'step-6',
    order: 6,
    name: 'Ciclo de Krebs → Mineralización completa',
    formula: '6 CO₂ + 4 H₂O + ATP',
    moleculeKey: 'krebs',
    enzyme: 'Complejo piruvato deshidrogenasa y enzimas del ciclo TCA',
    ecNumber: 'Metabolismo central anfibólico',
    reactionType: 'Oxidación completa de ácidos dicarboxílicos y cetoácidos alifáticos',
    bondModified: 'Conversión total de esqueletos C₂–C₄ en enlaces C=O inorgánicos (CO₂)',
    cofactors: ['NAD⁺', 'FAD', 'Coenzima A', 'O₂ (aceptor final en cadena respiratoria)'],
    summary:
      'Los intermediarios alifáticos (acetil-CoA, succinil-CoA y piruvato) alimentan el ciclo de los ácidos tricarboxílicos generando energía celular (ATP) y biomasa inocua.',
    chemicalDetail:
      'Balance global aeróbico para el naftaleno: C₁₀H₈ + 12 O₂ → 10 CO₂ + 4 H₂O (parte del carbono se asimila en biomasa celular bacteriana). Solo cuando el xenobiótico alcanza el ciclo de Krebs se habla de mineralización verdadera.',
    foodSafetyContext:
      'Garantiza la eliminación definitiva del riesgo toxicológico en el agua de lavado de la planta alimentaria, evitando la descarga de metabolitos parcialmente oxidados.',
  },
];

export const INQUIRY_QUESTIONS: InquiryQuestion[] = [
  {
    id: 'inq-1',
    question:
      '¿Por qué las enzimas hidrolíticas comunes (como lipasas o proteasas) no pueden romper un anillo de naftaleno o fenantreno?',
    chemicalFocus: 'Termodinámica de enlaces C–C / C–H y polaridad',
    guidedHint:
      'Observa la distribución de cargas parciales en un enlace éster o peptídico frente a un anillo bencénico conjugado.',
    evidenceAnswer:
      'Las hidrolasas requieren enlaces polarizados (como C–O o C–N en ésteres y amidas) susceptibles a ataque nucleofílico por el agua. En los HAP, los carbonos sp² tienen electronegatividad idéntica y forman enlaces C–C y C–H apolares estabilizados por resonancia π; se necesita activar el anillo mediante oxidación radicalaria o coordinación metálica con O₂ (oxigenasas) antes de romper cualquier esqueleto carbonado.',
  },
  {
    id: 'inq-2',
    question:
      '¿Qué diferencia mecanística explica que Pseudomonas forme un cis-dihidrodiol mientras que los hongos o mamíferos forman un trans-dihidrodiol?',
    chemicalFocus: 'Estereoquímica de dioxigenasas vs. citocromo P450',
    guidedHint:
      'Compara la transferencia concertada de ambos átomos de O₂ frente a la formación de un intermediario epóxido.',
    evidenceAnswer:
      'Las dioxigenasas bacterianas (como la naftaleno 1,2-dioxigenasa) insertan ambos átomos de O₂ en la misma cara del anillo en una sola etapa coordinada por hierro, produciendo un cis-dihidrodiol. En cambio, las monooxigenasas tipo citocromo P450 de hongos (p. ej. Phanerochaete o Aspergillus) insertan solo un oxígeno formando un óxido de areno (epóxido); luego una epóxido hidrolasa ataca desde el lado opuesto (ataque anti), generando el trans-dihidrodiol.',
  },
  {
    id: 'inq-3',
    question:
      'Según Fuchs et al. (2011), ¿cómo logra una bacteria degradar compuestos aromáticos cuando el oxígeno molecular está completamente ausente?',
    chemicalFocus: 'Estrategia anaeróbica reductiva (vía benzoil-CoA)',
    guidedHint:
      'Si no es posible oxidar y abrir el anillo aromático con oxigenasas, ¿qué modificación química debe sufrir primero el anillo?',
    evidenceAnswer:
      'En ausencia de O₂, las bacterias anaerobias no emplean oxigenasas sino una estrategia inversa: primero activan el sustrato como tioéster de CoA (formando benzoil-CoA) y luego reducen el anillo aromático mediante la benzoil-CoA reductasa (con consumo de ATP o mediante complejos W/Mo acoplados a ferredoxina), rompiendo la aromaticidad hasta formar un ciclohexadieno-carbonil-CoA que finalmente se abre por adición hidrolítica de agua.',
  },
];

export const COMPARISON_AXES: ComparisonAxisData[] = [
  {
    id: 'oxygenases',
    tabLabel: 'Monooxigenasas vs. Dioxigenasas',
    title: 'Activación inicial del anillo: Monooxigenasas frente a Dioxigenasas',
    subtitle: 'Diferencias estequiométricas, mecanísticas y taxonómicas en la incorporación de oxígeno molecular.',
    leftHeader: 'Monooxigenasas (p. ej. CYP450, Salicilato hidroxilasa)',
    rightHeader: 'Dioxigenasas (p. ej. Naftaleno 1,2-dioxigenasa, Catecol dioxigenasas)',
    rows: [
      {
        criterion: 'Destino de los átomos de O₂',
        leftTitle: '1 átomo al sustrato / 1 átomo a H₂O',
        leftDetail: 'R–H + O₂ + NAD(P)H + H⁺ → R–OH + H₂O + NAD(P)⁺. Siempre requiere un donador externo de electrones.',
        rightTitle: 'Ambos átomos de O₂ incorporados al sustrato',
        rightDetail: 'Las de hidroxilación (NDO) requieren NADH; las de escisión de anillo (catecol dioxigenasa) operan sin consumo de NADH.',
      },
      {
        criterion: 'Estereoquímica en HAP',
        leftTitle: 'Epóxido → trans-dihidrodiol',
        leftDetail: 'Frecuente en hongos (Aspergillus, Phanerochaete) y detoxificación hepática; el epóxido puede resultar mutagénico.',
        rightTitle: 'cis-dihidrodiol directo',
        rightDetail: 'Característico de bacterias aeróbicas como Pseudomonas putida; evita intermediarios epóxido libres altamente reactivos.',
      },
      {
        criterion: 'Rol en la ruta del naftaleno',
        leftTitle: 'Conversión de salicilato a catecol',
        leftDetail: 'La salicilato 1-monooxigenasa realiza la descarboxilación oxidativa para generar el sustrato dihidroxilado central.',
        rightTitle: 'Ataque inicial y apertura del anillo',
        rightDetail: 'Naftaleno dioxigenasa inicia la ruta y las catecol dioxigenasas ejecutan la ruptura definitiva del anillo aromático.',
      },
    ],
    takeaway:
      'En el catabolismo completo de HAP por Pseudomonas trabajan ambos tipos de enzimas de forma secuencial: dioxigenasas para activar y romper anillos, y monooxigenasa para convertir salicilato en catecol.',
  },
  {
    id: 'cleavage',
    tabLabel: 'Escisión Orto vs. Meta',
    title: 'Apertura del anillo de catecol: Vía Orto (intradiol) vs. Vía Meta (extradiol)',
    subtitle: 'Dos estrategias catalíticas con distinto centro metálico de hierro, producto intermedio e ingreso al metabolismo central.',
    leftHeader: 'Escisión Orto (Intradiol)',
    rightHeader: 'Escisión Meta (Extradiol)',
    rows: [
      {
        criterion: 'Enzima y cofactor metálico',
        leftTitle: 'Catecol 1,2-dioxigenasa (Fe³⁺)',
        leftDetail: 'Emplea hierro férrico (Fe³⁺) no hémico que activa el sustrato catecolato para ataque electrofílico del O₂.',
        rightTitle: 'Catecol 2,3-dioxigenasa (Fe²⁺)',
        rightDetail: 'Emplea hierro ferroso (Fe²⁺) no hémico; es más sensible a la oxidación irreversible por exceso de H₂O₂ o agentes oxidantes.',
      },
      {
        criterion: 'Enlace C–C escindido',
        leftTitle: 'Entre C1 y C2 (intradiol)',
        leftDetail: 'Rompe el enlace covalente directamente entre los dos carbonos portadores de los grupos hidroxilo.',
        rightTitle: 'Entre C2 y C3 (extradiol)',
        rightDetail: 'Rompe el enlace adyacente a uno de los grupos –OH, manteniendo un grupo carbonilo y un enol conjugado.',
      },
      {
        criterion: 'Producto inmediato y señal óptica',
        leftTitle: 'Ácido cis,cis-mucónico (incoloro)',
        leftDetail: 'Absorbe en el UV cercano (≈ 260 nm); sigue la clásica vía del β-cetoadipato.',
        rightTitle: 'Semialdehído 2-hidroximucónico (amarillo)',
        rightDetail: 'Coloración amarilla intensa con pico a 375 nm; permite monitorear actividad enzimática en tiempo real.',
      },
      {
        criterion: 'Entrada al Ciclo de Krebs',
        leftTitle: 'Succinil-CoA + Acetil-CoA',
        leftDetail: 'Vía cromosómica conservada, muy eficiente para benzoato y fenol no sustituido.',
        rightTitle: 'Piruvato + Acetaldehído (→ Acetil-CoA)',
        rightDetail: 'Codificada frecuentemente en plásmidos (NAH7, TOL); más versátil frente a catecoles sustituidos con grupos metilo o cloro.',
      },
    ],
    takeaway:
      'Cuando un efluente agroindustrial contiene mezcla de HAP y pesticidas aromáticos metilados, la vía meta suele evitar bloqueos metabólicos que sí ocurren en la vía orto.',
  },
  {
    id: 'oxygen_regime',
    tabLabel: 'Aeróbica vs. Anaeróbica (Fuchs et al., 2011)',
    title: 'Degradación aeróbica frente a degradación anaeróbica de aromáticos',
    subtitle: 'Síntesis del marco unificado propuesto por Fuchs, Boll y Heider (2011) en Nature Reviews Microbiology.',
    leftHeader: 'Estrategia Aeróbica (Oxigenasas)',
    rightHeader: 'Estrategia Anaeróbica (Reducción vía Benzoil-CoA)',
    rows: [
      {
        criterion: 'Mecanismo de desestabilización',
        leftTitle: 'Oxidación electrofílica con O₂',
        leftDetail: 'Las oxigenasas insertan átomos de oxígeno para romper la resonancia y abrir el anillo por vía orto o meta.',
        rightTitle: 'Reducción del anillo tras activación con CoA',
        rightDetail: 'Los intermediarios convergen en benzoil-CoA; la benzoil-CoA reductasa transfiere electrones para reducir el anillo a un dieno.',
      },
      {
        criterion: 'Aceptor final y cinética',
        leftTitle: 'O₂ (ΔG°′ muy favorable, cinética rápida)',
        leftDetail: 'Alta tasa de crecimiento microbiano y tiempos de retención hidráulica reducidos en plantas de tratamiento (horas–días).',
        rightTitle: 'NO₃⁻, Fe³⁺, SO₄²⁻ o metanogénesis',
        rightDetail: 'Menor rendimiento energético (ATP); velocidades de remoción considerablemente más lentas (semanas–meses para HAP).',
      },
      {
        criterion: 'Aplicabilidad a HAP en efluentes alimentarios',
        leftTitle: 'Estándar industrial en balsas aireadas',
        leftDetail: 'Pseudomonas spp. degradan eficazmente naftaleno y fenantreno con aireación controlada (> 2–4 mg O₂/L).',
        rightTitle: 'Limitada en procesos rápidos',
        rightDetail: 'La enzima anaeróbica benzoil-CoA reductasa se inactiva irreversiblemente ante trazas de O₂.',
      },
    ],
    takeaway:
      'Fuchs et al. (2011) demostraron que, aunque la naturaleza evolucionó estrategias distintas según la disponibilidad de O₂, todas convergen en unos pocos intermediarios centrales (catecol en aerobiosis; benzoil-CoA en anaerobiosis).',
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Mineralización vs. Biotransformación',
    category: 'Enzimología',
    definition:
      'La mineralización es la conversión completa de un compuesto orgánico en especies inorgánicas estables (CO₂, H₂O, NH₄⁺, Cl⁻) y biomasa. La biotransformación implica solo una modificación química parcial.',
    agroFoodRelevance:
      'En tratamiento de aguas de lavado de hortalizas, una biotransformación incompleta puede generar metabolitos más solubles o tóxicos (como quinonas o clorocatecoles) que siguen afectando la inocuidad.',
  },
  {
    term: 'Cometabolismo',
    category: 'Enzimología',
    definition:
      'Degradación de un xenobiótico recalcitrante que no aporta carbono ni energía útil para el crecimiento celular, ocurriendo solo en presencia de un cosustrato primario (p. ej., glucosa, acetato o naftaleno).',
    agroFoodRelevance:
      'Permite degradar trazas de HAP de 4–5 anillos (como pireno o benzo[a]pireno) añadiendo naftaleno o extractos orgánicos benignos que inducen la expresión de dioxigenasas de amplio espectro.',
  },
  {
    term: 'Benzo[a]pireno (BaP) y HAP4',
    category: 'HAP',
    definition:
      'HAP de 5 anillos fusionados considerado marcador toxicológico de referencia por su extrema recalcitrancia y potencial genotóxico tras activación metabólica a diol-epóxido.',
    agroFoodRelevance:
      'Regulado en aceites vegetales, cereales tostados y hortalizas deshidratadas; su remoción en suelos y aguas agrícolas depende de consorcios bacteriano-fúngicos.',
  },
  {
    term: 'Biosurfactantes (Ramnolípidos)',
    category: 'HAP',
    definition:
      'Glicolípidos anfifílicos secretados por Pseudomonas aeruginosa y P. putida que reducen la tensión interfacial y forman micelas alrededor de gotas hidrofóbicas.',
    agroFoodRelevance:
      'Aumentan la biodisponibilidad de restos de aceites lubricantes industriales y HAP adheridos a tuberías o sedimentos de balsas de decantación.',
  },
  {
    term: 'Pesticidas fenoxiacéticos (2,4-D) y Triazinas',
    category: 'Pesticidas',
    definition:
      'Herbicidas aromáticos halogenados o heterocíclicos nitrogenados ampliamente usados en cultivos extensivos de granos y cereales.',
    agroFoodRelevance:
      'Sus residuos llegan al agua de lavado de granos y hortalizas; bacterias como Pseudomonas y Cupriavidus los mineralizan mediante deshalogenación previa y apertura orto del clorocatecol.',
  },
  {
    term: 'Ftalatos (DEHP) y Ácido Tereftálico',
    category: 'Plásticos',
    definition:
      'Ésteres aromáticos empleados como plastificantes en mangueras y envases flexibles (DEHP) o monómeros de poliéster PET.',
    agroFoodRelevance:
      'Pueden migrar a efluentes de lavado a alta temperatura; Pseudomonas hidroliza los ésteres a ftalato y luego oxida el anillo vía protocatecuato (análogo del catecol).',
  },
  {
    term: 'Vía del β-cetoadipato',
    category: 'Enzimología',
    definition:
      'Ruta convergente de escisión orto presente en bacterias del suelo y hongos que transforma catecol y protocatecuato en β-cetoadipato y finalmente en succinil-CoA y acetil-CoA.',
    agroFoodRelevance:
      'Constituye la autopista metabólica principal para cerrar el ciclo del carbono de contaminantes fenólicos y lignínicos en aguas residuales agroindustriales.',
  },
];

export const SEQUENCE_CHALLENGE_CARDS: SequenceCard[] = [
  {
    id: 'seq-1',
    correctOrder: 1,
    label: 'Naftaleno',
    formula: 'C₁₀H₈',
    enzymeHint: 'Sustrato bicíclico hidrofóbico inicial',
  },
  {
    id: 'seq-2',
    correctOrder: 2,
    label: 'cis-1,2-Dihidroxi-1,2-dihidronaftaleno',
    formula: 'C₁₀H₁₀O₂',
    enzymeHint: 'Producto de la naftaleno 1,2-dioxigenasa (+ O₂, NADH)',
  },
  {
    id: 'seq-3',
    correctOrder: 3,
    label: '1,2-Dihidroxinaftaleno',
    formula: 'C₁₀H₈O₂',
    enzymeHint: 'Rearomatización por cis-dihidrodiol deshidrogenasa (+ NAD⁺)',
  },
  {
    id: 'seq-4',
    correctOrder: 4,
    label: 'Salicilato',
    formula: 'C₇H₅O₃⁻',
    enzymeHint: 'Ruptura del 1.er anillo y liberación de piruvato',
  },
  {
    id: 'seq-5',
    correctOrder: 5,
    label: 'Catecol',
    formula: 'C₆H₆O₂',
    enzymeHint: 'Descarboxilación oxidativa por salicilato 1-monooxigenasa',
  },
  {
    id: 'seq-6',
    correctOrder: 6,
    label: 'Ác. cis,cis-mucónico / Semialdehído → Krebs',
    formula: 'CO₂ + H₂O',
    enzymeHint: 'Escisión orto/meta del anillo y mineralización total',
  },
];

export function evaluateSimulation(config: SimulationConfig): SimulationOutcome {
  const { substrate, enzyme, oxygenPresent, cofactorsPresent, ph, temperature } = config;

  // 1. Check strict enzyme-substrate compatibility
  if (substrate === 'naphthalene' && enzyme !== 'naphthalene_dioxygenase') {
    if (enzyme === 'catechol_1_2_dioxygenase' || enzyme === 'catechol_2_3_dioxygenase') {
      return {
        status: 'error',
        statusLabel: '✖ Incompatibilidad de sustrato',
        efficiencyPct: 0,
        oxygenUptakeRate: 0,
        productName: 'Sin reacción (Naftaleno intacto)',
        productFormula: 'C₁₀H₈',
        pathwayLabel: 'Bloqueo por especificidad de sitio activo',
        chemicalExplanation:
          'Las catecol dioxigenasas requieren obligatoriamente dos grupos hidroxilo vecinos (ortodifenol) para coordinar el átomo de hierro catalítico. El naftaleno carece de grupos –OH y su nube π intacta no puede ser escindida directamente.',
        toxicIntermediate: 'Acumulación de naftaleno hidrofóbico adsorbido en lípidos y biopelículas.',
      };
    }
    if (enzyme === 'salicylate_hydroxylase') {
      return {
        status: 'error',
        statusLabel: '✖ Sustrato incorrecto',
        efficiencyPct: 0,
        oxygenUptakeRate: 0,
        productName: 'Sin reacción (Naftaleno intacto)',
        productFormula: 'C₁₀H₈',
        pathwayLabel: 'Falta activación previa de anillo',
        chemicalExplanation:
          'La salicilato 1-monooxigenasa reconoce el grupo carboxilato e hidroxilo orto del salicilato para realizar la descarboxilación oxidativa; no puede atacar hidrocarburos bicíclicos sin grupos funcionales polares.',
        toxicIntermediate: 'Persistencia de HAP bicíclico en fase acuosa/orgánica.',
      };
    }
    if (enzyme === 'benzoyl_coa_reductase') {
      return {
        status: 'error',
        statusLabel: '✖ Requiere activación a tioéster CoA',
        efficiencyPct: 0,
        oxygenUptakeRate: 0,
        productName: 'Sin reacción',
        productFormula: 'C₁₀H₈',
        pathwayLabel: 'Estrategia anaeróbica incompatible',
        chemicalExplanation:
          'La benzoil-CoA reductasa actúa exclusivamente sobre derivados activados con coenzima A (benzoil-CoA o naftoil-CoA tras carboxilación anaeróbica previa) y requiere anoxia estricta.',
        toxicIntermediate: oxygenPresent
          ? 'Además, el O₂ presente oxida e inactiva irreversiblemente los centros [4Fe-4S] de la enzima.'
          : 'El naftaleno libre no puede ingresar al sitio activo sin carboxilación y ligación previa a CoA.',
      };
    }
  }

  if (substrate === 'catechol' && enzyme === 'naphthalene_dioxygenase') {
    return {
      status: 'error',
      statusLabel: '✖ Enzima de etapa superior',
      efficiencyPct: 0,
      oxygenUptakeRate: 0,
      productName: 'Sin apertura de anillo',
      productFormula: 'C₆H₆O₂',
      pathwayLabel: 'Catecol sin escindir',
      chemicalExplanation:
        'La naftaleno 1,2-dioxigenasa cataliza la cis-dihidroxilación de anillos aromáticos no sustituidos, no la escisión del anillo de catecol. Para abrir el catecol debes emplear una catecol 1,2-dioxigenasa (orto) o 2,3-dioxigenasa (meta).',
      toxicIntermediate: 'Acumulación de catecol; riesgo de autooxidación química a o-benzoquinona citotóxica.',
    };
  }

  if (substrate === 'catechol' && enzyme === 'salicylate_hydroxylase') {
    return {
      status: 'error',
      statusLabel: '✖ Paso metabólico ya superado',
      efficiencyPct: 0,
      oxygenUptakeRate: 0,
      productName: 'Sin conversión neta',
      productFormula: 'C₆H₆O₂',
      pathwayLabel: 'El catecol es el producto de esta enzima',
      chemicalExplanation:
        'El catecol ya perdió el grupo carboxilo mediante la acción previa de la salicilato hidroxilasa. Ahora requiere una dioxigenasa de ruptura de anillo (orto o meta).',
      toxicIntermediate: 'Catecol acumulado sin mineralización hacia el ciclo de Krebs.',
    };
  }

  if (substrate === 'catechol' && enzyme === 'benzoyl_coa_reductase') {
    return {
      status: 'error',
      statusLabel: '✖ Incompatibilidad metabólica (Fuchs et al., 2011)',
      efficiencyPct: 0,
      oxygenUptakeRate: 0,
      productName: 'Bloqueo enzimático',
      productFormula: 'C₆H₆O₂',
      pathwayLabel: 'Ruta anaeróbica no usa catecol como punto central',
      chemicalExplanation:
        oxygenPresent
          ? 'En presencia de O₂ los centros [4Fe-4S] de la benzoil-CoA reductasa se destruyen de inmediato. Además, el catecol es el intermediario central aeróbico, mientras que la ruta anaeróbica converge en benzoil-CoA.'
          : 'Según Fuchs et al. (2011), el metabolismo anaeróbico de aromáticos evita el catecol (que requiere O₂ para abrirse) y canaliza los sustratos hacia benzoil-CoA.',
      toxicIntermediate: 'Catecol sin degradar en el medio.',
    };
  }

  // 2. Check oxygen requirement for oxygenases
  if (!oxygenPresent) {
    return {
      status: 'error',
      statusLabel: '✖ Fallo crítico: Ausencia de O₂',
      efficiencyPct: 0,
      oxygenUptakeRate: 0,
      productName: substrate === 'naphthalene' ? 'Naftaleno sin oxidar' : 'Catecol acumulado',
      productFormula: substrate === 'naphthalene' ? 'C₁₀H₈' : 'C₆H₆O₂',
      pathwayLabel: 'Inhibición anóxica de oxigenasas',
      chemicalExplanation:
        'Todas las dioxigenasas aeróbicas emplean oxígeno molecular (O₂) como cosustrato directo (reactivo electrofílico) para romper la aromaticidad o abrir el anillo. Sin O₂ disuelto, la reacción catabólica se detiene por completo.',
      toxicIntermediate:
        substrate === 'naphthalene'
          ? 'Persistencia de HAP en la balsa de lavado y riesgo de bioacumulación.'
          : 'Acumulación de catecol que inhibe el crecimiento bacteriano.',
    };
  }

  // 3. Check cofactor requirement
  if (!cofactorsPresent) {
    if (enzyme === 'naphthalene_dioxygenase') {
      return {
        status: 'error',
        statusLabel: '✖ Faltan cofactores (NADH + Fe²⁺)',
        efficiencyPct: 0,
        oxygenUptakeRate: 0,
        productName: 'Complejo enzimático bloqueado',
        productFormula: 'C₁₀H₈',
        pathwayLabel: 'Ciclo catalítico detenido por falta de poder reductor',
        chemicalExplanation:
          'La naftaleno 1,2-dioxigenasa necesita electrones procedentes del NADH (via reductasa/ferredoxina Rieske) para reducir el hierro catalítico (Fe²⁺) y activar el O₂. Sin NADH y Fe²⁺ no ocurre la cis-dihidroxilación.',
        toxicIntermediate: 'Naftaleno residual sin transformar.',
      };
    }
    // Catechol dioxygenases do not consume NADH, but still strictly need catalytic Fe3+ or Fe2+
    return {
      status: 'error',
      statusLabel: '✖ Falta cofactor metálico (Fe)',
      efficiencyPct: 0,
      oxygenUptakeRate: 0,
      productName: 'Apoenzima inactiva',
      productFormula: 'C₆H₆O₂',
      pathwayLabel: 'Sitio activo sin ion hierro catalítico',
      chemicalExplanation:
        'Aunque la catecol 1,2-dioxigenasa y la 2,3-dioxigenasa no consumen NADH, dependen estrictamente de un átomo de hierro no hémico (Fe³⁺ en orto; Fe²⁺ en meta) para coordinar al catecol y activar el O₂.',
      toxicIntermediate: 'Acumulación de catecol oxidable a o-quinonas.',
    };
  }

  // 4. Evaluate physicochemical kinetics (pH and Temperature)
  const phDistance = Math.abs(ph - 7.0);
  const tempOptimum = 28;
  const tempDistance = Math.abs(temperature - tempOptimum);

  // Denaturation boundaries
  if (ph < 5.0 || ph > 8.8 || temperature > 45 || temperature < 12) {
    const isThermal = temperature > 45;
    const isCold = temperature < 12;
    return {
      status: 'warning',
      statusLabel: isThermal
        ? '▲ Desnaturalización térmica'
        : isCold
        ? '▲ Cinética inhibida por frío'
        : '▲ Estrés extremo de pH',
      efficiencyPct: isThermal ? 8 : 18,
      oxygenUptakeRate: isThermal ? 0.4 : 0.9,
      productName:
        enzyme === 'naphthalene_dioxygenase'
          ? 'Traza de cis-dihidrodiol'
          : enzyme === 'catechol_1_2_dioxygenase'
          ? 'Traza de cis,cis-muconato'
          : 'Traza de semialdehído 2-hidroximucónico',
      productFormula: enzyme === 'naphthalene_dioxygenase' ? 'C₁₀H₁₀O₂' : 'C₆H₆O₄',
      pathwayLabel: 'Actividad catalítica severamente comprometida',
      chemicalExplanation: isThermal
        ? `A ${temperature} °C la estructura terciaria de las oxigenasas de Pseudomonas mesófilas se despliega y pierde el centro metálico de hierro.`
        : isCold
        ? `A ${temperature} °C la fluidez de membrana disminuye y la velocidad de recambio enzimático cae drásticamente.`
        : `A pH ${ph.toFixed(1)} se altera la protonación de los residuos de histidina/tirosina que coordinan al Fe en el sitio activo (óptimo 6.5–7.5).`,
      toxicIntermediate:
        substrate === 'catechol'
          ? 'Riesgo alto de autooxidación química del catecol residual (especialmente a pH alcalino > 8.5) formando polímeros oscuros tóxicos.'
          : 'Baja conversión de naftaleno; concentración remanente supera límites de descarga segura.',
    };
  }

  // Nominal or near-optimal kinetics
  const phPenalty = phDistance > 0.6 ? (phDistance - 0.6) * 18 : 0;
  const tempPenalty = tempDistance > 5 ? (tempDistance - 5) * 2.4 : 0;
  const efficiency = Math.max(45, Math.min(98, Math.round(97 - phPenalty - tempPenalty)));
  const o2Rate = Number(((efficiency / 100) * 6.8).toFixed(1));
  const isSubOptimal = efficiency < 80;

  if (enzyme === 'naphthalene_dioxygenase') {
    return {
      status: isSubOptimal ? 'warning' : 'nominal',
      statusLabel: isSubOptimal ? '▲ Conversión subóptima' : '● Reacción nominal',
      efficiencyPct: efficiency,
      oxygenUptakeRate: o2Rate,
      productName: 'cis-1,2-Dihidroxi-1,2-dihidronaftaleno',
      productFormula: 'C₁₀H₁₀O₂',
      pathwayLabel: 'Vía superior del naftaleno (Dihidroxilación cis)',
      chemicalExplanation:
        'La naftaleno 1,2-dioxigenasa incorpora ambos átomos de O₂ sobre C1=C2 con electrones del NADH. Se rompe la aromaticidad del primer anillo, permitiendo el avance hacia salicilato y catecol.',
      toxicIntermediate: isSubOptimal
        ? 'Velocidad moderada: ajusta pH a 6.8–7.2 y temperatura a 26–30 °C para maximizar el flujo metabólico.'
        : null,
    };
  }

  if (enzyme === 'catechol_1_2_dioxygenase') {
    return {
      status: isSubOptimal ? 'warning' : 'nominal',
      statusLabel: isSubOptimal ? '▲ Escisión orto lenta' : '● Escisión orto nominal',
      efficiencyPct: efficiency,
      oxygenUptakeRate: o2Rate,
      productName: 'Ácido cis,cis-mucónico (incoloro)',
      productFormula: 'C₆H₆O₄',
      pathwayLabel: 'Vía orto-escisión (Intradiol · β-cetoadipato)',
      chemicalExplanation:
        'La catecol 1,2-dioxigenasa (Fe³⁺) rompe el enlace covalente C1–C2 entre ambos grupos hidroxilo. El cis,cis-muconato ingresa vía β-cetoadipato como Succinil-CoA + Acetil-CoA al ciclo de Krebs hasta CO₂ y H₂O.',
      toxicIntermediate: isSubOptimal
        ? 'Eficiencia parcial por desviación térmica o de pH; puede acumularse catecol transitorio.'
        : null,
    };
  }

  return {
    status: isSubOptimal ? 'warning' : 'nominal',
    statusLabel: isSubOptimal ? '▲ Escisión meta lenta' : '● Escisión meta nominal',
    efficiencyPct: efficiency,
    oxygenUptakeRate: o2Rate,
    productName: 'Semialdehído 2-hidroximucónico (amarillo, 375 nm)',
    productFormula: 'C₆H₆O₄',
    pathwayLabel: 'Vía meta-escisión (Extradiol · Plásmido NAH7)',
    chemicalExplanation:
      'La catecol 2,3-dioxigenasa (Fe²⁺) escinde el enlace C2–C3 adyacente a un hidroxilo, generando el característico cromóforo amarillo (λ = 375 nm). Luego se hidroliza/escinde en piruvato y acetaldehído (Acetil-CoA) rumbo a mineralización completa.',
    toxicIntermediate: isSubOptimal
      ? 'Vigilar estrés oxidativo: el centro Fe²⁺ de la vía meta es sensible a fluctuaciones bruscas de pH.'
      : null,
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Química de HAP e inocuidad alimentaria',
    relatedModule: 'adquisicion',
    question:
      '¿Cuál es la razón química principal por la que los HAP como el naftaleno y el fenantreno resisten la degradación hidrolítica espontánea en aguas de lavado agroindustriales?',
    options: [
      'Contienen enlaces éster altamente polares que repelen el agua.',
      'Sus anillos aromáticos poseen electrones π deslocalizados por resonancia y enlaces covalentes apolares C–C y C–H de alta energía.',
      'Presentan carga eléctrica neta negativa que repele las enzimas extracelulares.',
      'Se hidrolizan instantáneamente en ácido salicílico al contacto con el agua a 25 °C.',
    ],
    correctIndex: 1,
    explanation:
      'La estabilidad por resonancia de los anillos bencénicos fusionados y la apolaridad de los enlaces C–C y C–H impiden el ataque nucleofílico hidrolítico. Se requieren oxigenasas que activen el O₂ molecular.',
  },
  {
    id: 'q2',
    topic: 'Monooxigenasas vs. Dioxigenasas',
    relatedModule: 'indagacion',
    question:
      'Al comparar la activación inicial del naftaleno en bacterias Pseudomonas frente a hongos filamentosos, ¿qué afirmación es correcta?',
    options: [
      'Pseudomonas usa naftaleno 1,2-dioxigenasa incorporando dos átomos de O₂ para formar un cis-dihidrodiol; los hongos usan monooxigenasas P450 formando un epóxido y luego trans-dihidrodiol.',
      'Las monooxigenasas incorporan ambos átomos de O₂ al anillo aromático sin consumir NADH.',
      'Tanto bacterias como hongos forman exclusivamente trans-dihidrodiol mediante hidrolasas.',
      'Las dioxigenasas bacterianas requieren anoxia estricta para operar en el citoplasma.',
    ],
    correctIndex: 0,
    explanation:
      'Las dioxigenasas bacterianas transfieren ambos átomos de O₂ en configuración cis en un solo paso concertado, evitando la liberación de epóxidos altamente reactivos característicos de las monooxigenasas P450 fúngicas.',
  },
  {
    id: 'q3',
    topic: 'Ruta metabólica del naftaleno',
    relatedModule: 'adquisicion',
    question:
      'En la vía clásica del plásmido NAH7 en Pseudomonas, ¿qué enzima convierte el salicilato en catecol y qué subproducto inorgánico se libera en ese paso?',
    options: [
      'Catecol 1,2-dioxigenasa; libera H₂S.',
      'Naftaleno 1,2-dioxigenasa; libera piruvato.',
      'Salicilato 1-monooxigenasa (hidroxilasa); libera CO₂ y H₂O mediante descarboxilación oxidativa.',
      'Benzoil-CoA reductasa; libera CH₄.',
    ],
    correctIndex: 2,
    explanation:
      'La salicilato 1-monooxigenasa (EC 1.14.13.1, dependiente de FAD, NADH y O₂) reemplaza el grupo carboxilo por un –OH, generando catecol (C₆H₆O₂), CO₂ y una molécula de H₂O.',
  },
  {
    id: 'q4',
    topic: 'Escisión orto vs. meta del catecol',
    relatedModule: 'practica',
    question:
      'Durante un ensayo de laboratorio con Pseudomonas cultivadas con naftaleno, el medio adquiere un color amarillo intenso (λ = 375 nm). ¿Qué enzima y producto explican este fenómeno?',
    options: [
      'Catecol 1,2-dioxigenasa (vía orto), formando ácido cis,cis-mucónico.',
      'Catecol 2,3-dioxigenasa (vía meta/extradiol), formando semialdehído 2-hidroximucónico.',
      'cis-Dihidrodiol deshidrogenasa, formando salicilaldehído.',
      'Benzoil-CoA reductasa, formando succinil-CoA.',
    ],
    correctIndex: 1,
    explanation:
      'La escisión meta (catecol 2,3-dioxigenasa, con Fe²⁺) rompe el enlace C2–C3 generando semialdehído 2-hidroximucónico, un cromóforo amarillo característico que absorbe a 375 nm antes de transformarse en piruvato y acetaldehído.',
  },
  {
    id: 'q5',
    topic: 'Degradación anaeróbica (Fuchs et al., 2011)',
    relatedModule: 'indagacion',
    question:
      'Según Fuchs, Boll y Heider (2011), ¿cuál es la estrategia bioquímica central que utilizan las bacterias anaerobias para degradar compuestos aromáticos en ausencia de O₂?',
    options: [
      'Activar el anillo con CoA (formando benzoil-CoA) y desestabilizarlo por reducción enzimática antes de la apertura hidrolítica.',
      'Utilizar catecol 1,2-dioxigenasa sustituyendo el O₂ por nitrógeno molecular (N₂).',
      'Secretar lipasas extracelulares para hidrolizar directamente los enlaces C–C del benceno.',
      'Oxidar el anillo mediante clorofila en presencia de sulfato sin intermediarios tioéster.',
    ],
    correctIndex: 0,
    explanation:
      'Fuchs et al. (2011) describen que sin O₂ resulta termodinámicamente inviable abrir el anillo por oxidación directa; por ello los anaerobios canalizan los aromáticos hacia benzoil-CoA y reducen el anillo (benzoil-CoA reductasa) para romper su aromaticidad.',
  },
  {
    id: 'q6',
    topic: 'Aplicación en planta de alimentos',
    relatedModule: 'produccion',
    question:
      'En la balsa de recirculación de agua de lavado de hortalizas contaminada con HAP y pesticidas aromáticos, la concentración de O₂ disuelto cae a 0.2 mg/L y el pH baja a 4.5. ¿Qué ocurrirá con el tratamiento con Pseudomonas?',
    options: [
      'Se acelerará la mineralización gracias a la activación de la catecol 2,3-dioxigenasa.',
      'Las dioxigenasas quedarán inactivas por falta de O₂ y acidez extrema, acumulándose HAP y riesgo de contaminación cruzada.',
      'El naftaleno se mineralizará espontáneamente en CO₂ y H₂O por hidrólisis ácida.',
      'Las bacterias cambiarán instantáneamente a la vía orto usando NO₃⁻ en lugar de O₂.',
    ],
    correctIndex: 1,
    explanation:
      'Las rutas oxidativas de Pseudomonas requieren aireación continua (O₂ disuelto > 2–4 mg/L) y pH cercano a la neutralidad (6.5–7.5). Bajo anoxia y pH 4.5, el catabolismo aeróbico colapsa y el agua tratada no es segura para riego ni vertido.',
  },
];

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'ref-madigan',
    citation:
      'Madigan, M. T., Bender, K. S., Buckley, D. H., Sattley, W. M., & Stahl, D. A. (2021). Brock Biology of Microorganisms (16.ª ed.). Pearson.',
    contribution:
      'Fundamentos de diversidad metabólica, catabolismo aeróbico de hidrocarburos aromáticos en Pseudomonas, acción de monooxigenasas/dioxigenasas y ciclo de los ácidos tricarboxílicos (Módulos 1, 2, 3 y 5).',
  },
  {
    id: 'ref-fuchs',
    citation:
      'Fuchs, G., Boll, M., & Heider, J. (2011). Microbial degradation of aromatic compounds — from one strategy to four. Nature Reviews Microbiology, 9(11), 803–816.',
    doiOrUrl: 'https://doi.org/10.1038/nrmicro2652',
    contribution:
      'Marco unificado de las estrategias microbianas de degradación de compuestos aromáticos: activación por oxigenasas (escisión orto y meta vía catecol) frente a la estrategia anaeróbica reductiva vía benzoil-CoA (Módulos 2, 3, 4 y 5).',
  },
];
