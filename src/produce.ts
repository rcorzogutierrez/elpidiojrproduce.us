import { getCollection, type CollectionEntry } from 'astro:content';
import data from './data/produce.json';

export type ProduceItem = CollectionEntry<'produce'>['data'] & { id: string };

/** Position of each item in produce.json, so the site keeps the file's order. */
const order = new Map(data.map((p, i) => [p.id, i]));

/** The produce list, in the order of src/data/produce.json. */
export const produce: ProduceItem[] = (await getCollection('produce'))
  .map((e) => ({ ...e.data, id: e.id }))
  .sort((a, b) => order.get(a.id)! - order.get(b.id)!);

export const featuredProduce = produce.filter((p) => p.featured);
