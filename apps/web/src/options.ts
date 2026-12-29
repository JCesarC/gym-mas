import { equipmentSchema, muscleGroupSchema } from '@gymmas/core';
import { strings } from './strings.es';

export const muscleGroupOptions = muscleGroupSchema.options.map((value) => ({
  value,
  label: strings.muscleGroups[value],
}));

export const equipmentOptions = equipmentSchema.options.map((value) => ({
  value,
  label: strings.equipment[value],
}));
