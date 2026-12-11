import {
    FOLDER_IDS,
    MODULE_ID,
    PACK_COLLECTION,
    applyPresentation,
    featureBase,
    itemGrant,
    saveActivity,
    subclassBase,
    utilityActivity,
} from "./common.mjs";

const IDS = Object.freeze({
    subclass: "cl24KnowDomain01",
    blessings: "cl24BlessKnow001",
    ages: "cl24KnowAges0001",
    thoughts: "cl24ReadThougt01",
    potent: "cl24PotentCast01",
    visions: "cl24VisionPast01",
    adv3: "cl24KnowAdv00301",
    adv6: "cl24KnowAdv00601",
    adv10: "cl24KnowAdv0101",
    adv14: "cl24KnowAdv0141",
    actAges: "cl24AgeAct000001",
    actThoughts: "cl24ThoughtAct01",
    actVisions: "cl24VisionAct001",
});
const uuid = (id) => `Compendium.${PACK_COLLECTION}.Item.${id}`;

const blessings = featureBase({
    id: IDS.blessings,
    name: "Bendiciones del Conocimiento",
    level: 3,
    identifier: "blessings-of-knowledge",
    description: `<p>Aprendes dos idiomas de tu elección.</p><p>Además, eliges dos de las siguientes habilidades: Arcanos, Historia, Naturaleza o Religión. Obtienes competencia en ellas y tu bonificador por competencia se duplica para cualquier prueba de característica que hagas con las habilidades elegidas.</p><section class="secret"><p><strong>Foundry.</strong> Elige los idiomas y configura las dos competencias con pericia manualmente en la ficha.</p></section>`,
});
const ages = featureBase({
    id: IDS.ages,
    name: "Conocimiento de las Eras",
    level: 3,
    identifier: "knowledge-of-the-ages",
    description: `<p>Como acción, puedes usar tu Canalizar Divinidad para elegir una habilidad o herramienta. Durante 10 minutos tienes competencia con la habilidad o herramienta elegida.</p><section class="secret"><p><strong>Adaptación 2024.</strong> Este rasgo usa un uso de Canalizar Divinidad del clérigo; registra el uso y la competencia temporal manualmente.</p></section>`,
    activities: {
        [IDS.actAges]: utilityActivity({
            id: IDS.actAges,
            rangeSpecial: "Canalizar Divinidad; 10 minutos",
            targetSpecial: "Una habilidad o herramienta",
            name: "Conocimiento de las Eras",
        }),
    },
});
const thoughts = featureBase({
    id: IDS.thoughts,
    name: "Leer Pensamientos",
    level: 6,
    identifier: "read-thoughts",
    description: `<p>Como acción, puedes usar tu Canalizar Divinidad para elegir una criatura que puedas ver a 60 pies o menos. Debe hacer una salvación de Sabiduría. Si falla, puedes leer sus pensamientos superficiales mientras permanezca a 60 pies o menos de ti. Este efecto dura 1 minuto.</p><p>Durante ese tiempo, puedes usar tu acción para terminar el efecto y lanzar <em>Sugestión</em> sobre la criatura sin gastar un espacio de conjuro. El objetivo falla automáticamente su salvación contra el conjuro.</p><section class="secret"><p><strong>Adaptación 2024.</strong> Consume Canalizar Divinidad. La lectura de pensamientos y el lanzamiento posterior de <em>Sugestión</em> se gestionan manualmente.</p></section>`,
    activities: {
        [IDS.actThoughts]: saveActivity({
            id: IDS.actThoughts,
            ability: "wis",
            rangeSpecial: "60 pies",
            targetSpecial: "Una criatura que puedas ver",
            name: "Leer Pensamientos",
        }),
    },
});
const potent = featureBase({
    id: IDS.potent,
    name: "Lanzamiento Potente de Conjuros",
    level: 10,
    identifier: "potent-spellcasting",
    description: `<p>Añades tu modificador por Sabiduría al daño que infliges con cualquier truco de clérigo.</p><section class="secret"><p><strong>Foundry.</strong> Añade el modificador al daño de cada truco de clérigo aplicable en su actividad de daño.</p></section>`,
});
const visions = featureBase({
    id: IDS.visions,
    name: "Visiones del Pasado",
    level: 14,
    identifier: "visions-of-the-past",
    description: `<p>Puedes invocar visiones del pasado relacionadas con un objeto que sostengas o con tu entorno inmediato. Pasas al menos 1 minuto meditando y recibes información sobre sucesos recientes: hasta 1 día atrás por cada minuto meditado, hasta un máximo de 1 hora. Para un objeto, recibes visiones de su poseedor anterior. Tras usar este rasgo, no puedes usarlo de nuevo hasta terminar un descanso corto o largo.</p><section class="secret"><p><strong>Foundry.</strong> La información obtenida es narrativa y la determina el DM.</p></section>`,
    uses: {
        max: "1",
        spent: 0,
        recovery: [
            { period: "sr", type: "recoverAll" },
            { period: "lr", type: "recoverAll" },
        ],
    },
    activities: {
        [IDS.actVisions]: utilityActivity({
            id: IDS.actVisions,
            activation: "minute",
            rangeSpecial: "Meditación; 1 minuto o más",
            targetSpecial: "Un objeto o tu entorno inmediato",
            consumeItemUse: true,
            name: "Visiones del Pasado",
        }),
    },
});
const subclass = subclassBase({
    id: IDS.subclass,
    name: "Dominio del Conocimiento",
    identifier: "knowledge-domain",
    description: `<blockquote><p>Conocimiento, aprendizaje y secretos ocultos.</p></blockquote><p>Los dioses del conocimiento atesoran los secretos del universo. Sus clérigos combinan erudición, idiomas y magia para descubrir la verdad.</p><section class="secret"><p><strong>Adaptación.</strong> Traslada el Dominio del Conocimiento de 2014 a los niveles de subclase de Clérigo 2024: 3, 6, 10 y 14.</p></section>`,
    advancements: [
        itemGrant({
            id: IDS.adv3,
            level: 3,
            items: [uuid(IDS.blessings), uuid(IDS.ages)],
        }),
        itemGrant({ id: IDS.adv6, level: 6, items: [uuid(IDS.thoughts)] }),
        itemGrant({ id: IDS.adv10, level: 10, items: [uuid(IDS.potent)] }),
        itemGrant({ id: IDS.adv14, level: 14, items: [uuid(IDS.visions)] }),
    ],
});
export const KNOWLEDGE_ITEMS = applyPresentation(
    [blessings, ages, thoughts, potent, visions, subclass],
    FOLDER_IDS.knowledge,
    {
        [IDS.blessings]: "icons/sundries/books/book-red-exclamation.webp",
        [IDS.ages]: "icons/magic/time/hourglass-tilted-glowing-gold.webp",
        [IDS.thoughts]: "icons/magic/control/hypnosis-mesmerism-eye.webp",
        [IDS.potent]: "icons/magic/light/projectile-smoke-blue.webp",
        [IDS.visions]:
            "icons/magic/perception/eye-ringed-glow-angry-small-teal.webp",
        [IDS.subclass]: `modules/${MODULE_ID}/assets/icons/subclasses/knowledge.png`,
    },
);
