export type Errors = Record<string, string>

export const isName = (v: string) => v.trim().length >= 2
/** Indian mobile numbers: 10 digits starting with 6 to 9, with or without +91. */
export const isPhone = (v: string) => /^(\+91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))
export const isPincode = (v: string) => /^[1-9]\d{5}$/.test(v.trim())
