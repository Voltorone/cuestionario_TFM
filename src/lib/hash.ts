import type { CourseCode, FamilyRelationCode, ParticipantRole } from '@/types/survey';

/**
 * Normaliza un texto para evitar duplicados por mayúsculas, tildes o espacios extra.
 * Ejemplo: "  María   García López " -> "maria garcia lopez"
 */
export function normalizeTextForHash(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Construye la cadena canónica de identidad del participante:
 * nombre normalizado + perfil + curso/relación
 */
export function buildParticipantIdentityString(params: {
  fullName: string;
  role: ParticipantRole;
  course: CourseCode;
  familyRelation?: FamilyRelationCode | '';
}): string {
  const normalizedName = normalizeTextForHash(params.fullName);
  const rolePart = params.role;
  const contextPart =
    params.role === 'family'
      ? `${params.course}|${params.familyRelation || 'other'}`
      : params.course;

  return `${normalizedName}|${rolePart}|${contextPart}`;
}

/**
 * Calcula el hash SHA-256 en el navegador usando Web Crypto API.
 */
export async function computeParticipantHashClient(params: {
  fullName: string;
  role: ParticipantRole;
  course: CourseCode;
  familyRelation?: FamilyRelationCode | '';
}): Promise<string> {
  const canonical = buildParticipantIdentityString(params);
  const encoder = new TextEncoder();
  const data = encoder.encode(canonical);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}
