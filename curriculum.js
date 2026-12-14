import { part1Book } from './part1.js';
import { part2Book } from './part2.js';
import { part3Roleplays, freeConversation1 } from './part3.js';
import { part4Roleplays, freeConversation2 } from './part4.js';

export const guideBooks = [part1Book, part2Book];
export const allChapters = [...part1Book.chapters, ...part2Book.chapters];
export const roleplayBooks = [part3Roleplays, part4Roleplays];
export const allRoleplays = [...part3Roleplays.scenarios, ...part4Roleplays.scenarios];
export const conversationSets = [freeConversation1, freeConversation2];

/**
 * Flatten all study items across guide chapters, roleplays, and conversations
 * so search, progress tracking, and flashcards operate on the complete dataset.
 */
export function buildAllCards() {
  const cards = [];

  for (const ch of allChapters) {
    const chLabel = `${ch.number}. ${ch.titleEs}`;
    const chLabelHy = `${ch.number}. ${ch.titleHy}`;
    let idx = 0;

    for (const block of ch.blocks) {
      if (block.type === 'pairs' || block.type === 'signs') {
        for (const item of block.items) {
          idx += 1;
          cards.push({
            id: `${ch.id}-i-${idx}`,
            sourceType: 'guide',
            groupId: ch.id,
            groupLabelEs: chLabel,
            groupLabelHy: chLabelHy,
            es: item.es,
            hy: item.hy,
            subEs: block.titleEs || '',
            subHy: block.titleHy || '',
          });
        }
      } else if (block.type === 'imperativeVerbs') {
        for (const item of block.items) {
          idx += 1;
          cards.push({
            id: `${ch.id}-i-${idx}`,
            sourceType: 'guide',
            groupId: ch.id,
            groupLabelEs: chLabel,
            groupLabelHy: chLabelHy,
            es: `${item.infinitivo} (Tú: ${item.tu} · Usted: ${item.usted})`,
            speakEs: `${item.infinitivo}. ${item.tu}. ${item.usted}.`,
            hy: item.hy,
            subEs: block.titleEs || '',
            subHy: block.titleHy || '',
          });
        }
      } else if (block.type === 'verbsWithExamples' || block.type === 'prepositions') {
        for (const item of block.items) {
          idx += 1;
          cards.push({
            id: `${ch.id}-i-${idx}`,
            sourceType: 'guide',
            groupId: ch.id,
            groupLabelEs: chLabel,
            groupLabelHy: chLabelHy,
            es: item.es,
            hy: item.hy,
            exampleEs: item.exampleEs,
            exampleHy: item.exampleHy,
          });
        }
      } else if (block.type === 'regional') {
        for (const item of block.items) {
          idx += 1;
          cards.push({
            id: `${ch.id}-i-${idx}`,
            sourceType: 'guide',
            groupId: ch.id,
            groupLabelEs: chLabel,
            groupLabelHy: chLabelHy,
            es: `${item.spain} / ${item.argentina}`,
            speakEs: item.spain,
            hy: item.hy,
            subEs: 'España / Argentina',
            subHy: 'Իսպանիա / Արգենտինա',
          });
        }
      } else if (block.type === 'verbComparison') {
        for (const group of block.groups) {
          if (group.subgroups) {
            for (const sub of group.subgroups) {
              for (const item of sub.items) {
                idx += 1;
                cards.push({
                  id: `${ch.id}-i-${idx}`,
                  sourceType: 'guide',
                  groupId: ch.id,
                  groupLabelEs: chLabel,
                  groupLabelHy: chLabelHy,
                  es: item.es,
                  hy: item.hy,
                  subEs: `${group.titleEs} (${sub.verbEs})`,
                  subHy: group.titleHy,
                });
              }
            }
          } else if (group.items) {
            for (const item of group.items) {
              idx += 1;
              cards.push({
                id: `${ch.id}-i-${idx}`,
                sourceType: 'guide',
                groupId: ch.id,
                groupLabelEs: chLabel,
                groupLabelHy: chLabelHy,
                es: item.es,
                hy: item.hy,
                subEs: group.titleEs,
                subHy: group.titleHy,
              });
            }
          }
        }
      } else if (block.type === 'dialogue') {
        for (const line of block.lines) {
          idx += 1;
          cards.push({
            id: `${ch.id}-i-${idx}`,
            sourceType: 'guide',
            groupId: ch.id,
            groupLabelEs: chLabel,
            groupLabelHy: chLabelHy,
            es: line.es,
            hy: line.hy,
            speaker: line.speaker,
            subEs: block.titleEs || 'Diálogo',
            subHy: block.titleHy || 'Երկխոսություն',
          });
        }
      }
    }
  }

  for (const rp of allRoleplays) {
    const labelEs = `${rp.number}. ${rp.titleEs}`;
    const labelHy = `${rp.number}. ${rp.titleHy}`;
    rp.lines.forEach((line, idx) => {
      cards.push({
        id: `${rp.id}-l-${idx + 1}`,
        sourceType: 'roleplay',
        groupId: rp.id,
        groupLabelEs: labelEs,
        groupLabelHy: labelHy,
        speaker: line.speaker,
        es: line.es,
        hy: line.hy,
      });
    });
  }

  for (const set of conversationSets) {
    set.items.forEach((item, idx) => {
      cards.push({
        id: `${set.id}-q-${idx + 1}`,
        sourceType: 'conversation',
        groupId: set.id,
        groupLabelEs: set.titleEs,
        groupLabelHy: set.titleHy,
        es: item.qEs,
        hy: item.qHy,
        subEs: 'Pregunta',
        subHy: 'Հարց',
      });
      cards.push({
        id: `${set.id}-a-${idx + 1}`,
        sourceType: 'conversation',
        groupId: set.id,
        groupLabelEs: set.titleEs,
        groupLabelHy: set.titleHy,
        es: item.aEs,
        hy: item.aHy,
        subEs: 'Alumno/a',
        subHy: 'Աշակերտ',
      });
      cards.push({
        id: `${set.id}-p-${idx + 1}`,
        sourceType: 'conversation',
        groupId: set.id,
        groupLabelEs: set.titleEs,
        groupLabelHy: set.titleHy,
        es: item.pEs,
        hy: item.pHy,
        subEs: 'Profesor/a',
        subHy: 'Ուսուցիչ',
      });
    });
  }

  return cards;
}
