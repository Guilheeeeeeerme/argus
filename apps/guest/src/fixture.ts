import raw from './fixture.json';

export type TriageState = 'open' | 'confirmed' | 'dismissed' | 'false_positive';

export type GuestFixture = {
  notice: string;
  account: { id: string; name: string };
  units: { id: string; name: string }[];
  cameras: { id: string; unitId: string; name: string }[];
  cases: { id: string; cameraId: string; state: TriageState; summary: string }[];
};

export function loadFixture(): GuestFixture {
  return raw as GuestFixture;
}
