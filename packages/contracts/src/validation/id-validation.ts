import { ID_PREFIXES, type IdPrefixType, type PrefixedId } from "../id-prefixes.js";

export const isIdForType = <TType extends IdPrefixType>(input: unknown, type: TType): input is PrefixedId<TType> =>
  typeof input === "string" && input.startsWith(ID_PREFIXES[type]) && input.length > ID_PREFIXES[type].length;

export const assertIdForType = <TType extends IdPrefixType>(input: unknown, type: TType): PrefixedId<TType> => {
  if (!isIdForType(input, type)) {
    throw new TypeError(`${type} id must be a string starting with ${ID_PREFIXES[type]}`);
  }

  return input;
};
